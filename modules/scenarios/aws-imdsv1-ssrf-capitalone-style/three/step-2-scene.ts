import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { IMDS_STEP_DURATION_SEC, evaluateImdsStep2State } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrKeycardKiosk,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

export function buildImdsStep2Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 16.4, 11.0, 6.2);

  const plaqueTex = createConciergePlaqueTexture(
    'STEP 2 · UNAUTHENTICATED IMDSv1 STS HARVEST',
    'GET .../ISRM-WAF-ROLE → 6-HOUR STS ACCESSKEYID + TOKEN',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.16),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.3 })
  );
  plaque.position.set(0, 5.18, -4.64);
  root.add(plaque);

  // Left: Role Request Relay Pedestal
  const relayGroup = new THREE.Group();
  relayGroup.position.set(-4.1, 0, 0.25);
  addConciergeContactShadow(relayGroup, palette.contactShadowTex, 2.6, 2.0);
  const relayBase = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.55, 1.25), palette.walnutWood);
  relayBase.position.y = 0.775;
  relayBase.castShadow = !isSoftwareGl;
  relayGroup.add(relayBase);
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, 1.62, 0);
  const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 12), palette.brushedBrass);
  leverArm.position.y = 0.55;
  leverPivot.add(leverArm);
  const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), palette.crimsonLacquer);
  leverKnob.position.y = 1.12;
  leverPivot.add(leverKnob);
  relayGroup.add(leverPivot);
  root.add(relayGroup);

  // Center: Brass Keycard Dispenser Kiosk
  const kiosk = buildPbrKeycardKiosk(palette, isSoftwareGl);
  kiosk.group.position.set(0, 0, 0.25);
  addConciergeContactShadow(kiosk.group, palette.contactShadowTex, 3.6, 2.4);
  root.add(kiosk.group);

  // Right: Silent Exit Chute & Envelope Tray (Zero CloudTrail)
  const chuteGroup = new THREE.Group();
  chuteGroup.position.set(4.2, 0, 0.25);
  addConciergeContactShadow(chuteGroup, palette.contactShadowTex, 2.8, 2.0);
  const chuteBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.85, 1.32), palette.anodizedBronze);
  chuteBody.position.y = 0.925;
  chuteBody.castShadow = !isSoftwareGl;
  chuteGroup.add(chuteBody);
  const trayLip = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.12, 1.48), palette.brushedBrass);
  trayLip.position.y = 1.9;
  chuteGroup.add(trayLip);
  const waxSealMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.75,
  });
  const waxSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.14, 20), waxSealMat);
  waxSeal.position.set(0, 2.06, 0);
  chuteGroup.add(waxSeal);
  root.add(chuteGroup);

  // Back wall STS JSON screen
  const screenTex = createConciergeTelemetryTexture(
    'IMDSV1 HTTP 200 · 1,342 BYTES',
    [
      { text: 'AccessKeyId:     ASIA5LABEXAMPLE9Q2W', color: '#fde68a' },
      { text: 'SecretAccessKey: wJalrXUtnFEMI/K7MDENG...', color: '#fda4af' },
      { text: 'SessionToken:    IQoJb3JpZ2luX2Vj... (6H)', color: '#7dd3fc' },
      { text: 'CloudTrail Log:  NONE (LOCAL LINK-LOCAL)', color: '#fb7185' },
    ],
    'ROSE',
    textures
  );
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.12, 0.16), palette.anodizedBronze);
  monFrame.position.set(0, 3.22, -4.75);
  root.add(monFrame);
  const monFace = new THREE.Mesh(
    new THREE.PlaneGeometry(4.36, 1.9),
    new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.28, metalness: 0.1 })
  );
  monFace.position.set(0, 3.22, -4.65);
  root.add(monFace);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 3.55, 0.35);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.2, 2.95, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.6, 13.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.25),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % IMDS_STEP_DURATION_SEC) + IMDS_STEP_DURATION_SEC) % IMDS_STEP_DURATION_SEC) /
        IMDS_STEP_DURATION_SEC;
      const frame = evaluateImdsStep2State(tNorm, cutawayMode);

      leverPivot.rotation.z = -frame.kioskRequestProgress * 0.72;
      kiosk.cutawayHoodPivot.rotation.x = -frame.cutawayOpen * 1.1;
      kiosk.brassKeycard.position.y = 1.74 + frame.keycardEjectHeight * 1.15;
      kiosk.brassKeycard.position.x = frame.tokenEnvelopeGlow * 4.15;
      kiosk.brassKeycard.rotation.y = frame.tokenEnvelopeGlow * Math.PI * 0.5;
      waxSealMat.emissiveIntensity = 0.35 + frame.tokenEnvelopeGlow * 1.15;
      waxSeal.rotation.y = timeSec * 1.2;

      return {
        glitchIntensity: frame.keycardEjectHeight * 0.26,
        magicDustIntensity: 0.22 + frame.tokenEnvelopeGlow * 0.32,
        stasisIntensity: 0.1,
        brakeReleaseBoost: frame.kioskRequestProgress * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
