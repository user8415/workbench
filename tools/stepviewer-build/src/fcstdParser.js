/**
 * FCStd parser (browser side).
 *
 * Pipeline:
 *   .FCStd (ZIP)
 *     -> Document.xml / GuiDocument.xml (object tree, placements, colors)
 *     -> one ASCII BREP entry per Part::Feature
 *     -> occt-import-js ReadBrepFile in a worker
 *     -> merged meshes + model tree for the viewer
 */
import JSZip from 'jszip';
import * as THREE from 'three';

const RENDERABLE_TYPE = /^(Part|PartDesign)::/;
const EXCLUDED_TYPE = /Part2D/;
const DEFAULT_COLOR = [0.78, 0.8, 0.84];

export const MESH_PARAMS = {
  linearDeflectionType: 'bounding_box_ratio',
  linearDeflection: 0.0012,
  angularDeflection: 0.28,
};

// ---------------------------------------------------------------------------
// XML helpers
// ---------------------------------------------------------------------------

function directChild(el, tag) {
  if (!el) return null;
  for (const c of el.children || []) {
    if (c.tagName === tag) return c;
  }
  return null;
}

function readProps(objEl) {
  const map = new Map();
  const propsEl = directChild(objEl, 'Properties');
  if (!propsEl) return map;
  for (const p of propsEl.children) {
    if (p.tagName === 'Property' || p.tagName === '_Property') {
      map.set(p.getAttribute('name'), p);
    }
  }
  return map;
}

function readString(prop) {
  const el = directChild(prop, 'String');
  return el ? el.getAttribute('value') : undefined;
}

function readBool(prop, fallback) {
  const el = directChild(prop, 'Bool');
  if (!el) return fallback;
  return el.getAttribute('value') !== 'false';
}

function readPlacement(prop) {
  const el = prop ? prop.querySelector('PropertyPlacement') : null;
  if (!el) return null;
  const n = (name, def = 0) => {
    const v = parseFloat(el.getAttribute(name));
    return Number.isFinite(v) ? v : def;
  };
  const pos = new THREE.Vector3(n('Px'), n('Py'), n('Pz'));
  const quat = new THREE.Quaternion(n('Q0'), n('Q1'), n('Q2'), n('Q3', 1));
  if (quat.lengthSq() < 1e-12) quat.set(0, 0, 0, 1);
  quat.normalize();
  return new THREE.Matrix4().compose(pos, quat, new THREE.Vector3(1, 1, 1));
}

function readLinks(prop) {
  const out = [];
  if (!prop) return out;
  for (const link of prop.querySelectorAll('Link')) {
    const v = link.getAttribute('value');
    if (v) out.push(v);
  }
  return out;
}

function packedToRgb(value) {
  let v = Number(value);
  if (!Number.isFinite(v)) return null;
  v >>>= 0;
  return [((v >>> 24) & 255) / 255, ((v >>> 16) & 255) / 255, ((v >>> 8) & 255) / 255];
}

async function readColorList(zip, prop) {
  if (!prop) return null;
  const list = directChild(prop, 'ColorList');
  if (!list) return null;

  const inline = [];
  for (const c of list.children || []) {
    if (c.tagName === 'Color') {
      const rgb = packedToRgb(c.getAttribute('value'));
      if (rgb) inline.push(rgb);
    }
  }
  if (inline.length) return inline;

  const fileName = list.getAttribute('file');
  if (!fileName) return null;
  const entry = zip.file(fileName);
  if (!entry) return null;
  const bytes = await entry.async('uint8array');
  if (bytes.byteLength < 4) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const count = view.getUint32(0, true);
  const colors = [];
  for (let i = 0; i < count; i++) {
    const off = 4 + i * 4;
    if (off + 4 > bytes.byteLength) break;
    const rgb = packedToRgb(view.getUint32(off, true));
    if (rgb) colors.push(rgb);
  }
  return colors.length ? colors : null;
}

// FreeCAD 1.0+ 把 ShapeColor/DiffuseColor 换成了 ShapeAppearance（App::PropertyMaterialList）。
// 文件格式（version 0–3 相同的前半段）：u32 count，随后每条 24 字节：
// ambient / diffuse / specular / emissive 四个 0xRRGGBBAA + shininess/transparency 两个 f32；
// version 3 在所有数值记录之后还有每条的 image/imagePath/uuid 三个长度前缀字符串，颜色解析不需要。
async function readMaterialList(zip, prop) {
  if (!prop) return null;
  const list = directChild(prop, 'MaterialList');
  if (!list) return null;
  const fileName = list.getAttribute('file');
  if (!fileName) return null;
  const entry = zip.file(fileName);
  if (!entry) return null;
  const bytes = await entry.async('uint8array');
  if (bytes.byteLength < 4) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const count = view.getUint32(0, true);
  const colors = [];
  for (let i = 0; i < count; i++) {
    const off = 4 + i * 24;
    if (off + 24 > bytes.byteLength) break;
    // 第 2 个 u32 是 diffuse，也就是 FreeCAD 视图里显示的面色
    const rgb = packedToRgb(view.getUint32(off + 4, true));
    if (rgb) colors.push(rgb);
  }
  return colors.length ? colors : null;
}

function dominantColor(colors) {
  const counts = new Map();
  for (const c of colors || []) {
    const key = c.slice(0, 3).map((v) => Math.round(v * 1000)).join(',');
    const item = counts.get(key);
    if (item) item.count += 1;
    else counts.set(key, { count: 1, color: c });
  }
  let best = null;
  for (const item of counts.values()) {
    if (!best || item.count > best.count) best = item;
  }
  return best ? best.color : null;
}


export function applyBrepJob(mesh, job) {
  const m = job.matrix;
  if (m) {
    const pos = mesh.attributes && mesh.attributes.position && mesh.attributes.position.array;
    if (pos) {
      for (let i = 0; i < pos.length; i += 3) {
        const x = pos[i], y = pos[i + 1], z = pos[i + 2];
        pos[i] = m[0] * x + m[4] * y + m[8] * z + m[12];
        pos[i + 1] = m[1] * x + m[5] * y + m[9] * z + m[13];
        pos[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
      }
    }
    const nor = mesh.attributes && mesh.attributes.normal && mesh.attributes.normal.array;
    if (nor) {
      for (let i = 0; i < nor.length; i += 3) {
        const x = nor[i], y = nor[i + 1], z = nor[i + 2];
        const nx = m[0] * x + m[4] * y + m[8] * z;
        const ny = m[1] * x + m[5] * y + m[9] * z;
        const nz = m[2] * x + m[6] * y + m[10] * z;
        const len = Math.hypot(nx, ny, nz) || 1;
        nor[i] = nx / len;
        nor[i + 1] = ny / len;
        nor[i + 2] = nz / len;
      }
    }
  }
  if (job.faceColors && job.faceColors.length) {
    const faces = Array.isArray(mesh.brep_faces) ? mesh.brep_faces : null;
    if (job.faceColors.length > 1 && faces && faces.length === job.faceColors.length) {
      for (let i = 0; i < faces.length; i++) faces[i].color = job.faceColors[i];
    } else {
      // 面数与颜色数不匹配时不要按错位涂色，退化为出现最多的颜色
      mesh.color = dominantColor(job.faceColors) || job.faceColors[0];
    }
  } else if (job.color) {
    mesh.color = job.color;
  }
}

/**
 * @param {ArrayBuffer} buffer
 * @param {{wasmUrl?: string, onPhase?: (phase: string, percent: number) => void}} opts
 */
export async function parseFcstd(buffer, opts = {}) {
  const t0 = performance.now();
  const phase = (name, percent) => { if (opts.onPhase) opts.onPhase(name, percent); };

  phase('解压 FCStd…', 2);
  let zip;
  try {
    zip = await JSZip.loadAsync(buffer, {
      onUpdate(meta) {
        if (meta && meta.percent) phase('解压 FCStd…', 2 + Math.min(13, meta.percent * 0.13));
      },
    });
  } catch (err) {
    throw new Error('不是有效的 FCStd/ZIP 文件: ' + (err.message || err));
  }

  const docEntry = zip.file('Document.xml');
  if (!docEntry) throw new Error('FCStd 中缺少 Document.xml');
  const docXml = await docEntry.async('string');
  const guiEntry = zip.file('GuiDocument.xml');
  const guiXml = guiEntry ? await guiEntry.async('string') : null;

  phase('解析文档结构…', 18);
  const parser = new DOMParser();
  const doc = parser.parseFromString(docXml, 'text/xml');
  if (doc.querySelector('parsererror')) throw new Error('Document.xml 解析失败');

  // Object header list: <Objects><Object type="..." name="..."/></Objects>
  const typeByName = new Map();
  for (const el of doc.querySelectorAll('Objects > Object')) {
    const name = el.getAttribute('name');
    if (name) typeByName.set(name, el.getAttribute('type') || '');
  }

  // GuiDocument: visibility + colors
  const viewProps = new Map();
  if (guiXml) {
    const gui = parser.parseFromString(guiXml, 'text/xml');
    if (!gui.querySelector('parsererror')) {
      for (const vp of gui.querySelectorAll('ViewProviderData > ViewProvider')) {
        const name = vp.getAttribute('name');
        if (name) viewProps.set(name, readProps(vp));
      }
    }
  }

  let dataEl = doc.querySelector('ObjectData');
  if (!dataEl) throw new Error('Document.xml 中缺少 ObjectData');
  const blocks = [...dataEl.children].filter((el) => el.tagName === 'Object');

  const objects = [];
  const containers = new Map();
  const order = new Map();
  const warnings = [];
  let docLabel = '';

  const rootProps = directChild(doc.documentElement, 'Properties');
  if (rootProps) {
    for (const p of rootProps.children) {
      if (p.getAttribute && p.getAttribute('name') === 'Label') {
        docLabel = readString(p) || '';
      }
    }
  }

  for (let i = 0; i < blocks.length; i++) {
    const el = blocks[i];
    const name = el.getAttribute('name');
    if (!name) continue;
    order.set(name, i);
    const type = typeByName.get(name) || '';
    const props = readProps(el);
    const label = readString(props.get('Label')) || name;

    const group = readLinks(props.get('Group'));
    if (group.length) {
      containers.set(name, { name, label, type, children: group });
    }

    const shapeProp = props.get('Shape');
    const shapeEl = shapeProp ? shapeProp.querySelector('[file]') : null;
    const shapeFile = shapeEl ? shapeEl.getAttribute('file') : '';
    const local = readPlacement(props.get('Placement')) || new THREE.Matrix4();
    const isRenderType = RENDERABLE_TYPE.test(type) && !EXCLUDED_TYPE.test(type);
    if (!isRenderType || !shapeFile) {
      objects.push({ name, label, type, renderable: false, shapeFile: '', local, meshIndices: [], triangleCount: 0 });
      continue;
    }

    let visible = readBool(props.get('Visibility'), true);
    let faceColors = null;
    let color = null;

    const vp = viewProps.get(name);
    if (vp) {
      if (vp.has('Visibility')) visible = readBool(vp.get('Visibility'), visible);
      // FreeCAD 1.0+：ShapeAppearance（MaterialList）；旧版：DiffuseColor / ShapeColor
      faceColors = await readMaterialList(zip, vp.get('ShapeAppearance'));
      if (!faceColors) faceColors = await readColorList(zip, vp.get('DiffuseColor'));
      if (!faceColors) {
        const sc = vp.get('ShapeColor');
        const colorEl = sc ? directChild(sc, 'PropertyColor') : null;
        if (colorEl) color = packedToRgb(colorEl.getAttribute('value'));
      }
    }
    if (!color && faceColors && faceColors.length === 1) color = faceColors[0];

    const entry = {
      name,
      label,
      type,
      renderable: true,
      visible,
      shapeFile,
      local,
      world: null,
      color: color || null,
      colorSpace: 'srgb',
      faceColors,
      meshIndices: [],
      triangleCount: 0,
      status: 'pending',
      order: i,
    };
    objects.push(entry);
  }

  // Parent map for App::Part / groups
  const parentOf = new Map();
  for (const c of containers.values()) {
    for (const child of c.children) {
      if (!parentOf.has(child)) parentOf.set(child, c.name);
    }
  }

  // FCStd stores each Part::Feature's own Placement inside its TopoShape, so the
  // saved .brp already carries that transform. Only ancestor container (App::Part)
  // placements may be applied on top — applying the object's own Placement again
  // double-transforms it.
  const allByName = new Map(objects.map((o) => [o.name, o]));
  const containerWorldCache = new Map();
  const containerWorldOf = (name, stack = new Set()) => {
    if (containerWorldCache.has(name)) return containerWorldCache.get(name);
    const c = allByName.get(name);
    const local = c && c.local ? c.local : new THREE.Matrix4();
    if (stack.has(name)) return local.clone();
    stack.add(name);
    const parent = parentOf.get(name);
    const m = parent ? containerWorldOf(parent, stack).clone().multiply(local) : local.clone();
    stack.delete(name);
    containerWorldCache.set(name, m);
    return m;
  };
  const objectWorldOf = (name) => {
    const parent = parentOf.get(name);
    return parent ? containerWorldOf(parent) : new THREE.Matrix4();
  };

  // Build mesh jobs
  const jobs = [];
  const jobObjects = [];
  for (const obj of objects) {
    if (!obj.renderable) continue;
    obj.world = objectWorldOf(obj.name);
    const entry = zip.file(obj.shapeFile);
    if (!entry) {
      obj.status = 'missing';
      warnings.push(`${obj.label}: 缺少几何文件 ${obj.shapeFile}`);
      continue;
    }
    if (/\.bin$/i.test(obj.shapeFile)) {
      obj.status = 'binary';
      warnings.push(`${obj.label}: 使用二进制 BREP (.bin)，当前版本不支持，请关闭 SaveBinaryBrep 后重存`);
      continue;
    }
    if (!obj.visible) {
      obj.status = 'hidden';
      continue;
    }
    const brep = await entry.async('uint8array');
    jobs.push({
      brep,
      matrix: new Float32Array(obj.world.elements),
      name: obj.label,
      color: obj.faceColors && obj.faceColors.length === 1 ? obj.faceColors[0] : obj.color,
      faceColors: obj.faceColors && obj.faceColors.length > 1 ? obj.faceColors : null,
    });
    jobObjects.push(obj);
  }

  phase('网格化实体 0/' + jobs.length, 24);
  let parsed = { results: [], meshes: [] };
  if (jobs.length) {
    parsed = await opts.parseBrepJobs(jobs, (done, total, name) => {
      phase('网格化 ' + (name || '') + ' (' + (done + 1) + '/' + total + ')…', 24 + (done / Math.max(1, total)) * 70);
    });
  }

  phase('构建场景数据…', 96);

  const meshes = [];
  parsed.results.forEach((res, i) => {
    const obj = jobObjects[i];
    if (!obj) return;
    if (!res.ok) {
      obj.status = 'error';
      warnings.push(`${obj.label}: ${res.error || 'BREP 解析失败'}`);
      return;
    }
    if (res.meshCount === 0) {
      obj.status = 'empty';
      warnings.push(`${obj.label}: 几何为空（可能是线框/草图）`);
      return;
    }
    for (let k = 0; k < res.meshCount; k++) {
      const mesh = parsed.meshes[res.meshStart + k];
      if (!mesh) continue;
      mesh.objectIndex = objects.indexOf(obj);
      obj.meshIndices.push(meshes.length);
      const indexLen = mesh.index && mesh.index.array ? mesh.index.array.length : 0;
      obj.triangleCount += indexLen / 3;
      meshes.push(mesh);
    }
    obj.status = 'ok';
  });

  // Tree: containers + rendered parts
  const objByName = new Map(objects.map((o) => [o.name, o]));
  const renderedNames = new Set(objects.filter((o) => o.meshIndices.length).map((o) => o.name));

  const buildNode = (name, stack) => {
    if (stack.has(name)) return null;
    stack.add(name);
    const obj = objByName.get(name);
    if (obj && obj.meshIndices.length) {
      stack.delete(name);
      return {
        id: 'part:' + name,
        kind: 'part',
        label: obj.label,
        objectIndex: objects.indexOf(obj),
        triangleCount: obj.triangleCount,
        children: null,
      };
    }
    const c = containers.get(name);
    if (!c) {
      stack.delete(name);
      return null;
    }
    const children = [];
    for (const child of c.children) {
      const node = buildNode(child, stack);
      if (node) children.push(node);
    }
    stack.delete(name);
    if (!children.length) return null;
    return {
      id: 'group:' + name,
      kind: 'group',
      label: c.label,
      type: c.type,
      triangleCount: children.reduce((s, n) => s + n.triangleCount, 0),
      children,
    };
  };

  const tree = [];
  for (const obj of objects) {
    if (parentOf.has(obj.name)) continue;
    const node = buildNode(obj.name, new Set());
    if (node) tree.push(node);
  }

  const rendered = objects.filter((o) => o.meshIndices.length);
  const triangles = meshes.reduce((s, m) => s + ((m.index && m.index.array ? m.index.array.length : 0) / 3), 0);
  const vertices = meshes.reduce((s, m) => s + ((m.attributes && m.attributes.position ? m.attributes.position.array.length : 0) / 3), 0);
  const hidden = objects.filter((o) => o.status === 'hidden').length;
  const skipped = objects.filter((o) => o.status === 'missing' || o.status === 'binary' || o.status === 'error' || o.status === 'empty').length;

  phase('完成', 100);

  return {
    objects,
    renderedObjects: rendered,
    meshes,
    tree,
    meta: {
      label: docLabel,
      objects: objects.length,
      renderableObjects: objects.filter((o) => o.renderable).length,
      renderedObjects: rendered.length,
      triangles,
      vertices,
      hidden,
      skipped,
      parseMs: Math.round(performance.now() - t0),
      hasGui: !!guiXml,
      warnings,
    },
  };
}