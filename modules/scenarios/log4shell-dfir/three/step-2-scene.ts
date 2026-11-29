import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep2State,
} from '../choreography';
import {
  buildCopperPrintingPress,
  buildLabeledParcel,
  buildMailroomEnvironment,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep2Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Enclosed Corporate Mailroom Press Room
  root.add(
    buildMailroomEnvironment(palette, {
      hallWidth: 15.6,
      includeStreetSplit: false,
      includeMailCubbies: true,
    })
  );

  // Centerpiece: Oversized Copper Mailroom Printing Press exposing its 3 Interlocking Lookup Gears!
  const press = buildCopperPrintingPress(palette, {
    includeLiteralShield: false,
  });
  press.group.position.set(0, 0.28, 0.2);
  press.group.scale.setScalar(1.22);
  root.add(press.group);

  // Stamped Parcel sitting at the left intake roller feeding its return label into the press
  const parcel = buildLabeledParcel(palette, false);
  parcel.position.set(-2.6, 0.34, 0.45);
  parcel.rotation.y = 0.28;
  root.add(parcel);

  // Crimson Pneumatic Dispatch Canister rising out of the top brass launch manifold during Phase 2!
  const launchCanister = new THREE.Group();
  launchCanister.position.set(0.55, 3.85, 0.2);
  const canBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.72, 14),
    palette.crimsonAlertMat
  );
  launchCanister.add(canBody);
  for (const cy of [-0.36, 0.36]) {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.1, 14),
      palette.brushedBrassMat
    );
    cap.position.y = cy;
    launchCanister.add(cap);
  }
  launchCanister.visible = false;
  root.add(launchCanister);

  // Flanking "Nested Hidden Side-Presses" representing Shaded Fat JARs / WARs audited in Phase 3 (SBOM)!
  const nestedPresses: THREE.Group[] = [];
  for (const nx of [-3.35, 3.35]) {
    const mini = buildCopperPrintingPress(palette, {
      includeLiteralShield: false,
    });
    mini.group.position.set(nx, 0.28, -0.55);
    mini.group.scale.setScalar(0.52);
    root.add(mini.group);
    nestedPresses.push(mini.group);
  }

  // Glowing Emerald SBOM Audit Scanner Ring sweeping across main & nested presses in Phase 3!
  const sbomRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.35, 0.065, 10, 40),
    palette.emeraldAirlockMat.clone()
  );
  sbomRing.rotation.x = Math.PI / 2;
  sbomRing.position.set(0, 1.8, 0.1);
  sbomRing.visible = false;
  root.add(sbomRing);

  // Brass Facility Plaque
  const plaqueTex = createMailroomPlaqueTexture(
    'LOG4J-CORE 2.14.1 PRESS',
    'MESSAGEPATTERNCONVERTER -> JNDILOOKUP',
    '#F43F5E',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.6, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  plaque.position.set(0, 0.72, 2.38);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.95, 2.95, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 2.55, -0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 13.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.4, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep2State(tNorm, cutawayMode);

      // Cutaway glass inspection hatch swings open revealing the 3 toothed brass lookup gears!
      press.cutawayHood.rotation.x = -st.cutawayOpen * 1.18;

      // Phase 1-2: Interlocking brass lookup gears accelerate furiously as parser obeys the label!
      const speed = 2.2 + st.gearSpinBoost * 3.8 + st.jndiDispatchLevel * 3.0;
      press.gears.forEach((g, idx) => {
        g.rotation.z += (idx % 2 === 0 ? 1 : -1) * speed * 0.016;
      });
      press.inkRollers.forEach((r) => {
        r.rotation.x += 0.045;
      });
      press.pressureNeedle.rotation.z =
        -0.4 - st.jndiDispatchLevel * 0.8 + Math.sin(timeSec * 9) * 0.12;

      // Phase 2: Crimson dispatch canister rises out of the brass pneumatic launch manifold!
      launchCanister.visible = st.jndiDispatchLevel > 0.06;
      if (launchCanister.visible) {
        launchCanister.position.y =
          3.65 + st.jndiDispatchLevel * 1.15 + Math.sin(timeSec * 5) * 0.06;
        launchCanister.rotation.y = timeSec * 2.5;
      }

      // Phase 3: SBOM Audit Scanner sweeps up & down flagging legacy shaded side-presses!
      sbomRing.visible = st.sbomScanPulse > 0.05;
      if (sbomRing.visible) {
        sbomRing.position.y = 0.65 + Math.sin(timeSec * 2.6) * 1.2 + 1.2;
        sbomRing.rotation.z = timeSec * 0.8;
        const sm = sbomRing.material as THREE.MeshStandardMaterial;
        sm.emissiveIntensity = 0.75 + st.sbomScanPulse * 1.1;
      }

      return {
        glitchIntensity: st.jndiDispatchLevel * 0.36,
        magicDustIntensity: 0.24 + st.sbomScanPulse * 0.45,
        stasisIntensity: st.sbomScanPulse * 0.35,
        brakeReleaseBoost: st.gearSpinBoost * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
