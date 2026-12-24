import gsap from 'gsap';
import { convertToExcalidrawElements } from '@excalidraw/excalidraw';
import type { TechnicalBoardDescriptor } from '@/lib/section-excalidraw-registry';
import type { Finding } from './motion';

/** The benchmark's smallest accepted label is 8 px at 1440 px width. */
const MIN_FONT_PX = 7.9;
type R = { x0: number; y0: number; x1: number; y1: number };
const overlap = (a: R, b: R) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
const area = (r: R) => Math.max(1, (r.x1 - r.x0) * (r.y1 - r.y0));

function shownOpacity(e: Element, stop: Element): number {
  let o = 1;
  for (let p: Element | null = e; p && p !== stop.parentElement; p = p.parentElement) {
    const s = getComputedStyle(p);
    if (s.visibility === 'hidden' || s.display === 'none') return 0;
    o *= Number(s.opacity);
  }
  return o;
}

export function clipTimeline(): gsap.core.Timeline | null {
  const all = gsap.globalTimeline.getChildren(false, false, true) as gsap.core.Timeline[];
  return all.sort((a, b) => b.duration() - a.duration())[0] ?? null;
}

/** B11: texts in a 2D clip must be readable, apart from each other and inside the film. */
export function inspectClip(): Finding[] {
  const film = document.querySelector('[data-testid$="-film"]');
  const tl = clipTimeline();
  if (!film || !tl) return [{ check: 'B11', severity: 'S1', observed: 'the clip did not start', expected: 'A film with a timeline.' }];
  tl.pause();
  const f = film.getBoundingClientRect();
  const found = new Map<string, Finding>();
  for (let k = 0; k <= 16; k++) {
    tl.progress(k / 16);
    const t = tl.time();
    const items = [...film.querySelectorAll('svg text')]
      .map((e) => ({ e, s: (e.textContent ?? '').trim(), r: e.getBoundingClientRect(), o: shownOpacity(e, film) }))
      .filter((i) => i.s && i.o > 0.35 && i.r.width > 0)
      .map((i) => ({ ...i, box: { x0: i.r.left, y0: i.r.top + i.r.height * 0.18, x1: i.r.right, y1: i.r.bottom - i.r.height * 0.18 } }));
    items.forEach((a, n) => {
      const m = (a.e as SVGGraphicsElement).getScreenCTM();
      const px = parseFloat(getComputedStyle(a.e).fontSize) * (m ? Math.hypot(m.a, m.b) : 1);
      if (px < MIN_FONT_PX) found.set(`small${a.s}`, { check: 'B11', severity: 'S3', atSeconds: t, observed: `"${a.s}" is ${px.toFixed(1)} px tall`, expected: `At least ${MIN_FONT_PX} px.` });
      if (a.r.left < f.left - 2 || a.r.right > f.right + 2 || a.r.top < f.top - 2 || a.r.bottom > f.bottom + 2) {
        found.set(`cut${a.s}`, { check: 'B11', severity: 'S3', atSeconds: t, observed: `"${a.s}" is cut off by the film edge`, expected: 'All text is inside the film.' });
      }
      for (const b of items.slice(n + 1)) {
        if (a.s === b.s) continue;
        const share = overlap(a.box, b.box) / Math.min(area(a.box), area(b.box));
        if (share > 0.12) found.set(`over${a.s}${b.s}`, { check: 'B11', severity: 'S2', atSeconds: t, observed: `"${a.s}" and "${b.s}" overlap by ${Math.round(share * 100)}%`, expected: 'Texts do not cover each other.' });
      }
    });
  }
  return [...found.values()];
}

/** B12: boxes, texts and arrows of a whiteboard must not collide. */
export function inspectBoard(board: TechnicalBoardDescriptor): Finding[] {
  const out: Finding[] = [];
  const els = convertToExcalidrawElements(structuredClone(board.skeletons) as Parameters<typeof convertToExcalidrawElements>[0], { regenerateIds: false });
  const live = els.filter((e) => !e.isDeleted);
  const rect = (e: (typeof live)[number], pad = 0): R => ({ x0: e.x + pad, y0: e.y + pad, x1: e.x + e.width - pad, y1: e.y + e.height - pad });
  const label = (e: (typeof live)[number]) => (e.type === 'text' ? `"${e.text.split('\n')[0]}"` : e.id);
  const boxes = live.filter((e) => e.type === 'rectangle' || e.type === 'ellipse' || e.type === 'diamond');
  const texts = live.filter((e) => e.type === 'text' && !e.containerId);
  const bound = live.filter((e) => e.type === 'text' && e.containerId);
  const inside = (a: R, b: R) => a.x0 >= b.x0 - 2 && a.y0 >= b.y0 - 2 && a.x1 <= b.x1 + 2 && a.y1 <= b.y1 + 2;

  boxes.forEach((a, n) => {
    for (const b of boxes.slice(n + 1)) {
      const A = rect(a);
      const B = rect(b);
      if (inside(A, B) || inside(B, A) || overlap(A, B) < 60) continue;
      out.push({ check: 'B12', severity: 'S2', observed: `boxes ${a.id} and ${b.id} overlap`, expected: 'Boxes are apart or one contains the other.' });
    }
  });
  texts.forEach((a, n) => {
    for (const b of texts.slice(n + 1)) {
      if (overlap(rect(a, 3), rect(b, 3)) > 40) out.push({ check: 'B12', severity: 'S2', observed: `${label(a)} and ${label(b)} overlap`, expected: 'Texts are apart.' });
    }
    for (const b of boxes) {
      const A = rect(a, 3);
      if (overlap(A, rect(b, 3)) > 60 && !inside(A, rect(b))) out.push({ check: 'B12', severity: 'S2', observed: `${label(a)} runs across the edge of box ${b.id}`, expected: 'Text is inside a box or clear of it.' });
    }
  });
  for (const t of bound) {
    const c = boxes.find((b) => b.id === (t as { containerId: string }).containerId);
    if (c && !inside(rect(t, 2), rect(c))) out.push({ check: 'B12', severity: 'S2', observed: `the label ${label(t)} does not fit in box ${c.id}`, expected: 'A label fits its box.' });
  }
  for (const a of live) {
    if (a.type !== 'arrow' && a.type !== 'line') continue;
    const ends = [a.startBinding?.elementId, a.endBinding?.elementId];
    const pts = a.points.map(([x, y]) => [a.x + x, a.y + y]);
    for (const b of [...boxes, ...texts]) {
      if (ends.includes(b.id)) continue;
      const r = rect(b, 6);
      let hit = false;
      for (let i = 1; i < pts.length && !hit; i++) {
        for (let k = 1; k < 40; k++) {
          const x = pts[i - 1][0] + ((pts[i][0] - pts[i - 1][0]) * k) / 40;
          const y = pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * k) / 40;
          if (x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) {
            hit = true;
            break;
          }
        }
      }
      // An unbound arrow may still start or end at a box it belongs to.
      const touchesEnd = [pts[0], pts.at(-1)!].some(([x, y]) => x > r.x0 - 12 && x < r.x1 + 12 && y > r.y0 - 12 && y < r.y1 + 12);
      if (hit && !(touchesEnd && b.type !== 'text')) out.push({ check: 'B12', severity: 'S2', observed: `arrow ${a.id} crosses ${label(b)}`, expected: 'Arrows go around boxes and texts.' });
    }
  }
  return out;
}
