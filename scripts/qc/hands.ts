/**
 * Every grip of every person: how far the hand stays away from the point it should hold, and where that point lies
 * from the body. Runs in Node without a browser, in seconds. Meant for building; checks B7 and B9 give the verdict.
 * Usage: node scripts/qc.mjs hands <id> [section,section]
 */
import * as THREE from 'three';
const g = globalThis as any;
const ctx: any = new Proxy({}, { get: (_t, k) => (k === 'createImageData' || k === 'getImageData' ? (w: number, h: number) => ({ data: new Uint8ClampedArray(4 * (w || 1) * (h || 1)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : k === 'measureText' ? () => ({ width: 1 }) : () => {}), set: () => true });
g.document ??= { createElement: () => ({ getContext: () => ctx, width: 1, height: 1, style: {} }) };
async function main() {
const { createAnimeMaterialLibrary } = await import('../../components/three/anime-toon-materials');
const { Person } = await import('../../components/three/kit/person');
const [id, only] = process.argv.slice(2);
const { sections } = await import(`../../modules/scenarios/${id}/sections`);
const { buildSectionScene } = await import(`../../modules/scenarios/${id}/three/index`);
const people: any[] = [];
const at0 = Person.prototype.at;
Person.prototype.at = function (this: any, t: number) { if (!people.includes(this)) people.push(this); at0.call(this, t); };
for (const key of only ? only.split(',') : Object.keys(sections)) {
  people.length = 0;
  const d = (sections as any)[key];
  const s = buildSectionScene(d.sceneKind, (createAnimeMaterialLibrary as any)({ capabilities: { getMaxAnisotropy: () => 1 } }));
  const worst = new Map<string, { gap: number; t: number; from: number; to: number; d: string }>();
  for (let t = 0; t < d.durationSec; t += 0.1) {
    s.update(t, 0, false, 'AUTO');
    s.root.updateMatrixWorld(true);
    for (const p of people) for (const [i, side] of (['left', 'right'] as const).entries()) {
      const r = p.reachAt(t, side);
      if (!r || r.w < 0.995) continue;
      const hand = p.hands[side].getWorldPosition(new THREE.Vector3());
      const gap = hand.distanceTo(r.goal);
      const span = p.reaches.filter((x: any) => x.side === side && t >= x.start).at(-1);
      const grip = `${p.look.name} ${side} ${span.start.toFixed(2)}`;
      const o = worst.get(grip) ?? { gap: 0, t: 0, from: t, to: t, d: '' };
      o.to = t;
      if (gap > o.gap) { o.gap = gap; o.t = t; const c = p.placeAt(t); o.d = r.goal.clone().sub(c.p).applyAxisAngle(new THREE.Vector3(0, 1, 0), -c.heading).toArray().map((x: number) => x.toFixed(2)).join(' '); }
      worst.set(grip, o);
    }
  }
  for (const [grip, o] of worst) console.log(`${o.gap > 0.02 ? 'SHORT' : 'ok   '} ${key} ${grip.padEnd(22)} gap ${o.gap.toFixed(3)} at ${o.t.toFixed(1)} (held ${o.from.toFixed(1)}-${o.to.toFixed(1)}) goal left/up/front ${o.d}`);
}
}
void main();
