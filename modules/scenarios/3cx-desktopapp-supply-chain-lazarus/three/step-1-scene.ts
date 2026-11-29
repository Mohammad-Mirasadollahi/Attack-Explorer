import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep1State } from '../choreography';
import {
  animateConveyorSlats,
  buildCleanroomEnvironment,
  buildConveyorAssembly,
  buildHologramPressMachine,
  buildQualityInspectorStation,
  buildSabotageArmAssembly,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep1Scene(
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
      16.6,
      10.8,
      'STEP #1 · PRE-SIGNING CLEANROOM TAMPER',
      'X_TRADER PIVOT -> 3CX CI/CD EV SIGNING GATE',
      '#f59e0b'
    )
  );

  // Full-length motorized cleanroom assembly conveyor
  const conveyor = buildConveyorAssembly(palette, textures, 12.2, 0.0, 0.25);
  root.add(conveyor.group);

  // Left (x = -3.8): Covert upstream X_TRADER chute & robotic sabotage arm
  const sabotageArm = buildSabotageArmAssembly(palette, textures);
  sabotageArm.group.position.set(-3.8, 4.6, 0.25);
  root.add(sabotageArm.group);

  // Center (x = 0.0): Official 3CX Ltd. EV Authenticode Gold Hologram Press
  const press = buildHologramPressMachine(palette, textures);
  press.group.position.set(0.0, 0.74, 0.22);
  root.add(press.group);

  // Right (x = 3.35): Cleanroom Quality Inspector with green laser scanner wand
  const inspector = buildQualityInspectorStation(palette, textures);
  inspector.group.position.set(3.35, 0.0, -1.35);
  inspector.group.rotation.y = -0.22;
  root.add(inspector.group);

  // Rear-left Sysmon forensic telemetry plaque showing how defenders catch unsigned ffmpeg.dll
  const sysmonPlaque = createCleanroomPlaque(
    'SYSMON EID 11 + EID 7',
    'UNSIGNED ffmpeg.dll IN SIGNED 3CX',
    '#e11d48',
    textures,
    3.4,
    0.64
  );
  sysmonPlaque.position.set(-4.15, 4.35, -4.86);
  root.add(sysmonPlaque);

  // Hero VoIP desktop telephone traveling along conveyor: -3.8 -> 0.0 (press) -> +3.35 (inspector)
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-3.8, 0.74, 0.25);
  phone.hoverRadio.visible = false;
  phone.cipherRibbon.visible = false;
  root.add(phone.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.8, 2.85, 0.9);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.0, 3.95, 0.9);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.05, 11.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep1State(elapsedSec, cutawayMode);

      animateConveyorSlats(conveyor, s.phoneXProgress);

      // Phase 1: Sabotage arm lowers from upstream vent and releases rigged ffmpeg.dll + d3dcompiler_47.dll
      sabotageArm.telescopingBoom.position.y = -0.36 - s.sabotageArmExtend * 1.1;
      const spread = s.riggedPartsSeated > 0.35 ? 0.16 : 0;
      sabotageArm.pincerLeft.position.x = -0.24 - spread;
      sabotageArm.pincerRight.position.x = 0.24 + spread;
      sabotageArm.carriedPayload.visible =
        s.sabotageArmExtend > 0.05 && s.riggedPartsSeated < 0.45;

      // Phone moves cleanly from tamper chute (-3.8) -> press die (0.0) -> inspector gate (+3.35)
      phone.group.position.x = -3.8 + s.phoneXProgress * 7.15;
      phone.lidPivot.rotation.x = -s.cutawayOpen * 1.18;
      phone.interiorBay.visible = s.cutawayOpen > 0.06;
      phone.riggedGear.visible = s.riggedPartsSeated > 0.2;
      phone.amberCore.visible = s.riggedPartsSeated > 0.2;
      phone.hologramSeal.visible = s.hologramAuthentic;
      phone.sealFlashRing.visible = s.pressStampDown > 0.25 || s.hologramAuthentic;
      phone.sealFlashRing.scale.setScalar(
        1 + Math.sin(elapsedSec * 5.5) * 0.12 + s.pressStampDown * 0.35
      );

      // Phase 2: Official EV Hologram Press stamps genuine 3CX Ltd. certificate
      press.ramGroup.position.y = 2.48 - s.pressStampDown * 1.12;
      press.statusLamp.scale.setScalar(1 + s.pressStampDown * 0.35);

      // Phase 3: Quality Inspector scans genuine outer hologram with green laser fan and waves unit out
      palette.emeraldSealMat.emissiveIntensity =
        0.42 + s.inspectorGreenPass * 0.72;
      inspector.laserFan.visible = s.inspectorGreenPass > 0.08;
      inspector.scannerArmPivot.rotation.x = -s.inspectorGreenPass * 0.22;
      inspector.waveArmPivot.rotation.z =
        s.inspectorGreenPass > 0.2
          ? Math.sin(elapsedSec * 6.5) * 0.38 + 0.58
          : 0;
      inspector.passLight.scale.setScalar(0.95 + s.inspectorGreenPass * 0.35);

      return {
        glitchIntensity: s.sabotageArmExtend * 0.26,
        magicDustIntensity: 0.16 + s.pressStampDown * 0.3,
        stasisIntensity: s.inspectorGreenPass * 0.28,
        brakeReleaseBoost: s.pressStampDown * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
