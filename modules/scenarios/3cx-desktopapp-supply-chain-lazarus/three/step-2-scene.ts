import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep2State } from '../choreography';
import {
  buildCleanroomEnvironment,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep2Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 14.0, 10.0));

  // Walnut trader workbench pedestal
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.9, 3.2),
    palette.walnutDeskMat
  );
  desk.position.set(0, 0.45, 0.2);
  desk.castShadow = true;
  desk.receiveShadow = true;
  root.add(desk);
  root.add(createContactShadow(3.5, 1.8, textures, 0.42));

  // Macro-scaled cutaway VoIP handset centered on workbench
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.scale.setScalar(1.55);
  phone.group.position.set(0, 0.92, 0.2);
  phone.hologramSeal.visible = true;
  root.add(phone.group);

  // Side forensic plaques flanking the cutaway phone
  const leftPlaque = createCleanroomPlaque(
    'SIDELOAD: FFMPEG.DLL',
    'SEEKS 0xFEEDFACE MARKER',
    '#e11d48',
    textures,
    2.5,
    0.58
  );
  leftPlaque.position.set(-3.4, 3.25, -1.6);
  root.add(leftPlaque);

  const rightPlaque = createCleanroomPlaque(
    'RC4 KEY: 3jB(2bsG#@c7',
    'VIRTUALALLOC RWX 0x1C948200000',
    '#f59e0b',
    textures,
    2.7,
    0.58
  );
  rightPlaque.position.set(3.4, 3.25, -1.6);
  root.add(rightPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.6, 2.0, 0.2);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.6, 2.8, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.1, 7.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.3, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep2State(elapsedSec, cutawayMode);
      phone.lidPivot.rotation.x = -s.cutawayOpen * 1.2;
      phone.riggedGear.rotation.y = s.gearAngle;
      phone.prismTop.position.y = 0.88 + s.prismCracked * 0.48;
      phone.prismTop.rotation.y = elapsedSec * 1.1;
      phone.amberCore.scale.setScalar(0.8 + s.prismCracked * 0.45);
      phone.cipherRibbon.visible = s.rc4Unwind > 0.04;
      phone.cipherRibbon.scale.setScalar(0.35 + s.rc4Unwind * 0.95);
      phone.cipherRibbon.rotation.z = elapsedSec * 2.8;
      phone.hoverRadio.visible = s.hoverRadioScale > 0.04;
      phone.hoverRadio.scale.setScalar(Math.max(0.01, s.hoverRadioScale));
      phone.hoverRadio.position.y = 1.68 + Math.sin(elapsedSec * 3.2) * 0.1;
      phone.hoverRadio.rotation.y = elapsedSec * 0.9;
      return {
        glitchIntensity: s.rwxAllocated ? 0.34 : 0.08,
        magicDustIntensity: 0.25 + s.rc4Unwind * 0.45,
        stasisIntensity: 0,
        brakeReleaseBoost: s.prismCracked * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
