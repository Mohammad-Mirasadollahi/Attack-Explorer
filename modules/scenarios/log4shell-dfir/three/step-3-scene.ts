import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep3State,
} from '../choreography';
import {
  buildAnnexWarehouseKiosk,
  buildCopperPrintingPress,
  buildMailroomClerkWithWrench,
  buildMailroomEnvironment,
  buildStreetVacuumTubeWithAirlock,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep3Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Mailroom-to-Street Cross-Section separating Corporate Mailroom from Unverified Annex Warehouse
  root.add(
    buildMailroomEnvironment(palette, {
      includeStreetSplit: true,
      includeMailCubbies: true,
    })
  );

  // Left: Corporate Mailroom Copper Printing Press firing out the street vacuum tube
  const press = buildCopperPrintingPress(palette, {
    includeLiteralShield: false,
  });
  press.group.position.set(-2.65, 0.28, 0.2);
  press.group.scale.setScalar(0.95);
  root.add(press.group);

  // Mid-Left: Mailroom Clerk unexpectedly hoisting a heavy steel workshop wrench (`auditd java -> sh`)!
  const clerk = buildMailroomClerkWithWrench(palette);
  clerk.group.position.set(-0.45, 0.28, 0.85);
  clerk.group.scale.setScalar(1.08);
  clerk.group.rotation.y = 0.2;
  root.add(clerk.group);

  // Overhead Glass Street Vacuum Tube with Zeek Radar Ring (airlock valve stays open here)
  const vacuumTube = buildStreetVacuumTubeWithAirlock(
    palette,
    -2.1,
    2.6,
    3.05,
    0.2
  );
  vacuumTube.airlockGate.position.y = 4.02;
  root.add(vacuumTube.group);

  // Right (Across the Street): Unverified Brick Annex Warehouse + Revolving Crimson Workshop Siren
  const annex = buildAnnexWarehouseKiosk(palette, textures);
  annex.group.position.set(3.25, 0.14, 0.2);
  root.add(annex.group);

  // Brass Telemetry Plaque on left mailroom floor
  const plaqueTex = createMailroomPlaqueTexture(
    'DUAL BEHAVIORAL ALARM',
    'ZEEK TCP/1389 + AUDITD JAVA -> SH',
    '#F43F5E',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  plaque.position.set(-2.2, 0.68, 2.45);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.45, 3.35, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.15, 4.9, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.5, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.4, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.6, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep3State(tNorm, cutawayMode);

      press.cutawayHood.rotation.x = -st.cutawayOpen * 1.12;
      press.gears.forEach((g, idx) => {
        g.rotation.z += (idx % 2 === 0 ? 1 : -1) * 0.075;
      });
      press.inkRollers.forEach((r) => {
        r.rotation.x += 0.035;
      });

      // Phase 1: Crimson vacuum canister rockets across the glass street tube past the Zeek sensor ring!
      vacuumTube.canister.visible = true;
      vacuumTube.canister.position.x = THREE.MathUtils.lerp(
        vacuumTube.startX + 0.35,
        vacuumTube.endX - 0.25,
        st.canisterTravel
      );
      vacuumTube.zeekSensorRing.rotation.x = timeSec * 2.2;
      const zeekMat = vacuumTube.zeekSensorRing.material as THREE.MeshStandardMaterial;
      zeekMat.emissiveIntensity =
        0.9 + (st.canisterTravel > 0.35 ? 1.15 : 0.0);

      // Phase 2: Mailroom clerk hoists the red-handled steel workshop wrench (`auditd execve java -> sh`)!
      clerk.wrenchArm.rotation.x =
        -st.execveSpawnProgress * 2.25 -
        Math.sin(timeSec * 5.0) * 0.08 * st.execveSpawnProgress;
      clerk.head.rotation.y = Math.sin(timeSec * 1.8) * 0.24;

      // Phase 2-3: Annex Warehouse Revolving Siren flashes urgent pulsing crimson!
      const alarmStrength = Math.max(st.execveSpawnProgress, st.dualProofAlarm);
      const sirenMat = annex.sirenLamp.material as THREE.MeshStandardMaterial;
      annex.antennaDish.rotation.y = Math.sin(timeSec * 1.1) * 0.45;
      if (alarmStrength > 0.12) {
        sirenMat.color.setHex(0xf43f5e);
        sirenMat.emissive.setHex(0xe11d48);
        sirenMat.emissiveIntensity =
          1.2 + Math.abs(Math.sin(timeSec * 7.5)) * 1.3;
        annex.sirenSpinRig.visible = true;
        annex.sirenSpinRig.rotation.y = timeSec * 3.0;
      } else {
        sirenMat.color.setHex(0x38bdf8);
        sirenMat.emissive.setHex(0x0284c7);
        sirenMat.emissiveIntensity = 0.85;
        annex.sirenSpinRig.visible = false;
      }

      return {
        glitchIntensity: alarmStrength * 0.45,
        magicDustIntensity: 0.25 + st.canisterTravel * 0.45,
        stasisIntensity: st.dualProofAlarm * 0.3,
        brakeReleaseBoost: st.canisterTravel * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
