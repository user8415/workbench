/* 3D 解析 Worker：在后台线程跑 occt WASM，主线程保持可交互。
   STEP:  { id, buffer(ArrayBuffer), wasmUrl } → { id, ok, result }
   FCStd: { id, type:'brep', jobs:[{brep,matrix,name,color,faceColors}], wasmUrl, params }
          → 进度 { id, progress:{done,total,name} }
          → { id, ok, result:{success:true,meshes,results} } */
function applyMatrix(mesh, m) {
  if (!m) return;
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

function applyColors(mesh, job) {
  if (job.faceColors && job.faceColors.length) {
    if (job.faceColors.length === 1) mesh.color = job.faceColors[0];
    else if (Array.isArray(mesh.brep_faces)) {
      for (let i = 0; i < mesh.brep_faces.length && i < job.faceColors.length; i++) {
        mesh.brep_faces[i].color = job.faceColors[i];
      }
    }
  } else if (job.color) {
    mesh.color = job.color;
  }
}

function collectTransfers(meshes) {
  const transfers = [];
  for (const mesh of meshes || []) {
    const attrs = (mesh && mesh.attributes) || {};
    const lists = [
      attrs.position && attrs.position.array,
      attrs.normal && attrs.normal.array,
      mesh && mesh.index && mesh.index.array,
    ];
    for (const arr of lists) {
      if (arr && arr.buffer && transfers.indexOf(arr.buffer) === -1) transfers.push(arr.buffer);
    }
  }
  return transfers;
}

self.onmessage = async function (ev) {
  const data = ev.data || {};
  const id = data.id;
  try {
    if (!self.__occt) {
      if (typeof self.occtimportjs === 'undefined') importScripts('occt-import-js.js');
      self.__occt = await self.occtimportjs({
        locateFile: function () { return data.wasmUrl; }
      });
    }

    if (data.type === 'brep') {
      const jobs = Array.isArray(data.jobs) ? data.jobs : [];
      const results = [];
      const meshes = [];
      for (let i = 0; i < jobs.length; i++) {
        const job = jobs[i] || {};
        self.postMessage({ id: id, progress: { done: i, total: jobs.length, name: job.name || '' } });
        let res = null;
        try {
          res = self.__occt.ReadBrepFile(job.brep, data.params || null);
        } catch (err) {
          results.push({ ok: false, error: String((err && err.message) || err), meshStart: meshes.length, meshCount: 0 });
          continue;
        }
        if (!res || res.success !== true) {
          results.push({ ok: false, error: 'BREP 解析失败', meshStart: meshes.length, meshCount: 0 });
          continue;
        }
        const start = meshes.length;
        for (const mesh of (res.meshes || [])) {
          applyMatrix(mesh, job.matrix);
          applyColors(mesh, job);
          if (!mesh.name) mesh.name = job.name || '';
          meshes.push(mesh);
        }
        results.push({ ok: true, meshStart: start, meshCount: meshes.length - start });
      }
      const transfers = collectTransfers(meshes);
      self.postMessage({ id: id, ok: true, result: { success: true, meshes: meshes, results: results } }, transfers);
      return;
    }

    const bytes = new Uint8Array(data.buffer);
    const result = self.__occt.ReadStepFile(bytes, null);
    const transfers = collectTransfers((result && result.meshes) || []);
    self.postMessage({ id: id, ok: true, result: result }, transfers);
  } catch (err) {
    self.postMessage({ id: id, ok: false, error: String((err && err.message) || err) });
  }
};
