import * as THREE from 'three';

/** Most things that can darken one table at the same time. The nearest to the surface win. */
const MOST = 40;
/** Above this height a thing no longer darkens the surface. */
const REACH = 0.07;
const TIP = /^(fingerTips|middleTip|indexTip|thumbTip)/;

interface Mark { x: number; z: number; w: number; d: number; turn: number; strength: number }

/**
 * The soft dark edge under things that touch a surface.
 * The light of the stage falls from the front, so the shadow of a box lies behind it, where the viewer does not see it.
 * On a white table things then seem to float. This sheet lies on the surface and follows everything on it, also fingers.
 */
export function contactShadow(root: THREE.Object3D, on: THREE.Object3D, w: number, d: number, y: number): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const place = Array.from({ length: MOST }, () => new THREE.Vector4());
  const form = Array.from({ length: MOST }, () => new THREE.Vector3());
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { place: { value: place }, form: { value: form }, count: { value: 0 } },
    vertexShader: 'varying vec2 at; void main() { at = vec2(position.x, -position.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    // `place` holds the middle and the half sizes, `form` the direction and the strength.
    fragmentShader: `
      uniform vec4 place[${MOST}]; uniform vec3 form[${MOST}]; uniform int count; varying vec2 at;
      void main() {
        float light = 1.0;
        for (int i = 0; i < ${MOST}; i++) {
          if (i >= count) break;
          vec2 p = at - place[i].xy;
          p = abs(vec2(p.x * form[i].x - p.y * form[i].y, p.x * form[i].y + p.y * form[i].x)) - place[i].zw;
          float away = length(max(p, 0.0)) + min(max(p.x, p.y), 0.0);
          float near = 1.0 - smoothstep(-0.004, 0.034, away);
          light = min(light, 1.0 - form[i].z * near * near);
        }
        gl_FragColor = vec4(0.05, 0.07, 0.13, 1.0 - light);
      }`,
  });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
  sheet.name = 'contact shadow';
  sheet.rotation.x = -Math.PI / 2;
  sheet.position.y = y + 0.0008;
  sheet.raycast = () => {};

  const things: THREE.Mesh[] = [];
  const tips: THREE.Object3D[] = [];
  const collect = (o: THREE.Object3D) => {
    if (o === on || o === sheet) return;
    if (TIP.test(o.name)) tips.push(o);
    const m = o as THREE.Mesh;
    if (m.isMesh && m.castShadow && !(m as unknown as THREE.SkinnedMesh).isSkinnedMesh) things.push(m);
    o.children.forEach(collect);
  };
  const seen = (o: THREE.Object3D | null): boolean => !o || (o.visible && seen(o.parent));
  const toSheet = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const box = new THREE.Box3();
  const size = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const axis = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

  const mark = (o: THREE.Mesh): Mark | null => {
    const g = o.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    m.multiplyMatrices(toSheet, o.matrixWorld);
    // In the sheet x is to the right, y to the back and z up.
    box.copy(g.boundingBox!).applyMatrix4(m);
    if (box.min.z > REACH || box.max.z < 0.004 || box.min.z < -0.03) return null;
    box.getCenter(mid);
    if (Math.abs(mid.x) > w / 2 || Math.abs(mid.y) > d / 2) return null;
    const strength = 0.5 * (1 - Math.max(0, box.min.z) / REACH) ** 2 * Math.min(1, (box.max.z - box.min.z) / 0.03);
    // A thing that stands upright keeps its own direction. Any other one counts with the area it covers.
    g.boundingBox!.getSize(size);
    m.extractBasis(axis[0], axis[1], axis[2]);
    const long = axis.map((a) => a.length());
    const up = axis.findIndex((a, i) => Math.abs(a.z) > 0.996 * long[i]);
    if (up < 0) {
      box.getSize(size);
      return { x: mid.x, z: -mid.y, w: size.x / 2, d: size.y / 2, turn: 0, strength };
    }
    const [a, b] = [0, 1, 2].filter((i) => i !== up);
    const sizes = size.toArray();
    return { x: mid.x, z: -mid.y, w: (sizes[a] * long[a]) / 2, d: (sizes[b] * long[b]) / 2, turn: Math.atan2(axis[a].y, axis[a].x), strength };
  };

  let ready = false;
  sheet.onBeforeRender = () => {
    if (!ready) collect(root);
    ready = true;
    toSheet.copy(sheet.matrixWorld).invert();
    const marks: Mark[] = [];
    for (const o of things) {
      const k = seen(o) ? mark(o) : null;
      if (k && k.w > 0.004 && k.d > 0.004) marks.push(k);
    }
    for (const o of tips) {
      if (!seen(o)) continue;
      mid.setFromMatrixPosition(o.matrixWorld).applyMatrix4(toSheet);
      const wide = o.name.startsWith('fingerTips') ? 0.016 : 0.006;
      if (mid.z > -0.02 && mid.z < REACH) marks.push({ x: mid.x, z: -mid.y, w: wide, d: 0.012, turn: 0, strength: 0.42 * (1 - Math.max(0, mid.z - 0.01) / REACH) ** 2 });
    }
    marks.sort((p, q) => q.strength - p.strength).length = Math.min(marks.length, MOST);
    marks.forEach((k, i) => {
      place[i].set(k.x, k.z, k.w, k.d);
      form[i].set(Math.cos(k.turn), Math.sin(k.turn), k.strength);
    });
    material.uniforms.count.value = marks.length;
    material.uniformsNeedUpdate = true;
  };
  return sheet;
}
