import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { IMDS_STEP_DURATION_SEC, evaluateImdsStep4State } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrKeycardKiosk,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

export function buildImdsStep4Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 16.4, 11.0, 6.2);

  const plaqueTex = createConciergePlaqueTexture(
    'STEP 4 · GUARDDUTY ALERT & IMDSv2 TURNSTILE LOCK',
    'HTTPTOKENS=REQUIRED · HOPLIMIT=1 · HTTP 401 UNAUTHORIZED',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.16),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.3 })
  );
  plaque.position.set(0, 5.18, -4.64);
  root.add(plaque);

  // Left: GuardDuty Perimeter Radar Tower
  const radarGroup = new THREE.Group();
  radarGroup.position.set(-4.3, 0, 0.25);
  addConciergeContactShadow(radarGroup, palette.contactShadowTex, 2.7, 2.2);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 2.25, 18), palette.brushedSteel);
  tower.position.y = 1.125;
  tower.castShadow = !isSoftwareGl;
  radarGroup.add(tower);
  const dishPivot = new THREE.Group();
  dishPivot.position.set(0, 2.48, 0);
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.25, 0.32, 18), palette.anodizedBronze);
  dish.rotation.z = -Math.PI / 3;
  dishPivot.add(dish);
  const radarBeaconMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.65,
    roughness: 0.22,
  });
  const radarBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), radarBeaconMat);
  radarBeacon.position.set(0.32, 0.16, 0);
  dishPivot.add(radarBeacon);
  radarGroup.add(dishPivot);
  root.add(radarGroup);

  // Center: Brass Keycard Kiosk with Descending Emerald IMDSv2 Turnstile Barrier
  const kiosk = buildPbrKeycardKiosk(palette, isSoftwareGl);
  kiosk.group.position.set(0, 0, 0.25);
  addConciergeContactShadow(kiosk.group, palette.contactShadowTex, 3.6, 2.4);
  root.add(kiosk.group);

  // Right: Single-Hop Shield Console (HopLimit=1 + SCP)
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(4.3, 0, 0.25);
  addConciergeContactShadow(shieldGroup, palette.contactShadowTex, 2.8, 2.1);
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.55, 1.3), palette.anodizedBronze);
  pedestal.position.y = 0.775;
  pedestal.castShadow = !isSoftwareGl;
  shieldGroup.add(pedestal);
  const shieldMat = new THREE.MeshPhysicalMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.3,
    roughness: 0.14,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const shieldPane = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.72, 22, 1, true), shieldMat);
  shieldPane.position.y = 2.42;
  shieldGroup.add(shieldPane);
  const shieldRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.06, 10, 24), palette.brushedBrass);
  shieldRing.rotation.x = Math.PI / 2;
  shieldRing.position.y = 1.6;
  shieldGroup.add(shieldRing);
  root.add(shieldGroup);

  // Back wall Hardening Telemetry Monitor
  const screenTex = createConciergeTelemetryTexture(
    'EC2 METADATA OPTIONS · IMDSV2',
    [
      { text: 'HttpTokens:              required (PUT)', color: '#86efac' },
      { text: 'HttpPutResponseHopLimit: 1 (NO PROXY)', color: '#7dd3fc' },
      { text: 'Plain GET SSRF Result:   HTTP 401 DENY', color: '#fde68a' },
      { text: 'Org SCP Policy:          ENFORCED', color: '#34d399' },
    ],
    'EMERALD',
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
  primaryAnchor.position.set(-4.3, 3.35, 0.35);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0, 3.95, 0.35);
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
      const frame = evaluateImdsStep4State(tNorm, cutawayMode);

      dishPivot.rotation.y = timeSec * 1.4;
      radarBeaconMat.emissiveIntensity = 0.45 + frame.radarAlertPulse * 1.25;
      kiosk.cutawayHoodPivot.rotation.x = -frame.cutawayOpen * 0.9;
      kiosk.turnstileGate.visible = frame.turnstileBarrierDrop > 0.04;
      kiosk.turnstileGate.position.y = 4.9 - frame.turnstileBarrierDrop * 2.32;
      kiosk.radarLampMat.color.setHex(frame.turnstileBarrierDrop > 0.45 ? 0x10b981 : 0xf43f5e);
      kiosk.radarLampMat.emissive.setHex(frame.turnstileBarrierDrop > 0.45 ? 0x34d399 : 0xe11d48);
      kiosk.radarLampMat.emissiveIntensity = 0.55 + frame.hopLimitShieldGlow * 0.85;
      shieldMat.emissiveIntensity = 0.25 + frame.hopLimitShieldGlow * 0.9;
      shieldRing.rotation.z = timeSec * 0.8;

      return {
        glitchIntensity: frame.radarAlertPulse * 0.22 * (1 - frame.hopLimitShieldGlow),
        magicDustIntensity: 0.18 + frame.hopLimitShieldGlow * 0.3,
        stasisIntensity: frame.turnstileBarrierDrop * 0.5,
        brakeReleaseBoost: 0.14,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
