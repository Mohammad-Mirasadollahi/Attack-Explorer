'use client';

import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import {
  ANIME_3D_STAGE_STANDARD,
  type Section3DKey,
} from '@/lib/section-3d-registry';
import { hasTechnicalClip } from '@/lib/section-technical-clip-registry';
import { useHeavyMediaSlot } from '@/components/media/useHeavyMediaSlot';

function ClipLoading() {
  return (
    <div
      className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border-2 border-indigo-900/80 bg-[#0f172a]"
      data-testid="technical-clip-loading"
    >
      <div className="font-mono text-sm text-indigo-200">Loading technical clip…</div>
    </div>
  );
}

/** Loads the list of scenarios, then the clips of this scenario, then this one clip. */
function ClipLoader({ scenarioId, sectionKey }: { scenarioId: string; sectionKey: Section3DKey }) {
  const [Clip, setClip] = useState<React.ComponentType | null>(null);
  useEffect(() => {
    let live = true;
    // The condition is fixed at build time and keeps every clip out of the Worker's code.
    void (typeof window === 'undefined' ? Promise.reject(new Error('browser only')) : import('./clip-loaders.generated'))
      .then(({ CLIP_LOADERS }) => CLIP_LOADERS[scenarioId]?.())
      .then((clips) => clips?.[sectionKey]?.())
      .then((component) => {
        if (live && component) setClip(() => component);
      });
    return () => {
      live = false;
    };
  }, [scenarioId, sectionKey]);
  return Clip ? <Clip /> : <ClipLoading />;
}

export interface TechnicalClipEmbedProps {
  scenarioId: string;
  sectionKey: Section3DKey;
  className?: string;
}

/**
 * Cinematic SVG+GSAP teaching clip surface.
 * Not the Excalidraw whiteboard — keep these products separate.
 */
export function TechnicalClipEmbed({
  scenarioId,
  sectionKey,
  className = '',
}: TechnicalClipEmbedProps) {
  const { ref, active, activate } = useHeavyMediaSlot('clip');
  if (!hasTechnicalClip(scenarioId, sectionKey)) return null;

  return (
    <div
      ref={ref}
      className={className}
      data-testid={`technical-clip-embed-${sectionKey}`}
      data-clip-active={active ? 'true' : 'false'}
    >
      {active ? (
        <ClipLoader key={`${scenarioId}:${sectionKey}`} scenarioId={scenarioId} sectionKey={sectionKey} />
      ) : (
        <button
          type="button"
          onClick={activate}
          className={`anime-3d-stage-frame flex w-full cursor-pointer items-center justify-center bg-[#0B0F17] ${ANIME_3D_STAGE_STANDARD.viewportHeightClasses}`}
        >
          <span className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-700 bg-amber-400 px-4 py-2 font-mono text-xs font-extrabold text-slate-950">
            <Play className="h-3.5 w-3.5 fill-current" />
            Play technical clip
          </span>
        </button>
      )}
    </div>
  );
}
