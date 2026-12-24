'use client';

import React from 'react';
import { registerScenarioMedia, type ScenarioMedia } from '@/lib/scenario-media';

/** Makes one scenario's media available before the players below it render. */
export function ScenarioMediaProvider({
  scenarioId,
  media,
  children,
}: {
  scenarioId: string;
  media: ScenarioMedia;
  children: React.ReactNode;
}) {
  registerScenarioMedia(scenarioId, media);
  return <>{children}</>;
}
