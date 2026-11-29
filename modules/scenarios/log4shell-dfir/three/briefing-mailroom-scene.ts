import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_TIMELINE_DURATION_SEC,
  evaluateLog4shellChoreography,
} from '../choreography';
import {
  buildAnnexWarehouseKiosk,
  buildCopperPrintingPress,
  buildLabeledParcel,
  buildMailroomClerkWithWrench,
  buildMailroomEnvironment,
  buildSortingConveyorWithArchCamera,
  buildStreetVacuumTubeWithAirlock,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Corporate Mailroom + Asphalt Street + Exterior Brick Divider Wall
  root.add(
    buildMailroomEnvironment(palette, {
      includeStreetSplit: true,
      includeMailCubbies: true,
    })
  );

  // Left: Sorting Belt Conveyor & Front-Desk Blue Arch Camera (EDGE-GW-02)
  const conveyor = buildSortingConveyorWithArchCamera(palette, 3.8);
  conveyor.group.position.set(-4.35, 0.28, 0.2);
  root.add(conveyor.group);

  const parcel = buildLabeledParcel(palette, false);
  parcel.position.set(-5.8, 1.31, 0.2);
  parcel.scale.setScalar(0.92);
  root.add(parcel);

  // Center-Left: Automated Copper Mailroom Printing Press (APP-JVM-01 · Log4j 2.14.1)
  const press = buildCopperPrintingPress(palette, {
    includeLiteralShield: true,
  });
  press.group.position.set(-0.65, 0.28, 0.2);
  root.add(press.group);

  // Articulated Mailroom Clerk standing beside the press (hoists workshop wrench in Act 4!)
  const clerk = buildMailroomClerkWithWrench(palette);
  clerk.group.position.set(-2.35, 0.28, 1.05);
  clerk.group.rotation.y = 0.35;
  root.add(clerk.group);

  // Overhead Glass Street Vacuum Tube, Zeek Sensor Ring & Hydraulic Emerald Airlock Valve
  const vacuumTube = buildStreetVacuumTubeWithAirlock(
    palette,
    -0.15,
    3.65,
    3.05,
    0.2
  );
  root.add(vacuumTube.group);

  // Right (Across the Street): Unverified Dark-Brick Annex Warehouse + Revolving Siren
  const annex = buildAnnexWarehouseKiosk(palette, textures);
  annex.group.position.set(4.45, 0.14, 0.2);
  root.add(annex.group);

  // Engraved Brass Facility Plaques on foreground floor
  const plaques: [number, string, string, string][] = [
    [-4.35, 'EDGE-GW-02', 'NGINX + SURICATA CAMERA', '#38BDF8'],
    [-0.65, 'APP-JVM-01', 'LOG4J-CORE 2.14.1 PRESS', '#F59E0B'],
  ];
  for (const [px, title, sub, accent] of plaques) {
    const tex = createMailroomPlaqueTexture(title, sub, accent, textures);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.52, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.38,
        metalness: 0.32,
      })
    );
    board.position.set(px, 0.64, 2.75);
    board.rotation.x = -0.28;
    root.add(board);
  }

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.65, 3.35, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.45, 4.7, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 16.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.6, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_TIMELINE_DURATION_SEC) +
          LOG4SHELL_TIMELINE_DURATION_SEC) %
        LOG4SHELL_TIMELINE_DURATION_SEC /
        LOG4SHELL_TIMELINE_DURATION_SEC;
      const st = evaluateLog4shellChoreography(tNorm, cutawayMode);

      // Animate conveyor rubber belt & rollers smoothly
      palette.beltTexture.offset.x = -timeSec * 0.65;
      conveyor.rollers.forEach((r) => {
        r.rotation.z = -timeSec * 2.8;
      });

      // Act 1: Parcel glides under front-desk blue arch camera straight into the copper press
      parcel.position.x = THREE.MathUtils.lerp(
        -5.85,
        -2.25,
        st.conveyorParcelProgress
      );
      const underCam =
        st.conveyorParcelProgress > 0.28 && st.conveyorParcelProgress < 0.65;
      const lensMat = conveyor.cameraLens.material as THREE.MeshStandardMaterial;
      lensMat.emissiveIntensity = underCam ? 2.1 : 0.85;
      const scMat = conveyor.scanCurtain.material as THREE.MeshBasicMaterial;
      scMat.opacity = underCam ? 0.38 : 0.14;

      // Act 2: Cutaway glass lifts & brass lookup gears spin furiously until 2.17.1+ literal shield locks them!
      const patched = st.egressValveClosed > 0.55;
      press.cutawayHood.rotation.x = -st.cutawayOpen * 1.12 * (patched ? 0.1 : 1);
      const gearSpeed = patched ? 0.0 : 2.6 + st.cutawayOpen * 2.4;
      press.gears.forEach((g, idx) => {
        g.rotation.z += (idx % 2 === 0 ? 1 : -1) * gearSpeed * 0.016;
      });
      press.inkRollers.forEach((r) => {
        r.rotation.x += 0.03;
      });
      press.pressureNeedle.rotation.z = patched
        ? 0.5
        : -0.75 - Math.sin(timeSec * 7) * 0.15;

      // Act 5: Emerald Literal-Ink Shield bolts cleanly over the copper press!
      press.literalShield.visible = st.egressValveClosed > 0.35;
      press.literalShield.position.z = THREE.MathUtils.lerp(
        1.75,
        0.92,
        Math.max(0, (st.egressValveClosed - 0.35) / 0.65)
      );

      // Act 3: Crimson pneumatic canister rockets down the street glass vacuum tube (stopped by airlock in Act 5!)
      const maxX =
        st.egressValveClosed > 0.25 ? vacuumTube.airlockX - 0.45 : vacuumTube.endX - 0.25;
      vacuumTube.canister.visible = st.outboundTubeProgress > 0.02;
      vacuumTube.canister.position.x = THREE.MathUtils.lerp(
        vacuumTube.startX + 0.35,
        maxX,
        st.outboundTubeProgress
      );
      vacuumTube.zeekSensorRing.rotation.x = timeSec * 1.8;

      // Act 5: Heavy Hydraulic Emerald Airlock Valve slams straight down across the street tube!
      vacuumTube.airlockGate.position.y = THREE.MathUtils.lerp(
        3.98,
        3.05,
        st.egressValveClosed
      );

      // Act 4: Mailroom clerk unexpectedly hoists heavy steel workshop wrench (`auditd java -> sh`)!
      const wrenchLift = st.auditAlarmLevel * (1 - st.egressValveClosed);
      clerk.wrenchArm.rotation.x = -wrenchLift * 2.15;
      clerk.head.rotation.y = Math.sin(timeSec * 1.6) * 0.22;

      // Annex Warehouse Revolving Siren Beacon shifts Sky -> Pulsing Crimson (Act 4) -> Calm Emerald (Act 5)
      const sirenMat = annex.sirenLamp.material as THREE.MeshStandardMaterial;
      annex.antennaDish.rotation.y = Math.sin(timeSec * 0.9) * 0.4;
      if (st.egressValveClosed > 0.6) {
        sirenMat.color.setHex(0x10b981);
        sirenMat.emissive.setHex(0x059669);
        sirenMat.emissiveIntensity = 1.05;
        annex.sirenSpinRig.visible = false;
      } else if (st.auditAlarmLevel > 0.15) {
        sirenMat.color.setHex(0xf43f5e);
        sirenMat.emissive.setHex(0xe11d48);
        sirenMat.emissiveIntensity =
          1.2 + Math.abs(Math.sin(timeSec * 7.5)) * 1.2;
        annex.sirenSpinRig.visible = true;
        annex.sirenSpinRig.rotation.y = timeSec * 2.8;
      } else {
        sirenMat.color.setHex(0x38bdf8);
        sirenMat.emissive.setHex(0x0284c7);
        sirenMat.emissiveIntensity = 0.85;
        annex.sirenSpinRig.visible = false;
      }

      return {
        glitchIntensity: st.auditAlarmLevel * (1 - st.egressValveClosed) * 0.45,
        magicDustIntensity: 0.22 + st.outboundTubeProgress * 0.45,
        stasisIntensity: st.egressValveClosed * 0.85,
        brakeReleaseBoost: st.outboundTubeProgress * (1 - st.egressValveClosed) * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
