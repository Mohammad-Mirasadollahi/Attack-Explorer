import type { Section3DKey } from '@/lib/section-3d-registry';
import type { BoardTooltip, BoardTooltipKind, TechnicalBoardDescriptor, TechnicalBoardSkeleton } from '@/modules/scenarios/process-hollowing/excalidraw';

/**
 * Whiteboards for new scenarios. Boxes are placed by hand; arrows and their captions place themselves,
 * so a caption never runs into a box. A caption that has no room is an error while the board is built.
 */

export const TONE = {
  attacker: ['#be123c', '#ffe4e6'],
  victim: ['#0369a1', '#e0f2fe'],
  code: ['#4338ca', '#e0e7ff'],
  evidence: ['#047857', '#d1fae5'],
  gate: ['#b45309', '#fef3c7'],
  plain: ['#475569', '#f1f5f9'],
} as const;
export type Tone = keyof typeof TONE;

interface Box { id: string; x: number; y: number; w: number; h: number }
const FONT = 1;
/** Mean width of a character of the board font, in units of the font size. Measured with Excalidraw 0.18. */
const CHAR = 0.56;
const widthOf = (text: string, size: number) => Math.max(...text.split('\n').map((l) => l.length)) * size * CHAR;

export class Board {
  private readonly boxes = new Map<string, Box>();
  private readonly skeletons: TechnicalBoardSkeleton[] = [];
  private readonly tooltips: Record<string, BoardTooltip> = {};
  private hasNote = false;

  constructor(private readonly prefix: string, heading: string) {
    this.text('title', 40, 10, heading, 38, '#1e293b');
  }

  text(id: string, x: number, y: number, text: string, size = 20, colour: string = TONE.plain[0]): this {
    this.skeletons.push({ type: 'text', id: `${this.prefix}-${id}`, x, y, text, fontSize: size, fontFamily: FONT, strokeColor: colour });
    return this;
  }

  /** `tip` is [kind, title, where it lives, fields, plain explanation]. */
  box(id: string, tone: Tone, [x, y, w, h]: [number, number, number, number], label: string, tip: [BoardTooltipKind, string, string, Record<string, string>, string], size = 22): this {
    const [stroke, fill] = TONE[tone];
    const full = `${this.prefix}-${id}`;
    if (x + w > 1180 && y + h > 530) throw new Error(`${full}: the zoom control covers the lower right corner of the board`);
    this.boxes.set(id, { id: full, x, y, w, h });
    this.skeletons.push({
      type: 'rectangle', id: full, x, y, width: w, height: h,
      strokeColor: stroke, backgroundColor: fill, fillStyle: 'hachure', strokeWidth: 1.5, roughness: 1,
      label: { text: label, fontSize: size, textAlign: 'center' },
    });
    const [kind, title, module, fields, explain] = tip;
    this.tooltips[full] = { kind, title, module, fields: Object.entries(fields).map(([key, value]) => ({ key, value })), explain };
    return this;
  }

  /** Yellow teaching note. Every board has one. */
  note(at: [number, number, number, number], label: string, explain: string): this {
    this.hasNote = true;
    return this.box('note', 'gate', at, `NOTE  ${label}`, ['note', 'Note', 'For the reader', { idea: label.replace(/\n/g, ' ') }, explain], 20);
  }

  /** Straight arrow between two boxes of one row or one column. `at` moves it along the shared side (0 to 1). */
  link(from: string, to: string, caption = '', { at = 0.5, tone = 'plain' as Tone, size = 20 } = {}): this {
    const a = this.boxes.get(from);
    const b = this.boxes.get(to);
    if (!a || !b) throw new Error(`${this.prefix}: no box ${a ? to : from}`);
    const gap = 8;
    const stroke = TONE[tone][0];
    const id = `${this.prefix}-${from}-${to}`;
    const right = b.x >= a.x + a.w;
    const left = b.x + b.w <= a.x;
    let start: [number, number];
    let way: [number, number];
    let note: [number, number];
    if (right || left) {
      const top = Math.max(a.y, b.y);
      const y = top + (Math.min(a.y + a.h, b.y + b.h) - top) * at;
      const x0 = right ? a.x + a.w : a.x;
      const x1 = right ? b.x : b.x + b.w;
      const room = Math.abs(x1 - x0);
      const need = widthOf(caption, size);
      if (caption && need > room - 8) throw new Error(`${id}: the caption needs ${Math.ceil(need)}, the gap is ${room}`);
      start = [x0 + (right ? gap : -gap), y];
      way = [(room - 2 * gap) * (right ? 1 : -1), 0];
      note = [(x0 + x1) / 2 - need / 2, y - size * 1.25 * caption.split('\n').length - 9];
    } else {
      const lo = Math.max(a.x, b.x);
      const x = lo + (Math.min(a.x + a.w, b.x + b.w) - lo) * at;
      const down = b.y >= a.y + a.h;
      const y0 = down ? a.y + a.h : a.y;
      const y1 = down ? b.y : b.y + b.h;
      start = [x, y0 + (down ? gap : -gap)];
      way = [0, (Math.abs(y1 - y0) - 2 * gap) * (down ? 1 : -1)];
      note = [x + 14, (y0 + y1) / 2 - (size * 1.25 * caption.split('\n').length) / 2];
    }
    if (caption) this.skeletons.push({ type: 'text', id: `${id}-cap`, x: note[0], y: note[1], text: caption, fontSize: size, fontFamily: FONT, strokeColor: stroke });
    this.skeletons.push({
      type: 'arrow', id, x: start[0], y: start[1], width: way[0], height: way[1], points: [[0, 0], way],
      strokeColor: stroke, strokeWidth: 2, roughness: 1, start: { id: a.id }, end: { id: b.id },
    });
    return this;
  }

  done(scenarioId: string, sectionKey: Section3DKey, boardBadge: string, title: string, subtitle: string, chalkHint: string): TechnicalBoardDescriptor {
    if (!this.hasNote) throw new Error(`${this.prefix}: a board needs a note()`);
    const bottom = Math.max(...[...this.boxes.values()].map((b) => b.y + b.h));
    this.text('hint', 40, bottom + 14, 'Point at a box to read more.', 18, '#94a3b8');
    return { scenarioId, sectionKey, boardBadge, title, subtitle, chalkHint, skeletons: this.skeletons, tooltips: this.tooltips };
  }
}
