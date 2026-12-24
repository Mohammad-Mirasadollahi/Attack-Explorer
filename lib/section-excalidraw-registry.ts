import type { Section3DKey } from '@/lib/section-3d-registry';
import { scenarioMedia } from './scenario-media';
import type {
  BoardTooltip,
  BoardTooltipField,
  BoardTooltipKind,
  TechnicalBoardDescriptor,
  TechnicalBoardSkeleton,
} from '@/modules/scenarios/process-hollowing/excalidraw';

export type {
  BoardTooltip,
  BoardTooltipField,
  BoardTooltipKind,
  TechnicalBoardDescriptor,
  TechnicalBoardSkeleton,
};

export function hasTechnicalWhiteboard(
  scenarioId: string,
  sectionKey: Section3DKey
): boolean {
  return Boolean(scenarioMedia(scenarioId)?.boards[sectionKey]);
}

export function getTechnicalWhiteboard(
  scenarioId: string,
  sectionKey: Section3DKey
): TechnicalBoardDescriptor | null {
  return scenarioMedia(scenarioId)?.boards[sectionKey] ?? null;
}

export function listTechnicalWhiteboardSections(
  scenarioId: string
): Section3DKey[] {
  const boards = scenarioMedia(scenarioId)?.boards;
  if (!boards) return [];
  return Object.keys(boards) as Section3DKey[];
}
