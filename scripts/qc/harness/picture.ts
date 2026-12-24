import * as THREE from 'three';
import type { StageInspectionHandle } from '@/components/three/AnimeSection3DStage';
import { qcTag } from '@/components/three/kit/tags';
import type { Section3DDescriptor, StandardCameraPresetId } from '@/lib/section-3d-registry';
import { isSolidMesh, nameOf, type Finding } from './motion';

/** Limits for checks B1, B2, B3 and B10. */
export const PICTURE_LIMITS = {
  visibleShare: 0.6,
  minFrameShare: 0.15,
  maxFrameShare: 0.85,
  /** A standing person is tall and narrow, so enough height also counts. */
  minHeightShare: 0.45,
  textOverlap: 0.05,
  phaseChange: 0.015,
};

type Rect = { x: number; y: number; w: number; h: number; name: string };

const W = 360;
const H = 225;

/** Panels that cover the picture, in canvas pixels. */
function hudRects(canvas: HTMLCanvasElement): Rect[] {
  const c = canvas.getBoundingClientRect();
  const stage = canvas.closest('[data-testid^="section-3d-stage-"]')!;
  const pick = (sel: string, name: string): Rect[] =>
    [...stage.querySelectorAll(sel)].map((e) => {
      const r = e.getBoundingClientRect();
      return { x: r.x - c.x, y: r.y - c.y, w: r.width, h: r.height, name };
    });
  return [
    ...pick('[data-testid^="section-3d-caption-"]', 'story card'),
    ...pick('[data-testid^="section-3d-cutaway-btn-"], [data-testid^="section-3d-fullpage-btn-"]', 'top-right buttons'),
    ...pick('[data-testid^="section-3d-bottom-dock-"] > div', 'control dock'),
  ];
}

const isText = (m: THREE.Mesh) => {
  const mats = Array.isArray(m.material) ? m.material : [m.material];
  return mats.some((x) => {
    const map = (x as THREE.MeshBasicMaterial).map as THREE.Texture | null;
    return Boolean(map && (map as THREE.CanvasTexture).isCanvasTexture && !(x.transparent && !x.depthWrite));
  });
};

/** Blanks every drawn sign and screen, for the silent review. Returns the undo. */
export function hideText(scene: THREE.Scene): () => void {
  const undo: (() => void)[] = [];
  scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || !isText(m)) return;
    for (const x of (Array.isArray(m.material) ? m.material : [m.material]) as THREE.MeshBasicMaterial[]) {
      if (!x.map || !(x.map as THREE.CanvasTexture).isCanvasTexture) continue;
      const map = x.map;
      const color = x.color?.clone();
      const img = map.image as HTMLCanvasElement;
      const px = img.getContext?.('2d')?.getImageData(Math.floor(img.width * 0.5), Math.floor(img.height * 0.04) + 1, 1, 1).data;
      x.map = null;
      if (px && x.color) x.color.setRGB(px[0] / 255, px[1] / 255, px[2] / 255, THREE.SRGBColorSpace);
      x.needsUpdate = true;
      undo.push(() => {
        x.map = map;
        if (color) x.color.copy(color);
        x.needsUpdate = true;
      });
    }
  });
  return () => undo.forEach((f) => f());
}

export function inspectPicture(h: StageInspectionHandle, d: Section3DDescriptor, shots: { t: number; cam: StandardCameraPresetId }[]): Finding[] {
  const out: Finding[] = [];
  const canvas = h.renderer.domElement;
  const cw = canvas.clientWidth;
  const ch = canvas.clientHeight;
  const target = new THREE.WebGLRenderTarget(W, H);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false });
  const black = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, toneMapped: false });
  const buf = new Uint8Array(W * H * 4);

  const all: THREE.Mesh[] = [];
  h.bespoke.root.traverse((o) => (o as THREE.Mesh).isMesh && all.push(o as THREE.Mesh));
  const texts = all.filter(isText);
  const tagged: { o: THREE.Object3D; phases: true | number[] }[] = [];
  h.bespoke.root.traverse((o) => {
    const s = qcTag(o)?.subject;
    if (s) tagged.push({ o, phases: s });
  });
  if (!tagged.length) {
    out.push({ check: 'B1', severity: 'S2', observed: 'the scene does not declare its subject', expected: 'markSubject() names what the viewer must see in each phase.' });
  }
  const worst = new Map<string, Finding & { score: number }>();
  const keep = (key: string, score: number, f: Finding) => {
    const e = worst.get(key);
    if (!e || score > e.score) worst.set(key, { ...f, score });
  };

  const shoot = (setup: () => void) => {
    const { scene, renderer, camera } = h;
    const bg = scene.background;
    const env = scene.environment;
    const mask = camera.layers.mask;
    const auto = renderer.autoClear;
    const shadow = renderer.shadowMap.autoUpdate;
    scene.background = null;
    scene.environment = null;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x000000, 1);
    renderer.autoClear = true;
    setup();
    renderer.readRenderTargetPixels(target, 0, 0, W, H, buf);
    renderer.setRenderTarget(null);
    scene.background = bg;
    scene.environment = env;
    scene.overrideMaterial = null;
    camera.layers.mask = mask;
    renderer.autoClear = auto;
    renderer.shadowMap.autoUpdate = shadow;
  };

  const hud = hudRects(canvas);
  const covered = (px: number, py: number) => hud.some((r) => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h);

  for (const { t, cam } of shots) {
    h.renderAt(t, cam, false);
    const phase = Math.max(0, d.phases.findIndex((p) => t >= p.startSec && t < p.endSec));

    /* B1, B2: subject alone, then subject behind everything that hides it */
    const now = tagged.filter((s) => s.phases === true || s.phases.includes(phase)).map((s) => s.o);
    if (tagged.length && !now.length) {
      keep(`none${phase}`, 1, { check: 'B1', severity: 'S2', atSeconds: t, observed: `no subject is declared for phase ${phase + 1}`, expected: 'Every phase has a subject.' });
    }
    if (now.length) {
      const mine = new Set<THREE.Object3D>();
      now.forEach((o) => o.traverse((c) => mine.add(c)));
      for (const m of all) {
        m.layers.disable(1);
        m.layers.disable(2);
        if (mine.has(m)) m.layers.enable(1);
        else if (isSolidMesh(m)) m.layers.enable(2);
      }
      shoot(() => {
        h.scene.overrideMaterial = white;
        h.camera.layers.set(1);
        h.renderer.render(h.scene, h.camera);
      });
      let alone = 0;
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let i = 0; i < W * H; i++) {
        if (buf[i * 4] < 128) continue;
        alone++;
        const x = i % W;
        const y = H - 1 - Math.floor(i / W);
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      shoot(() => {
        h.scene.overrideMaterial = black;
        h.camera.layers.set(2);
        h.renderer.render(h.scene, h.camera);
        h.renderer.autoClear = false;
        h.scene.overrideMaterial = white;
        h.camera.layers.set(1);
        h.renderer.render(h.scene, h.camera);
      });
      let seen = 0;
      for (let i = 0; i < W * H; i++) {
        if (buf[i * 4] < 128) continue;
        const x = ((i % W) / W) * cw;
        const y = ((H - 1 - Math.floor(i / W)) / H) * ch;
        if (!covered(x, y)) seen++;
      }
      const names = now.map(nameOf).join(', ');
      const share = alone ? seen / alone : 0;
      if (share < PICTURE_LIMITS.visibleShare) {
        keep(`b1${cam}`, 1 - share, { check: 'B1', severity: 'S2', atSeconds: t, camera: cam, observed: `only ${Math.round(share * 100)}% of the subject (${names}) can be seen`, expected: `At least ${PICTURE_LIMITS.visibleShare * 100}% is unobstructed.` });
      }
      const area = alone ? ((x1 - x0 + 1) * (y1 - y0 + 1)) / (W * H) : 0;
      const tall = alone ? (y1 - y0 + 1) / H : 0;
      if ((area < PICTURE_LIMITS.minFrameShare && tall < PICTURE_LIMITS.minHeightShare) || area > PICTURE_LIMITS.maxFrameShare) {
        keep(`b2${cam}`, Math.abs(area - 0.4), { check: 'B2', severity: 'S2', atSeconds: t, camera: cam, observed: `the subject (${names}) fills ${Math.round(area * 100)}% of the frame`, expected: `${PICTURE_LIMITS.minFrameShare * 100}% to ${PICTURE_LIMITS.maxFrameShare * 100}%.` });
      }
    }

    /* B3: signs and screens against panels and frame edges */
    for (const m of texts) {
      let shown = true;
      for (let p: THREE.Object3D | null = m; p; p = p.parent) shown &&= p.visible;
      if (!shown) continue;
      m.geometry.computeBoundingBox();
      const b = m.geometry.boundingBox!;
      const n = new THREE.Vector3(0, 0, 1).transformDirection(m.matrixWorld);
      const c = b.getCenter(new THREE.Vector3()).applyMatrix4(m.matrixWorld);
      if (n.dot(h.camera.position.clone().sub(c)) < 0) continue;
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      let behind = false;
      for (let k = 0; k < 8; k++) {
        const p = new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld).project(h.camera);
        if (p.z > 1) behind = true;
        x0 = Math.min(x0, (p.x * 0.5 + 0.5) * cw); x1 = Math.max(x1, (p.x * 0.5 + 0.5) * cw);
        y0 = Math.min(y0, (-p.y * 0.5 + 0.5) * ch); y1 = Math.max(y1, (-p.y * 0.5 + 0.5) * ch);
      }
      if (behind || x1 < 0 || y1 < 0 || x0 > cw || y0 > ch) continue;
      const area = Math.max(1, (x1 - x0) * (y1 - y0));
      if (area < 900) continue;
      const cut = 1 - (Math.max(0, Math.min(cw, x1) - Math.max(0, x0)) * Math.max(0, Math.min(ch, y1) - Math.max(0, y0))) / area;
      if (cut > PICTURE_LIMITS.textOverlap && cut < 0.95) {
        keep(`b3cut${m.id}`, cut, { check: 'B3', severity: 'S3', atSeconds: t, camera: cam, observed: `the sign ${nameOf(m)} is cut off by the frame edge (${Math.round(cut * 100)}%)`, expected: 'A sign is fully inside the frame or fully outside it.' });
      }
      for (const r of hud) {
        const ox = Math.max(0, Math.min(x1, r.x + r.w) - Math.max(x0, r.x));
        const oy = Math.max(0, Math.min(y1, r.y + r.h) - Math.max(y0, r.y));
        const share = (ox * oy) / area;
        if (share > PICTURE_LIMITS.textOverlap && share < 0.98) {
          keep(`b3hud${m.id}${r.name}`, share, { check: 'B3', severity: 'S3', atSeconds: t, camera: cam, observed: `the sign ${nameOf(m)} is ${Math.round(share * 100)}% under the ${r.name}`, expected: 'Signs stay clear of the panels.' });
        }
      }
    }
  }

  /* B10: the picture at the end of a phase differs from its start. One fixed camera, at the place the phase is filmed from. */
  const color = new THREE.WebGLRenderTarget(W, H);
  const grab = (t: number, view: string) => {
    h.renderAt(t, 'DIRECTOR', false);
    const p = d.cameraPresets.find((c) => c.id === view) ?? d.cameraPresets[0];
    const eye = h.camera.clone();
    eye.position.set(...p.position);
    eye.lookAt(...p.target);
    eye.updateMatrixWorld();
    h.renderer.setRenderTarget(color);
    h.renderer.render(h.scene, eye);
    const px = new Uint8Array(W * H * 4);
    h.renderer.readRenderTargetPixels(color, 0, 0, W, H, px);
    h.renderer.setRenderTarget(null);
    return px;
  };
  d.phases.forEach((p, i) => {
    const len = p.endSec - p.startSec;
    const view = p.view ?? 'DIRECTOR';
    const a = grab(p.startSec + len * 0.03, view);
    const b = grab(p.endSec - len * 0.03, view);
    let diff = 0;
    for (let k = 0; k < a.length; k += 4) if (Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]) > 36) diff++;
    const share = diff / (W * H);
    if (share < PICTURE_LIMITS.phaseChange) {
      out.push({ check: 'B10', severity: 'S2', atSeconds: p.startSec, camera: view, observed: `phase ${i + 1} ends almost as it began (${(share * 100).toFixed(1)}% of the picture changes)`, expected: `At least ${PICTURE_LIMITS.phaseChange * 100}% changes.` });
    }
  });
  color.dispose();
  target.dispose();
  white.dispose();
  black.dispose();
  out.push(...[...worst.values()].map(({ score: _score, ...f }) => f));
  return out;
}

/** A6: building and disposing the scene again and again must not keep anything on the graphics card. */
export function inspectCleanup(h: StageInspectionHandle, build: () => { root: THREE.Object3D; dispose: () => void }): Finding[] {
  const scene = new THREE.Scene();
  const cam = h.camera.clone();
  const target = new THREE.WebGLRenderTarget(64, 40);
  const once = () => {
    const s = build();
    scene.add(s.root);
    h.renderer.setRenderTarget(target);
    h.renderer.render(scene, cam);
    h.renderer.setRenderTarget(null);
    scene.remove(s.root);
    s.dispose();
    // The stage itself releases geometries and materials when it closes.
    s.root.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      for (const x of m.material ? [m.material].flat() : []) x.dispose();
    });
  };
  once();
  const g0 = h.renderer.info.memory.geometries;
  const t0 = h.renderer.info.memory.textures;
  for (let i = 0; i < 5; i++) once();
  const g = h.renderer.info.memory.geometries - g0;
  const t = h.renderer.info.memory.textures - t0;
  target.dispose();
  return g > 0 || t > 0
    ? [{ check: 'A6', severity: 'S2', observed: `opening the scene 5 times leaves ${g} geometries and ${t} textures behind`, expected: 'dispose() releases everything.' }]
    : [];
}
