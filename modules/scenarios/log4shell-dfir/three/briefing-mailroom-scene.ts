import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_TIMELINE_DURATION_SEC,
  evaluateLog4shellChoreography,
} from '../choreography';
import {
  buildCopperLoggingPress,
  buildMailroomEnvironment,
  buildPneumaticTubeAndAirlock,
  buildSortingConveyor,
  createContactShadow,
  createMailroomPbrPalette,
  createMailroomPlaque,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellBriefingPbrScene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(buildMailroomEnvironment(palette, textures));

  const conveyor = buildSortingConveyor(palette);
  conveyor.group.position.set(-5.0, 0, 0.25);
  root.add(conveyor.group);
  const convShadow = createContactShadow(2.2, 1.1, textures);
  convShadow.position.set(-5.0, 0.022, 0.25);
  root.add(convShadow);

  const press = buildCopperLoggingPress(palette);
  press.group.position.set(-0.55, 0, 0.2);
  root.add(press.group);
  const pressShadow = createContactShadow(1.9, 1.3, textures);
  pressShadow.position.set(-0.55, 0.022, 0.2);
  root.add(pressShadow);

  const tube = buildPneumaticTubeAndAirlock(palette);
  tube.group.position.set(3.4, 0, 0.2);
  root.add(tube.group);

  const pressPlaque = createMailroomPlaque(
    'LOG4J-CORE 2.14.1',
    'JndiLookup -> 2.17.1+ LITERAL',
    '#f59e0b',
    textures,
    2.8,
    0.64
  );
  pressPlaque.position.set(-0.55, 0.4, 2.2);
  pressPlaque.rotation.x = -0.35;
  root.add(pressPlaque);

  const annexPlaque = createMailroomPlaque(
    'ZEEK 1389 + AUDITD',
    'java -> sh · EGRESS AIRLOCK',
    '#38bdf8',
    textures,
    2.8,
    0.64
  );
  annexPlaque.position.set(5.6, 0.4, 2.2);
  annexPlaque.rotation.x = -0.35;
  root.add(annexPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.55, 2.9, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.8, 3.0, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 16.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.3, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_TIMELINE_DURATION_SEC) +
          LOG4SHELL_TIMELINE_DURATION_SEC) %
        LOG4SHELL_TIMELINE_DURATION_SEC /
        LOG4SHELL_TIMELINE_DURATION_SEC;
      const st = evaluateLog4shellChoreography(tNorm, cutawayMode);

      conveyor.parcel.position.x = -1.6 + st.conveyorParcelProgress * 3.1;
      conveyor.cameraLensMat.emissiveIntensity =
        0.4 + Math.sin(st.conveyorParcelProgress * Math.PI) * 1.1;

      press.cutawayHatch.rotation.x = -st.cutawayOpen * 0.94;
      const spinRate = 1.0 + st.cutawayOpen * 2.5 - st.egressValveClosed * 2.8;
      press.gears.forEach((g, idx) => {
        g.rotation.z = elapsedSec * Math.max(0.15, spinRate) * (idx % 2 === 0 ? 1 : -1);
      });

      const sealed = st.egressValveClosed > 0.55;
      press.literalShield.visible = sealed;
      tube.airlockValve.position.y = 3.9 - st.egressValveClosed * 1.45;
      tube.canister.visible = st.outboundTubeProgress > 0.02 && !sealed;
      tube.canister.position.x = -2.0 + st.outboundTubeProgress * 3.8;

      if (sealed) {
        tube.annexLampMat.color.setHex(0x10b981);
        tube.annexLampMat.emissive.setHex(0x059669);
        tube.annexLampMat.emissiveIntensity = 0.85;
      } else if (st.auditAlarmLevel > 0.2) {
        tube.annexLampMat.color.setHex(0xf43f5e);
        tube.annexLampMat.emissive.setHex(0xe11d48);
        tube.annexLampMat.emissiveIntensity = 0.5 + st.auditAlarmLevel * 1.1;
      } else {
        tube.annexLampMat.color.setHex(0x38bdf8);
        tube.annexLampMat.emissive.setHex(0x0284c7);
        tube.annexLampMat.emissiveIntensity = 0.45;
      }

      return {
        glitchIntensity: st.auditAlarmLevel * 0.42 * (1 - st.egressValveClosed),
        magicDustIntensity: 0.2 + st.outboundTubeProgress * 0.32,
        stasisIntensity: st.egressValveClosed * 0.52,
        brakeReleaseBoost: st.outboundTubeProgress * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
