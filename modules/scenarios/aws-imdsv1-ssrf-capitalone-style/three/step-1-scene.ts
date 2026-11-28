import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { IMDS_STEP_DURATION_SEC, evaluateImdsStep1State } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrConciergeDesk,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

export function buildImdsStep1Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 16.4, 11.0, 6.2);

  const plaqueTex = createConciergePlaqueTexture(
    'STEP 1 · HOST-HEADER REVERSE PROXY SSRF',
    'HOST: 169.254.169.254 → NGINX PROXY_PASS → ROLE NAME ECHO',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.16),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.3 })
  );
  plaque.position.set(0, 5.18, -4.64);
  root.add(plaque);

  // Left: Street Courier Drop Box (External IP 198.51.100.88)
  const courierGroup = new THREE.Group();
  courierGroup.position.set(-4.35, 0, 0.3);
  addConciergeContactShadow(courierGroup, palette.contactShadowTex, 2.7, 2.1);
  const courierStand = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.55, 1.25), palette.anodizedBronze);
  courierStand.position.y = 0.775;
  courierStand.castShadow = !isSoftwareGl;
  courierGroup.add(courierStand);
  const courierTop = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.12, 1.38), palette.crimsonLacquer);
  courierTop.position.y = 1.61;
  courierGroup.add(courierTop);
  const cPlaqueTex = createConciergePlaqueTexture('198.51.100.88', 'EXTERNAL SSRF CLIENT', textures);
  const cPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.68, 0.44),
    new THREE.MeshStandardMaterial({ map: cPlaqueTex, roughness: 0.36, metalness: 0.34 })
  );
  cPlaque.position.set(0, 0.85, 0.65);
  courierGroup.add(cPlaque);
  root.add(courierGroup);

  // Center: Concierge Proxy Counter (ec2-waf-edge-01)
  const desk = buildPbrConciergeDesk(palette, isSoftwareGl);
  desk.group.position.set(0, 0, 0.25);
  addConciergeContactShadow(desk.group, palette.contactShadowTex, 4.2, 2.4);
  const switchPivot = new THREE.Group();
  switchPivot.position.set(0, 2.48, -0.78);
  const switchHood = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.96, 1.52), palette.smokedGlass);
  switchHood.position.set(0, -0.48, 0.76);
  switchPivot.add(switchHood);
  desk.group.add(switchPivot);
  root.add(desk.group);

  // Right: Link-Local IMDSv1 Intercom Tower (169.254.169.254:80)
  const imdsGroup = new THREE.Group();
  imdsGroup.position.set(4.35, 0, 0.25);
  addConciergeContactShadow(imdsGroup, palette.contactShadowTex, 2.8, 2.1);
  const imdsTower = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.55, 1.3), palette.brushedSteel);
  imdsTower.position.y = 1.275;
  imdsTower.castShadow = !isSoftwareGl;
  imdsGroup.add(imdsTower);
  const imdsCrown = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 1.44), palette.brushedBrass);
  imdsCrown.position.y = 2.62;
  imdsGroup.add(imdsCrown);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.42,
    roughness: 0.2,
    metalness: 0.3,
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), beaconMat);
  beacon.position.y = 2.95;
  imdsGroup.add(beacon);

  // Echoed Role Label Card popping out of IMDSv1 tower
  const roleCard = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.36, 0.08), palette.brushedBrass);
  roleCard.position.set(0, 1.78, 0.72);
  imdsGroup.add(roleCard);
  root.add(imdsGroup);

  // Back wall HTTP telemetry screen
  const screenTex = createConciergeTelemetryTexture(
    'NGINX ACCESS · LINK-LOCAL PIVOT',
    [
      { text: 'GET /latest/meta-data/iam/security-credentials/', color: '#fde68a' },
      { text: 'Host: 169.254.169.254 (FORGED HEADER)', color: '#fda4af' },
      { text: 'UPSTREAM: 169.254.169.254:80 -> 200 OK', color: '#7dd3fc' },
      { text: 'BODY:     ISRM-WAF-Role', color: '#86efac' },
    ],
    'AMBER',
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
  primaryAnchor.position.set(0, 3.1, 0.35);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 3.65, 0.35);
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
      const frame = evaluateImdsStep1State(tNorm, cutawayMode);

      switchPivot.rotation.x = -frame.cutawayOpen * 1.1;
      desk.forgedSlip.position.x = -3.4 + frame.slipForwardProgress * 4.4 + frame.proxyRedirectPulse * 2.4;
      desk.forgedSlip.position.y = 1.54 + Math.sin(frame.slipForwardProgress * Math.PI) * 0.42;
      beaconMat.emissiveIntensity = 0.38 + frame.roleNameEchoGlow * 1.1;
      roleCard.position.y = 1.78 + frame.roleNameEchoGlow * 0.62;
      roleCard.position.z = 0.72 + frame.roleNameEchoGlow * 0.28;

      return {
        glitchIntensity: frame.proxyRedirectPulse * 0.28,
        magicDustIntensity: 0.2 + frame.slipForwardProgress * 0.28,
        stasisIntensity: frame.roleNameEchoGlow * 0.25,
        brakeReleaseBoost: 0.15,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
