/**
 * CAD face inspection from the triangulated mesh.
 *
 * occt-import-js only exposes mesh triangles + BREP face ranges, not the
 * original surface parameters. We fit the triangle cloud of one BREP face to
 * classify and describe the surface:
 *   plane / cylinder / cone / sphere / freeform.
 *
 * Values are derived from the tessellation, so they are display-grade
 * approximations (not a substitute for exact B-rep interrogation).
 */
import * as THREE from 'three';

const TAU = Math.PI * 2;
const EPS = 1e-9;

function canonicalAxis(axis) {
  if (!axis || axis.lengthSq() < EPS) return null;
  axis.normalize();
  if (axis.z < -1e-7 || (Math.abs(axis.z) <= 1e-7 && axis.y < -1e-7) ||
      (Math.abs(axis.z) <= 1e-7 && Math.abs(axis.y) <= 1e-7 && axis.x < 0)) {
    axis.negate();
  }
  return axis;
}

function basisFor(axis) {
  const ref = Math.abs(axis.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
  const u = new THREE.Vector3().crossVectors(axis, ref).normalize();
  const v = new THREE.Vector3().crossVectors(axis, u).normalize();
  return { u, v };
}

function solve3(m, b) {
  const a = m;
  const det =
    a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) -
    a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) +
    a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
  if (Math.abs(det) < 1e-10) return null;
  const dx =
    b[0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) -
    a[0][1] * (b[1] * a[2][2] - a[1][2] * b[2]) +
    a[0][2] * (b[1] * a[2][1] - a[1][1] * b[2]);
  const dy =
    a[0][0] * (b[1] * a[2][2] - a[1][2] * b[2]) -
    b[0] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) +
    a[0][2] * (a[1][0] * b[2] - b[1] * a[2][0]);
  const dz =
    a[0][0] * (a[1][1] * b[2] - b[1] * a[2][1]) -
    a[0][1] * (a[1][0] * b[2] - b[1] * a[2][0]) +
    b[0] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
  return [dx / det, dy / det, dz / det];
}

function fitCircle2D(points) {
  const n = points.length;
  if (n < 3) return null;
  let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0, sz = 0;
  for (const p of points) {
    const x = p.x, y = p.y;
    const z = x * x + y * y;
    sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
    sxz += x * z; syz += y * z; sz += z;
  }
  const sol = solve3(
    [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]],
    [-sxz, -syz, -sz],
  );
  if (!sol) return null;
  const [D, E, F] = sol;
  const cx = -D / 2;
  const cy = -E / 2;
  const r2 = cx * cx + cy * cy - F;
  if (!(r2 > EPS)) return null;
  const r = Math.sqrt(r2);
  let err = 0;
  for (const p of points) {
    const d = Math.hypot(p.x - cx, p.y - cy) - r;
    err += d * d;
  }
  return { cx, cy, r, rms: Math.sqrt(err / n) };
}

function fitLinear(ts, rs) {
  const n = ts.length;
  if (n < 3) return null;
  let st = 0, sr = 0, stt = 0, str = 0;
  for (let i = 0; i < n; i++) {
    st += ts[i]; sr += rs[i]; stt += ts[i] * ts[i]; str += ts[i] * rs[i];
  }
  const den = n * stt - st * st;
  if (Math.abs(den) < 1e-10) return null;
  const slope = (n * str - st * sr) / den;
  const intercept = (sr - slope * st) / n;
  let err = 0;
  for (let i = 0; i < n; i++) {
    const d = rs[i] - (slope * ts[i] + intercept);
    err += d * d;
  }
  return { slope, intercept, rms: Math.sqrt(err / n) };
}

function angularCoverage(points, cx, cy) {
  if (points.length < 3) return { coverage: 0, maxGap: TAU };
  const angles = points
    .map((p) => Math.atan2(p.y - cy, p.x - cx))
    .sort((a, b) => a - b);
  let maxGap = 0;
  for (let i = 1; i < angles.length; i++) maxGap = Math.max(maxGap, angles[i] - angles[i - 1]);
  maxGap = Math.max(maxGap, angles[0] + TAU - angles[angles.length - 1]);
  return { coverage: Math.max(0, TAU - maxGap), maxGap };
}

function coverageFromCentroids(points, cx, cy) {
  return angularCoverage(points.map((p) => ({ x: p.x, y: p.y })), cx, cy);
}

function collectFaceTriangles(mesh, geometry, face) {
  if (!geometry || !geometry.attributes || !geometry.attributes.position) return null;
  const pos = geometry.attributes.position.array;
  const idx = geometry.index && geometry.index.array ? geometry.index.array : null;
  const total = idx ? Math.floor(idx.length / 3) : Math.floor(pos.length / 9);
  const first = Math.max(0, Number(face.first) || 0);
  const last = Math.min(total - 1, Number(face.last));
  if (!(last >= first)) return null;

  mesh.updateWorldMatrix(true, false);
  const matrix = mesh.matrixWorld;
  const samples = [];
  const stride = Math.max(1, Math.ceil((last - first + 1) / 4000));
  let area = 0;
  let triangleCount = 0;
  const normalSum = new THREE.Vector3();
  const centroidSum = new THREE.Vector3();
  const min = new THREE.Vector3(Infinity, Infinity, Infinity);
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const cross = new THREE.Vector3();
  const c = new THREE.Vector3();

  for (let t = first; t <= last; t++) {
    const i0 = idx ? idx[t * 3] : t * 3;
    const i1 = idx ? idx[t * 3 + 1] : t * 3 + 1;
    const i2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
    if (i0 == null || i1 == null || i2 == null) continue;
    p0.set(pos[i0 * 3], pos[i0 * 3 + 1], pos[i0 * 3 + 2]).applyMatrix4(matrix);
    p1.set(pos[i1 * 3], pos[i1 * 3 + 1], pos[i1 * 3 + 2]).applyMatrix4(matrix);
    p2.set(pos[i2 * 3], pos[i2 * 3 + 1], pos[i2 * 3 + 2]).applyMatrix4(matrix);
    e1.subVectors(p1, p0);
    e2.subVectors(p2, p0);
    cross.crossVectors(e1, e2);
    const triArea = cross.length() * 0.5;
    if (!(triArea > 1e-12)) continue;
    const n = cross.normalize().clone();
    triangleCount++;
    area += triArea;
    c.copy(p0).add(p1).add(p2).multiplyScalar(1 / 3);
    centroidSum.addScaledVector(c, triArea);
    normalSum.addScaledVector(n, triArea);
    min.min(p0).min(p1).min(p2);
    max.max(p0).max(p1).max(p2);
    if ((t - first) % stride === 0 && samples.length < 4000) {
      samples.push({ p0: p0.clone(), p1: p1.clone(), p2: p2.clone(), n, area: triArea, c: c.clone() });
    }
  }
  if (!triangleCount || area <= 0) return null;
  return {
    samples,
    area,
    triangleCount,
    centroid: centroidSum.multiplyScalar(1 / area),
    avgNormal: normalSum.lengthSq() > EPS ? normalSum.normalize() : null,
    bbox: { min: min.clone(), max: max.clone() },
  };
}

function normalVariation(samples, avgNormal) {
  if (!avgNormal) return 180;
  let maxDeg = 0;
  for (const s of samples) {
    const d = Math.min(1, Math.abs(s.n.dot(avgNormal)));
    maxDeg = Math.max(maxDeg, Math.acos(d) * 180 / Math.PI);
  }
  return maxDeg;
}

function fitSphere(samples) {
  if (samples.length < 4) return null;
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const b = [0, 0, 0];
  for (const s of samples) {
    const n = s.n;
    const p = s.c;
    const nx = n.x, ny = n.y, nz = n.z;
    A[0][0] += nx * nx; A[0][1] += nx * ny; A[0][2] += nx * nz;
    A[1][0] += ny * nx; A[1][1] += ny * ny; A[1][2] += ny * nz;
    A[2][0] += nz * nx; A[2][1] += nz * ny; A[2][2] += nz * nz;
    const d = n.dot(p);
    b[0] += nx * d; b[1] += ny * d; b[2] += nz * d;
  }
  const c = solve3(A, b);
  if (!c) return null;
  const center = new THREE.Vector3(c[0], c[1], c[2]);
  let sumR = 0;
  for (const s of samples) sumR += s.c.distanceTo(center);
  const r = sumR / samples.length;
  if (!(r > EPS)) return null;
  let err = 0;
  for (const s of samples) {
    const d = s.c.distanceTo(center) - r;
    err += d * d;
  }
  return { center, radius: r, rms: Math.sqrt(err / samples.length) };
}

function smallestEigenvector3(M) {
  const a = M.map((r) => r.slice());
  const v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let iter = 0; iter < 18; iter++) {
    let p = 0, q = 1, max = Math.abs(a[0][1]);
    if (Math.abs(a[0][2]) > max) { p = 0; q = 2; max = Math.abs(a[0][2]); }
    if (Math.abs(a[1][2]) > max) { p = 1; q = 2; max = Math.abs(a[1][2]); }
    if (max < 1e-12) break;
    const phi = 0.5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]);
    const c = Math.cos(phi), s = Math.sin(phi);
    for (let k = 0; k < 3; k++) {
      const kp = a[k][p], kq = a[k][q];
      a[k][p] = c * kp - s * kq;
      a[k][q] = s * kp + c * kq;
    }
    for (let k = 0; k < 3; k++) {
      const pk = a[p][k], qk = a[q][k];
      a[p][k] = c * pk - s * qk;
      a[q][k] = s * pk + c * qk;
    }
    for (let k = 0; k < 3; k++) {
      const kp = v[k][p], kq = v[k][q];
      v[k][p] = c * kp - s * kq;
      v[k][q] = s * kp + c * kq;
    }
  }
  let idx = 0;
  for (let i = 1; i < 3; i++) if (a[i][i] < a[idx][idx]) idx = i;
  return new THREE.Vector3(v[0][idx], v[1][idx], v[2][idx]);
}

// 圆柱与圆锥的公共性质：法向与轴夹角恒定（圆柱 90°、圆锥为半锥角余角）。
// 因此法向协方差沿轴方向方差最小，取最小特征向量作为轴。
function fitAxis(samples) {
  let wsum = 0;
  const mx = new THREE.Vector3();
  for (const s of samples) {
    const w = s.area || 1;
    wsum += w;
    mx.addScaledVector(s.n, w);
  }
  if (!(wsum > EPS)) return null;
  mx.multiplyScalar(1 / wsum);
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const s of samples) {
    const w = s.area || 1;
    const n = s.n;
    const dx = n.x - mx.x, dy = n.y - mx.y, dz = n.z - mx.z;
    M[0][0] += w * dx * dx; M[0][1] += w * dx * dy; M[0][2] += w * dx * dz;
    M[1][1] += w * dy * dy; M[1][2] += w * dy * dz;
    M[2][2] += w * dz * dz;
  }
  M[1][0] = M[0][1]; M[2][0] = M[0][2]; M[2][1] = M[1][2];
  return canonicalAxis(smallestEigenvector3(M));
}
function axisDotStats(samples, axis) {
  const dots = samples.map((s) => Math.abs(s.n.dot(axis))).sort((a, b) => a - b);
  if (!dots.length) return { mean: 1, p90: 1, max: 1 };
  const mean = dots.reduce((a, b) => a + b, 0) / dots.length;
  const p90 = dots[Math.min(dots.length - 1, Math.floor(dots.length * 0.9))];
  return { mean, p90, max: dots[dots.length - 1] };
}

function withCommon(mesh, face, triangles, type, extra) {
  const size = triangles.bbox.max.clone().sub(triangles.bbox.min);
  return {
    faceId: face.globalId,
    bodyId: (mesh.userData && mesh.userData.bodyId) || '',
    bodyLabel: (mesh.userData && (mesh.userData.bodyLabel || mesh.userData.productName)) || mesh.name || '',
    meshIndex: mesh.userData ? mesh.userData.meshIndex : null,
    triangleCount: triangles.triangleCount,
    area: triangles.area,
    centroid: [triangles.centroid.x, triangles.centroid.y, triangles.centroid.z],
    bboxSize: [size.x, size.y, size.z],
    type,
    typeLabel: {
      plane: '平面', cylinder: '圆柱面', cone: '圆锥面', sphere: '球面', freeform: '自由曲面',
    }[type],
    normalVariationDeg: extra.normalVariationDeg,
    fitted: true,
    ...extra,
  };
}

export function analyzeFace(mesh, geometry, face, clickPoint, clickNormal) {
  if (!mesh || !mesh.isMesh || !face) return { error: '无法读取该面' };
  const triangles = collectFaceTriangles(mesh, geometry, face);
  if (!triangles || !triangles.samples.length) return { error: '该面没有可分析的三角面' };

  const avgNormal = triangles.avgNormal || triangles.samples[0].n.clone();
  const normalVar = normalVariation(triangles.samples, avgNormal);
  const click = clickPoint && Number.isFinite(clickPoint.x)
    ? new THREE.Vector3(clickPoint.x, clickPoint.y, clickPoint.z)
    : triangles.centroid.clone();
  const normalAtClick = clickNormal && Number.isFinite(clickNormal.x)
    ? new THREE.Vector3(clickNormal.x, clickNormal.y, clickNormal.z).normalize()
    : avgNormal.clone();

  // 平面：所有三角面法向几乎相同
  if (normalVar <= 2.0) {
    return withCommon(mesh, face, triangles, 'plane', {
      normalVariationDeg: normalVar,
      normal: [avgNormal.x, avgNormal.y, avgNormal.z],
      planePoint: [triangles.centroid.x, triangles.centroid.y, triangles.centroid.z],
      clickPoint: [click.x, click.y, click.z],
      normalAtClick: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
      completionLabel: '—',
    });
  }

  // 先判圆柱/圆锥，再判球面：浅球面很容易把圆柱误判成超大半径球面
  const axis = fitAxis(triangles.samples);
  if (axis) {
    const { u, v } = basisFor(axis);
    const origin = triangles.centroid;
    const projected = triangles.samples.map((s) => {
      const rel = s.c.clone().sub(origin);
      return { x: rel.dot(u), y: rel.dot(v) };
    });
    const circle = fitCircle2D(projected);

    // 圆锥：半径沿轴线性变化
    const ts = [];
    const rs = [];
    for (const s of triangles.samples) {
      const rel = s.c.clone().sub(origin);
      const t = rel.dot(axis);
      const radial = rel.clone().addScaledVector(axis, -t);
      ts.push(t);
      rs.push(radial.length());
    }
    const cone = fitLinear(ts, rs);
    let coneFit = null;
    if (cone && Math.abs(cone.slope) > 0.02) {
      const meanR = rs.reduce((a, b) => a + b, 0) / rs.length;
      const variation = Math.abs(cone.slope) * (Math.max(...ts) - Math.min(...ts));
      if (meanR > EPS && cone.rms / meanR < 0.035 && variation / meanR > 0.05) {
        coneFit = { ...cone, meanR, halfAngle: Math.atan(Math.abs(cone.slope)) * 180 / Math.PI };
      }
    }

    let cylFit = null;
    let axisDots = null;
    if (circle && circle.r > EPS) {
      const axisPoint0 = origin.clone().addScaledVector(u, circle.cx).addScaledVector(v, circle.cy);
      let err = 0;
      for (const s of triangles.samples) {
        const rel = s.c.clone().sub(axisPoint0);
        const t = rel.dot(axis);
        const radial = rel.clone().addScaledVector(axis, -t);
        const d = radial.length() - circle.r;
        err += d * d;
      }
      const rms = Math.sqrt(err / triangles.samples.length);
      axisDots = axisDotStats(triangles.samples, axis);
      if (rms / circle.r < 0.035 && axisDots.mean < 0.08 && axisDots.p90 < 0.25) {
        cylFit = { ...circle, rms, axisDot: axisDots.mean, axisDotP90: axisDots.p90 };
      }
    }

    if (coneFit && (!cylFit || coneFit.rms / coneFit.meanR <= cylFit.rms / cylFit.r + 0.008)) {
      const apexT = -coneFit.intercept / coneFit.slope;
      const apex = origin.clone().addScaledVector(axis, apexT);
      const center2d = { x: 0, y: 0 };
      const cov = coverageFromCentroids(projected, center2d.x, center2d.y);
      const pct = Math.min(100, Math.round((cov.coverage / TAU) * 100));
      return withCommon(mesh, face, triangles, 'cone', {
        normalVariationDeg: normalVar,
        normal: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
        axis: [axis.x, axis.y, axis.z],
        apex: [apex.x, apex.y, apex.z],
        axisPoint: [origin.x, origin.y, origin.z],
        radius: Math.abs(coneFit.intercept),
        diameter: Math.abs(coneFit.intercept) * 2,
        height: Math.max(...ts) - Math.min(...ts),
        halfAngleDeg: coneFit.halfAngle,
        fullAngleDeg: coneFit.halfAngle * 2,
        coveragePct: pct,
        coverageDeg: Math.round((cov.coverage / TAU) * 360),
        partial: pct < 95,
        completionLabel: pct < 95 ? '部分' : '完整',
        clickPoint: [click.x, click.y, click.z],
      });
    }

    if (cylFit) {
      const axisPoint = origin.clone().addScaledVector(u, circle.cx).addScaledVector(v, circle.cy);
      const cov = angularCoverage(projected, circle.cx, circle.cy);
      const pct = Math.min(100, Math.round((cov.coverage / TAU) * 100));
      const tsCyl = triangles.samples.map((s) => s.c.clone().sub(axisPoint).dot(axis));
      let radialNormal = normalAtClick.clone();
      const rel = click.clone().sub(axisPoint);
      const radial = rel.clone().addScaledVector(axis, -rel.dot(axis));
      if (radial.lengthSq() > EPS) radialNormal = radial.normalize();
      return withCommon(mesh, face, triangles, 'cylinder', {
        normalVariationDeg: normalVar,
        normal: [radialNormal.x, radialNormal.y, radialNormal.z],
        normalAtClick: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
        axis: [axis.x, axis.y, axis.z],
        axisPoint: [axisPoint.x, axisPoint.y, axisPoint.z],
        radius: circle.r,
        diameter: circle.r * 2,
        height: Math.max(...tsCyl) - Math.min(...tsCyl),
        coveragePct: pct,
        coverageDeg: Math.round((cov.coverage / TAU) * 360),
        partial: pct < 95,
        completionLabel: pct < 95 ? '部分' : '完整',
        clickPoint: [click.x, click.y, click.z],
      });
    }
  }

  // 球面：法向通过同一点；半径远大于面包围盒的“浅球面”不接受（多为圆柱误拟合）
  const sphere = fitSphere(triangles.samples);
  const bboxDiag = triangles.bbox.max.clone().sub(triangles.bbox.min).length();
  if (sphere && sphere.rms / sphere.radius < 0.03 && sphere.radius <= bboxDiag * 10) {
    const pct = Math.min(100, (triangles.area / (4 * Math.PI * sphere.radius * sphere.radius)) * 100);
    return withCommon(mesh, face, triangles, 'sphere', {
      normalVariationDeg: normalVar,
      normal: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
      normalAtClick: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
      center: [sphere.center.x, sphere.center.y, sphere.center.z],
      radius: sphere.radius,
      diameter: sphere.radius * 2,
      coveragePct: Math.round(pct),
      coverageDeg: Math.round(pct * 3.6),
      partial: pct < 95,
      completionLabel: pct < 95 ? '部分' : '完整',
      clickPoint: [click.x, click.y, click.z],
    });
  }

  // 自由曲面：给法向、变化范围、面积和包围盒
  return withCommon(mesh, face, triangles, 'freeform', {
    normalVariationDeg: normalVar,
    normal: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
    normalAtClick: [normalAtClick.x, normalAtClick.y, normalAtClick.z],
    clickPoint: [click.x, click.y, click.z],
    completionLabel: '—',
  });
}
