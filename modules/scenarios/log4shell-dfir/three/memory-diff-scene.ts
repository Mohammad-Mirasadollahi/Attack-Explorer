import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellMemoryDiffState,
} from '../choreography';
import {
  buildCopperPrintingPress,
  buildMailroomEnvironment,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Enclosed Corporate Mailroom Forensic Audit Hall
  root.add(
    buildMailroomEnvironment(palette, {
      hallWidth: 16.4,
      includeStreetSplit: false,
      includeMailCubbies: false,
    })
  );

  // Left Press: Vulnerable log4j-core-2.14.1 (Open Cutaway, Spinning Lookup Gears & Crimson Reference Canister)
  const vulnPress = buildCopperPrintingPress(palette, {
    includeLiteralShield: false,
  });
  vulnPress.group.position.set(-3.15, 0.28, 0.2);
  root.add(vulnPress.group);

  // Floating Crimson javaNamingReference Canister orbiting above left vulnerable press
  const refCanister = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.62, 12),
    palette.crimsonAlertMat
  );
  refCanister.rotation.z = Math.PI / 2;
  refCanister.position.set(-3.15, 3.65, 0.25);
  root.add(refCanister);

  // Left Brass Forensic Plaque
  const leftPlaqueTex = createMailroomPlaqueTexture(
    '0x7F9A11200000 · 2.14.1',
    'JNDILOOKUP ENABLED · VULNERABLE',
    '#F43F5E',
    textures
  );
  const leftPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: leftPlaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  leftPlaque.position.set(-3.15, 0.68, 2.38);
  leftPlaque.rotation.x = -0.26;
  root.add(leftPlaque);

  // Right Press: Hardened log4j-core-2.17.1+ (Literal-Ink Emerald Shield Bolted On, Halted Gears)
  const patchedPress = buildCopperPrintingPress(palette, {
    includeLiteralShield: true,
  });
  patchedPress.group.position.set(3.15, 0.28, 0.2);
  patchedPress.literalShield.visible = true;
  patchedPress.literalShield.position.z = 0.92;
  root.add(patchedPress.group);

  // Right Brass Forensic Plaque
  const rightPlaqueTex = createMailroomPlaqueTexture(
    '0x7F9A11640000 · 2.17.1+',
    'LITERAL INK ONLY + EGRESS AIRLOCK',
    '#10B981',
    textures
  );
  const rightPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.58, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: rightPlaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  rightPlaque.position.set(3.15, 0.68, 2.38);
  rightPlaque.rotation.x = -0.26;
  root.add(rightPlaque);

  // Overhead Twin-Rail Steel & Brass SBOM Runtime Audit Gantry
  for (const gx of [-4.85, 4.85]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 5.15, 10),
      palette.castIronMat
    );
    leg.position.set(gx, 2.8, -1.35);
    root.add(leg);
  }
  const railBack = new THREE.Mesh(
    new THREE.BoxGeometry(9.95, 0.16, 0.22),
    palette.steelFrameMat
  );
  railBack.position.set(0, 5.25, -1.35);
  root.add(railBack);
  const railFront = new THREE.Mesh(
    new THREE.BoxGeometry(9.95, 0.1, 0.1),
    palette.brushedBrassMat
  );
  railFront.position.set(0, 5.22, 0.25);
  root.add(railFront);

  // Sliding Sky-Blue SBOM Audit Scan Curtain (strictly centered at x = 0 when sbomBeamSweep === 0!)
  const scanCarriage = new THREE.Group();
  scanCarriage.position.set(0, 0, 0.2);

  const carriageHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.26, 1.9),
    palette.brushedBrassMat
  );
  carriageHead.position.set(0, 5.2, -0.55);
  scanCarriage.add(carriageHead);

  const scanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.35,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 4.8),
    scanMat
  );
  scanCurtain.rotation.y = Math.PI / 2;
  scanCurtain.position.set(0, 2.7, 0);
  scanCarriage.add(scanCurtain);

  const scanSpine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 4.85, 8),
    palette.skyCameraMat
  );
  scanSpine.position.set(0, 2.7, 0);
  scanCarriage.add(scanSpine);

  const floorGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.05, 3.8),
    palette.skyCameraMat
  );
  floorGlow.position.set(0, 0.32, 0);
  scanCarriage.add(floorGlow);
  root.add(scanCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.15, 3.4, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.15, 3.4, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.5, 0.2),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellMemoryDiffState(tNorm, cutawayMode);

      // Left Vulnerable Press: Cutaway open, spinning lookup gears, bobbing crimson reference canister
      vulnPress.cutawayHood.rotation.x = -st.cutawayOpen * 1.18;
      const spin = 2.8 + st.vulnLookupSpin * 3.8;
      vulnPress.gears.forEach((g, idx) => {
        g.rotation.z += (idx % 2 === 0 ? 1 : -1) * spin * 0.016;
      });
      vulnPress.inkRollers.forEach((r) => {
        r.rotation.x += 0.04;
      });
      refCanister.position.y = 3.55 + Math.sin(timeSec * 3.2) * 0.16;
      refCanister.rotation.y = timeSec * 1.8;

      // Center SBOM Audit Beam: strictly centered at x = 0 at t = 0, sweeps cleanly across both presses
      const sweepX =
        st.sbomBeamSweep <= 0.001
          ? 0
          : Math.sin(st.sbomBeamSweep * Math.PI * 2) * 3.6;
      scanCarriage.position.x = sweepX;
      scanMat.opacity = 0.24 + st.sbomBeamSweep * 0.24;

      // Right Hardened Press: Emerald literal shield pulses calmly while rollers print inert plain ink
      patchedPress.inkRollers.forEach((r) => {
        r.rotation.x += 0.02;
      });
      palette.emeraldAirlockMat.emissiveIntensity =
        0.85 + st.patchedShieldPulse * 0.7;

      return {
        glitchIntensity: st.vulnLookupSpin * 0.34,
        magicDustIntensity: 0.24 + st.sbomBeamSweep * 0.48,
        stasisIntensity: 0.35 + st.patchedShieldPulse * 0.55,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
