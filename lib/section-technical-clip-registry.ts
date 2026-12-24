import type { Section3DKey } from '@/lib/section-3d-registry';
import { scenarioMedia } from './scenario-media';

/**
 * SVG + GSAP teaching clips — separate from Excalidraw whiteboards.
 * Which sections qualify, and how a clip decides its drawings, is MOD-14
 * (`docs/standards/14-technical-clip-silent-lecture-standard.md`).
 * A clip registers itself by its file name in `components/technical-clip/clips/<scenario id>/`:
 * `…Step2….tsx` or `…Memory….tsx`. The briefing never has one.
 */
export function hasTechnicalClip(
  scenarioId: string,
  sectionKey: Section3DKey
): boolean {
  return Boolean(scenarioMedia(scenarioId)?.clips.includes(sectionKey));
}
