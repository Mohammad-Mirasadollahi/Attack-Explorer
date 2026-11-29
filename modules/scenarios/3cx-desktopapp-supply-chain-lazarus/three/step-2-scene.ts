import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep2State } from '../choreography';
import {
  buildCleanroomEnvironment,
  buildTraderDeskAssembly,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep2Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures, isSoftwareGl);

  root.add(
    buildCleanroomEnvironment(
      palette,
      textures,
      14.0,
      9.8,
      'STEP #2 · INTERIOR PRISM CRACK & RC4 UNWIND',
      'ffmpeg.dll!av_buffer_create -> 0xFEEDFACE -> RWX',
      '#d97706'
    )
  );

  // Wide walnut office workbench so macro cutaway phone feels grounded in WKS-TRD-14
  const desk = buildTraderDeskAssembly(palette, textures, 8.2, 4.1, false);
  desk.position.set(0, 0, 0.25);
  root.add(desk);

  // Macro-scaled hero VoIP phone centered on the desk (genuine EV seal stays intact on opened lid!)
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.scale.setScalar(1.52);
  phone.group.position.set(-0.1, 0.96, 0.35);
  phone.hologramSeal.visible = true;
  root.add(phone.group);

  // Flanking angled desk diagnostic plaques (compact & inset so 100% visible inside viewport)
  const gearPlaque = createCleanroomPlaque(
    'ffmpeg.dll (UNSIGNED)',
    'HIJACKED: av_buffer_create',
    '#e11d48',
    textures,
    2.18,
    0.56
  );
  gearPlaque.position.set(-2.42, 1.32, 1.18);
  gearPlaque.rotation.y = 0.22;
  gearPlaque.rotation.x = -0.22;
  root.add(gearPlaque);

  const prismPlaque = createCleanroomPlaque(
    'd3dcompiler_47.dll',
    '0xFEEDFACE · KEY 3jB(2bsG#@c7',
    '#f59e0b',
    textures,
    2.28,
    0.56
  );
  prismPlaque.position.set(2.42, 1.32, 1.18);
  prismPlaque.rotation.y = -0.22;
  prismPlaque.rotation.x = -0.22;
  root.add(prismPlaque);

  const rwxPlaque = createCleanroomPlaque(
    'MEM_PRIVATE RWX (312 KB)',
    'VirtualAlloc @ 0x000001C948200000',
    '#38bdf8',
    textures,
    3.6,
    0.64
  );
  rwxPlaque.position.set(0.0, 4.15, -4.45);
  root.add(rwxPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.9, 2.35, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.95, 3.35, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.2, 8.9),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, 0.25),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.6, 0.35),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep2State(elapsedSec, cutawayMode);

      // Phase 1: Lid opens smoothly clear of interior gear/prism while valid EV seal gleams
      phone.lidPivot.rotation.x = -0.82 - s.cutawayOpen * 0.44;
      phone.interiorBay.visible = true;
      phone.riggedGear.rotation.y = s.gearAngle;

      // Phase 2: Articulated extractor fork reaches right & splits frosted prism off its base seam
      phone.extractorFork.position.x = 0.05 + s.prismCracked * 0.25;
      phone.prismTop.position.y = 0.94 + s.prismCracked * 0.56;
      phone.prismTop.rotation.y = elapsedSec * 0.9;
      phone.amberCore.position.y = 0.76 + s.prismCracked * 0.14;
      phone.amberCore.scale.setScalar(0.85 + s.prismCracked * 0.42);
      palette.amberCoreMat.emissiveIntensity =
        0.55 + s.prismCracked * 0.65 + Math.sin(elapsedSec * 5) * 0.12;

      // Phase 3: Golden RC4 cipher ribbon unwinds upward & unbacked holographic micro-radio hovers
      phone.cipherRibbon.visible = s.rc4Unwind > 0.04;
      phone.cipherRibbon.scale.setScalar(0.28 + s.rc4Unwind * 0.96);
      phone.cipherRibbon.rotation.y = elapsedSec * 2.9;

      phone.hoverRadio.visible = s.hoverRadioScale > 0.04;
      phone.hoverRadio.scale.setScalar(Math.max(0.01, s.hoverRadioScale));
      phone.hoverRadio.position.y = 1.78 + Math.sin(elapsedSec * 3.2) * 0.09;
      phone.hoverRadio.rotation.y = Math.sin(elapsedSec * 1.2) * 0.25;

      return {
        glitchIntensity: s.prismCracked * 0.22,
        magicDustIntensity: 0.24 + s.rc4Unwind * 0.46,
        stasisIntensity: 0.08,
        brakeReleaseBoost: s.hoverRadioScale * 0.36,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
