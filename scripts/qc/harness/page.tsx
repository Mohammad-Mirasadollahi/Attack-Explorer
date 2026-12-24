import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import '@/modules/scenarios/all-media.generated';
import { AnimeSection3DStage, type StageInspectionHandle } from '@/components/three/AnimeSection3DStage';
import { createAnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { TechnicalClipEmbed } from '@/components/technical-clip/TechnicalClipEmbed';
import { TechnicalWhiteboardEmbed } from '@/components/excalidraw/TechnicalWhiteboardEmbed';
import { computeActivePhaseIndex, getSection3DDescriptor, listScenario3DSections, type Section3DKey, type StandardCameraPresetId } from '@/lib/section-3d-registry';
import { getTechnicalWhiteboard } from '@/lib/section-excalidraw-registry';
import { hasTechnicalClip } from '@/lib/section-technical-clip-registry';
import { loadBespokeSectionSceneFactory, SCENARIO_OVERVIEW_3D_LOADERS } from '@/modules/scenarios/three-registry';
import { plantedDescriptor, plantedScene, PLANTED } from './planted';
import { isSet, setDescriptor, setScene } from './gallery';
import { clipTimeline, inspectBoard, inspectClip } from './flat';
import { inspectMotion, type Finding } from './motion';
import { hideText, inspectCleanup, inspectPicture } from './picture';

const q = new URLSearchParams(location.search);
const id = q.get('s') ?? '';
const key = (q.get('k') ?? 'step-1') as Section3DKey;
const kind = q.get('m') ?? '3d';

/** Five moments: the middle of each phase, plus the first and last moment, thinned to five. */
function moments(phases: { startSec: number; endSec: number }[], duration: number): number[] {
  const all = [duration * 0.03, ...phases.map((p) => (p.startSec + p.endSec) / 2), duration * 0.97];
  if (all.length === 5) return all;
  return [0, 1, 2, 3, 4].map((i) => all[Math.round((i * (all.length - 1)) / 4)]);
}

const planted = PLANTED[id] || isSet(id);
const makeScene = (m: Parameters<typeof plantedScene>[1]) => (isSet(id) ? setScene(id, m) : plantedScene(id, m));
const makeDescriptor = () => (isSet(id) ? setDescriptor(id, createAnimeMaterialLibrary({ capabilities: { getMaxAnisotropy: () => 1 } } as THREE.WebGLRenderer)) : plantedDescriptor(id));
const loadFactory = async () => (planted ? null : loadBespokeSectionSceneFactory(id));

function Stage() {
  const [d] = useState(() => (planted ? makeDescriptor() : getSection3DDescriptor(id, key)));
  const onInspect = useMemo(
    () => (h: StageInspectionHandle) => {
      const times = moments(d!.phases, d!.durationSec);
      const cams: StandardCameraPresetId[] = ['VIEW_A', 'VIEW_B', 'VIEW_C'];
      const shots = [
        ...times.map((t) => ({ t, cam: 'DIRECTOR' as StandardCameraPresetId })),
        ...cams.map((cam, i) => ({ t: times[i + 1], cam })),
      ];
      let undo: (() => void) | null = null;
      Object.assign(window, {
        __qc: {
          shots,
          strip: d!.phases.map((p) => Array.from({ length: 12 }, (_, i) => p.startSec + ((i + 0.5) / 12) * (p.endSec - p.startSec))),
          show: (t: number, cam: StandardCameraPresetId, text: boolean) => {
            undo?.();
            undo = null;
            h.renderAt(t, cam);
            if (!text) {
              undo = hideText(h.scene);
              h.renderAt(t, cam);
            }
            document.body.dataset.silent = text ? '' : '1';
          },
          /** One small frame as a data URL, without waiting for the page to repaint. */
          grab: (t: number, cam: StandardCameraPresetId, w: number, hgt: number, quick = false) => {
            const back = hideText(h.scene);
            h.renderAt(t, cam, !quick);
            // Without the glow pass: much faster, good enough while building.
            if (quick) h.renderer.render(h.scene, h.camera);
            const c = document.createElement('canvas');
            c.width = w;
            c.height = hgt;
            c.getContext('2d')!.drawImage(h.renderer.domElement, 0, 0, w, hgt);
            back();
            return c.toDataURL('image/jpeg', 0.85);
          },
          /** What one frame costs: draw calls, triangles, the largest objects, and milliseconds with and without shadows. */
          cost: () => {
            const r = h.renderer;
            const time = (n: number) => {
              const a = performance.now();
              for (let i = 0; i < n; i++) {
                h.renderAt(i * 0.3, 'DIRECTOR', false);
                r.render(h.scene, h.camera);
                r.getContext().readPixels(0, 0, 1, 1, 6408, 5121, new Uint8Array(4));
              }
              return Math.round((performance.now() - a) / n);
            };
            time(1);
            const full = time(3);
            const info = { calls: r.info.render.calls, triangles: r.info.render.triangles, geometries: r.info.memory.geometries, programs: r.info.programs?.length };
            const size: Record<string, number> = {};
            let seen = 0;
            h.scene.traverse((o) => {
              const m = o as THREE.Mesh;
              if (!m.isMesh) return;
              seen++;
              const n = m.name || (m.parent?.name ? `${m.parent.name} ink` : '?');
              size[n] = (size[n] ?? 0) + (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3;
            });
            r.shadowMap.enabled = false;
            const plain = time(2);
            r.shadowMap.enabled = true;
            let moving = performance.now();
            for (let i = 0; i < 5; i++) h.bespoke.update(i, 0, false, 'AUTO');
            moving = Math.round((performance.now() - moving) / 5);
            const px = r.getDrawingBufferSize(new THREE.Vector2());
            return { full, plain, moving, px: `${px.x}x${px.y}`, meshes: seen, ...info, top: Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([n, v]) => `${n} ${Math.round(v)}`) };
          },
          /** Any camera, for looking closely while building. */
          free: (t: number, pos: number[], target: number[], w: number, hgt: number) => {
            h.renderAt(t, 'DIRECTOR', false);
            const eye = h.camera.clone();
            eye.near = 0.05;
            eye.position.fromArray(pos);
            eye.lookAt(new THREE.Vector3().fromArray(target));
            eye.updateProjectionMatrix();
            eye.updateMatrixWorld();
            h.renderer.render(h.scene, eye);
            const c = document.createElement('canvas');
            c.width = w;
            c.height = hgt;
            c.getContext('2d')!.drawImage(h.renderer.domElement, 0, 0, w, hgt);
            return c.toDataURL('image/jpeg', 0.9);
          },
          inspect: async (): Promise<{ findings: Finding[]; notes: string[]; ms: number[] }> => {
            const ms = [performance.now()];
            const picture = inspectPicture(h, d!, shots);
            ms.push(performance.now());
            const motion = inspectMotion(h.bespoke, d!.durationSec, (t) => computeActivePhaseIndex(d!, t));
            ms.push(performance.now());
            const factory = await loadFactory();
            const lib = createAnimeMaterialLibrary(h.renderer);
            const cleanup = inspectCleanup(h, () => (planted ? makeScene(lib) : factory!(d!.sceneKind as never, lib, false)));
            ms.push(performance.now());
            return { findings: [...picture, ...motion.findings, ...cleanup], notes: motion.notes, ms: ms.slice(1).map((x, i) => Math.round(x - ms[i])) };
          },
        },
      });
    },
    [d]
  );
  if (!d) return <p>no descriptor</p>;
  return <AnimeSection3DStage descriptor={d} onInspect={onInspect} loadScene={planted ? async () => (_k, m) => makeScene(m) : undefined} />;
}

function Overview() {
  const [C, setC] = useState<React.ComponentType | null>(null);
  React.useEffect(() => {
    SCENARIO_OVERVIEW_3D_LOADERS[id]?.().then((c) => setC(() => c));
  }, []);
  return C ? <C /> : null;
}

Object.assign(window, {
  THREE,
  __sections: () =>
    isSet(id) ? [{ key: 'step-1', stage: true, clip: false, board: false }] : listScenario3DSections(id).map((s) => ({
      key: s.sectionKey,
      stage: s.sceneKind !== 'bank-truck-briefing',
      clip: hasTechnicalClip(id, s.sectionKey),
      board: Boolean(getTechnicalWhiteboard(id, s.sectionKey)),
    })),
  __clip: { inspect: inspectClip, /* A GSAP timeline is thenable: returning it would make the caller wait for the end of the film. */ seek: (p: number) => void clipTimeline()?.pause().progress(p), beats: () => Object.values(clipTimeline()?.labels ?? {}), length: () => clipTimeline()?.duration() ?? 0 },
  __board: { inspect: () => inspectBoard(getTechnicalWhiteboard(id, key)!) },
});

createRoot(document.getElementById('root')!).render(
  <div style={{ width: 1440 }}>
    {kind === '3d' && <Stage />}
    {kind === 'overview' && <Overview />}
    {kind === 'clip' && <TechnicalClipEmbed scenarioId={id} sectionKey={key} />}
    {kind === 'board' && <TechnicalWhiteboardEmbed scenarioId={id} sectionKey={key} />}
  </div>
);
