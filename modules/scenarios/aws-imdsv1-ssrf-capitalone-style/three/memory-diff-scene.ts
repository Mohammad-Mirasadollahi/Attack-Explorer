import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { IMDS_STEP_DURATION_SEC, evaluateImdsMemoryDiffState } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrKeycardKiosk,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

export function buildImdsMemoryDiffScene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 17.2, 11.4, 6.4);

  const plaqueTex = createConciergePlaqueTexture(
    'MEMORY FORENSICS · IMDSv1 PROXY BUFFER VS IMDSv2 GATE',
    'LEFT: PLAINTEXT STS JSON (200 OK) · RIGHT: PUT TOKEN + HOPLIMIT=1 (401)',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 1.18),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.3 })
  );
  plaque.position.set(0, 5.26, -4.84);
  root.add(plaque);

  // LEFT BENCH: Vulnerable IMDSv1 Proxy Buffer Tray (0x7F9A20180000)
  const leftKiosk = buildPbrKeycardKiosk(palette, isSoftwareGl);
  leftKiosk.group.position.set(-3.6, 0, 0.25);
  addConciergeContactShadow(leftKiosk.group, palette.contactShadowTex, 3.6, 2.4);
  leftKiosk.radarLampMat.color.setHex(0xf43f5e);
  leftKiosk.radarLampMat.emissive.setHex(0xe11d48);
  const leftLabelTex = createConciergePlaqueTexture('IMDSv1 · EXPOSED', 'STS JSON IN HEAP', textures);
  const leftLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.46),
    new THREE.MeshStandardMaterial({ map: leftLabelTex, roughness: 0.36, metalness: 0.35 })
  );
  leftLabel.position.set(0, 0.78, 0.78);
  leftKiosk.group.add(leftLabel);
  root.add(leftKiosk.group);

  // RIGHT BENCH: Hardened IMDSv2 Turnstile Gate (HTTP 401)
  const rightKiosk = buildPbrKeycardKiosk(palette, isSoftwareGl);
  rightKiosk.group.position.set(3.6, 0, 0.25);
  addConciergeContactShadow(rightKiosk.group, palette.contactShadowTex, 3.6, 2.4);
  rightKiosk.radarLampMat.color.setHex(0x10b981);
  rightKiosk.radarLampMat.emissive.setHex(0x34d399);
  rightKiosk.turnstileGate.visible = true;
  rightKiosk.turnstileGate.position.y = 2.6;
  const rightLabelTex = createConciergePlaqueTexture('IMDSv2 · SEALED', 'HTTP 401 · HOPLIMIT=1', textures);
  const rightLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.46),
    new THREE.MeshStandardMaterial({ map: rightLabelTex, roughness: 0.36, metalness: 0.35 })
  );
  rightLabel.position.set(0, 0.78, 0.78);
  rightKiosk.group.add(rightLabel);
  root.add(rightKiosk.group);

  // Rear-Cantilevered Overhead Forensic Inspection Gantry (Zero Foreground Pillars, Starts Centered x=0!)
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.16, 0.2), palette.anodizedBronze);
  railBar.position.set(0, 4.45, -1.65);
  root.add(railBar);
  for (const rx of [-4.4, 4.4]) {
    const rearPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.5, 0.22), palette.anodizedBronze);
    rearPost.position.set(rx, 2.25, -1.65);
    root.add(rearPost);
  }
  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.45, -1.65);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 2.1), palette.brushedBrass);
  arm.position.set(0, 0, 0.95);
  scannerCarriage.add(arm);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const scanBeam = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.8, 18, 1, true), beamMat);
  scanBeam.position.set(0, -1.95, 1.85);
  scannerCarriage.add(scanBeam);
  root.add(scannerCarriage);

  // Back wall comparative diff telemetry monitor
  const diffTex = createConciergeTelemetryTexture(
    'PROXY BUFFER MEMORY DIFF',
    [
      { text: 'LEFT  0x7F9A20180000: ASIA5LAB... EXPOSED', color: '#fb7185' },
      { text: 'METRIC: MetadataNoToken > 0 (IMDSv1)', color: '#fde68a' },
      { text: 'RIGHT 0x7F9A20240000: HTTP/1.1 401 DENY', color: '#86efac' },
      { text: 'PROOF:  ZERO STS SECRETS IN HEAP', color: '#7dd3fc' },
    ],
    'SKY',
    textures
  );
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.98, 0.16), palette.anodizedBronze);
  monFrame.position.set(0, 3.15, -4.95);
  root.add(monFrame);
  const monFace = new THREE.Mesh(
    new THREE.PlaneGeometry(4.16, 1.76),
    new THREE.MeshStandardMaterial({ map: diffTex, roughness: 0.28, metalness: 0.1 })
  );
  monFace.position.set(0, 3.15, -4.85);
  root.add(monFace);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.6, 3.9, 0.3);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.6, 3.9, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.1, 14.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.25),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % IMDS_STEP_DURATION_SEC) + IMDS_STEP_DURATION_SEC) % IMDS_STEP_DURATION_SEC) /
        IMDS_STEP_DURATION_SEC;
      const frame = evaluateImdsMemoryDiffState(tNorm, cutawayMode);

      leftKiosk.cutawayHoodPivot.rotation.x = -frame.cutawayOpen * 1.15;
      leftKiosk.brassKeycard.position.y = 1.74 + frame.leftCardLeakGlow * 1.1;
      leftKiosk.radarLampMat.emissiveIntensity = 0.55 + frame.leftCardLeakGlow * 0.9;

      scannerCarriage.position.x = frame.gantrySweepX;
      beamMat.opacity = 0.16 + frame.forensicSweepProgress * 0.16;

      rightKiosk.turnstileGate.position.y = 3.15 - frame.rightTurnstileLockGlow * 0.62;
      rightKiosk.radarLampMat.emissiveIntensity = 0.5 + frame.rightTurnstileLockGlow * 0.95;

      return {
        glitchIntensity: frame.leftCardLeakGlow * 0.24 * (1 - frame.rightTurnstileLockGlow * 0.6),
        magicDustIntensity: 0.18 + frame.forensicSweepProgress * 0.26,
        stasisIntensity: frame.rightTurnstileLockGlow * 0.45,
        brakeReleaseBoost: 0.14,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
