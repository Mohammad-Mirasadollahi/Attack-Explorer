import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep4State,
} from '../choreography';
import {
  buildAnnexWarehouseKiosk,
  buildCopperPrintingPress,
  buildMailroomEnvironment,
  buildStreetVacuumTubeWithAirlock,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep4Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Mailroom-to-Street Cross-Section
  root.add(
    buildMailroomEnvironment(palette, {
      includeStreetSplit: true,
      includeMailCubbies: true,
    })
  );

  // Left: Copper Printing Press receiving its Bolt-On Glowing Emerald Literal-Ink Shield (2.17.1+)!
  const press = buildCopperPrintingPress(palette, {
    includeLiteralShield: true,
  });
  press.group.position.set(-2.35, 0.28, 0.2);
  root.add(press.group);

  // Center: Glass Street Vacuum Tube sealed cold by the Heavy Hydraulic Emerald Airlock Valve!
  const vacuumTube = buildStreetVacuumTubeWithAirlock(
    palette,
    -1.7,
    2.65,
    3.05,
    0.2
  );
  root.add(vacuumTube.group);

  // Right (Across the Street): Cut-Off Dark Brick Annex Warehouse with dimmed beacon
  const annex = buildAnnexWarehouseKiosk(palette, textures);
  annex.group.position.set(3.25, 0.14, 0.2);
  root.add(annex.group);

  // Emerald Secret-Rotation Verification Halo orbiting cleanly over the hardened press in Phase 3
  const rotateHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.72, 0.055, 10, 32),
    palette.emeraldAirlockMat.clone()
  );
  rotateHalo.rotation.x = Math.PI / 2;
  rotateHalo.position.set(-2.35, 2.35, 0.2);
  rotateHalo.visible = false;
  root.add(rotateHalo);

  // Brass Remediation Plaque
  const plaqueTex = createMailroomPlaqueTexture(
    'CISA ED 22-02 HARDENED',
    'LOG4J 2.17.1+ & DENY 389/1389/1099',
    '#10B981',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  plaque.position.set(-2.35, 0.68, 2.48);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.35, 3.4, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.75, 4.45, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.6, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.6, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep4State(tNorm, cutawayMode);

      // Phase 1: Solid Emerald Hydraulic Airlock Bulkhead slams straight down across the street vacuum tube!
      vacuumTube.airlockGate.position.y = THREE.MathUtils.lerp(
        3.95,
        3.05,
        st.airlockDropProgress
      );
      // Outbound crimson canister gets stopped cold right before the closed emerald bulkhead!
      vacuumTube.canister.visible = true;
      vacuumTube.canister.position.x =
        vacuumTube.airlockX - 0.52 - Math.abs(Math.sin(timeSec * 3.0)) * 0.14;
      vacuumTube.zeekSensorRing.rotation.x = timeSec * 1.2;

      // Phase 2: Glowing Emerald Literal-Ink Shield (2.17.1+) bolts cleanly over the copper press gears!
      const shieldVisible = st.literalPatchProgress > 0.04;
      press.literalShield.visible = shieldVisible;
      press.literalShield.position.z = THREE.MathUtils.lerp(
        1.85,
        0.92,
        st.literalPatchProgress
      );
      const gearSpin = Math.max(0, 1 - st.literalPatchProgress * 1.35);
      press.gears.forEach((g, idx) => {
        g.rotation.z += (idx % 2 === 0 ? 1 : -1) * gearSpin * 0.06;
      });
      press.cutawayHood.rotation.x = -st.cutawayOpen * 0.9 * gearSpin;
      press.inkRollers.forEach((r) => {
        r.rotation.x += 0.025;
      });

      // Phase 3: Clean Rebuild & Credential Rotation Emerald Halo pulses smoothly
      rotateHalo.visible = st.secretRotateProgress > 0.05;
      if (rotateHalo.visible) {
        rotateHalo.rotation.z = timeSec * 1.5;
        rotateHalo.position.y = 1.9 + Math.sin(timeSec * 2.4) * 0.5;
      }

      // Annex Warehouse beacon turns calm emerald / cut off
      const sirenMat = annex.sirenLamp.material as THREE.MeshStandardMaterial;
      sirenMat.color.setHex(0x10b981);
      sirenMat.emissive.setHex(0x059669);
      sirenMat.emissiveIntensity = 0.65 + st.airlockDropProgress * 0.6;
      annex.sirenSpinRig.visible = false;

      return {
        glitchIntensity: Math.max(0, 0.18 - st.airlockDropProgress * 0.18),
        magicDustIntensity: 0.22 + st.literalPatchProgress * 0.5,
        stasisIntensity:
          0.35 + st.airlockDropProgress * 0.35 + st.secretRotateProgress * 0.3,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
