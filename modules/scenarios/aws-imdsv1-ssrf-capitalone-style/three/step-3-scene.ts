import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { IMDS_STEP_DURATION_SEC, evaluateImdsStep3State } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrRooftopVault,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

export function buildImdsStep3Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 16.4, 11.0, 6.2);

  const plaqueTex = createConciergePlaqueTexture(
    'STEP 3 · OFF-VPC S3 BUCKET SYNC EXFILTRATION',
    '198.51.100.88 → AWS S3 SYNC CORP-CREDIT-APPLICATIONS-PROD',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.16),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.3 })
  );
  plaque.position.set(0, 5.18, -4.64);
  root.add(plaque);

  // Left: Off-Property Sidewalk Card Reader Terminal (External AWS CLI)
  const readerGroup = new THREE.Group();
  readerGroup.position.set(-4.3, 0, 0.3);
  addConciergeContactShadow(readerGroup, palette.contactShadowTex, 2.7, 2.0);
  const readerCol = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.2, 1.1), palette.anodizedBronze);
  readerCol.position.y = 1.1;
  readerCol.castShadow = !isSoftwareGl;
  readerGroup.add(readerCol);
  const readerSlot = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.22, 0.16), palette.brushedBrass);
  readerSlot.position.set(0, 1.75, 0.56);
  readerGroup.add(readerSlot);

  const swipedCard = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.52), palette.brushedBrass);
  swipedCard.position.set(-0.9, 1.75, 0.76);
  readerGroup.add(swipedCard);
  root.add(readerGroup);

  // Center: Armored Rooftop Safe-Deposit Locker Gallery (S3 Bucket)
  const vault = buildPbrRooftopVault(palette, isSoftwareGl);
  vault.group.position.set(0.15, 0, 0.2);
  addConciergeContactShadow(vault.group, palette.contactShadowTex, 3.8, 2.5);
  root.add(vault.group);

  // Right: Overhead Hoist Rig lifting Sealed Archive Crates Off-Property
  const hoistGroup = new THREE.Group();
  hoistGroup.position.set(4.35, 0, 0.25);
  addConciergeContactShadow(hoistGroup, palette.contactShadowTex, 2.8, 2.2);
  const pallet = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 1.65), palette.walnutWood);
  pallet.position.y = 0.11;
  hoistGroup.add(pallet);

  const crates: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const cGroup = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.52, 0.96), palette.crimsonLacquer);
    box.castShadow = !isSoftwareGl;
    cGroup.add(box);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.12, 1.0), palette.brushedBrass);
    cGroup.add(strap);
    cGroup.position.set(0, 0.48 + i * 0.58, 0);
    hoistGroup.add(cGroup);
    crates.push(cGroup);
  }
  root.add(hoistGroup);

  // Back wall CloudTrail S3 Data Event screen
  const screenTex = createConciergeTelemetryTexture(
    'CLOUDTRAIL S3 DATA EVENTS · T1530',
    [
      { text: 'eventName:       ListBuckets / GetObject', color: '#fde68a' },
      { text: 'sourceIPAddress: 198.51.100.88 (EXTERNAL)', color: '#fb7185' },
      { text: 'vpcEndpointId:   null (NO VPCE CONDITION)', color: '#fda4af' },
      { text: 'bucketName:      corp-credit-apps-prod', color: '#7dd3fc' },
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
  primaryAnchor.position.set(-4.3, 2.9, 0.35);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 3.35, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.7, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.1, 0.25),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % IMDS_STEP_DURATION_SEC) + IMDS_STEP_DURATION_SEC) % IMDS_STEP_DURATION_SEC) /
        IMDS_STEP_DURATION_SEC;
      const frame = evaluateImdsStep3State(tNorm, cutawayMode);

      swipedCard.position.x = -0.9 + frame.offPropertySwipeProgress * 0.9;
      swipedCard.position.z = 0.76 - frame.offPropertySwipeProgress * 0.16;

      vault.drawers.forEach((d, idx) => {
        const pull = Math.max(0, Math.min(1, frame.drawerPullOut * 1.35 - idx * 0.16));
        d.position.z = 0.44 + pull * 0.85;
      });

      crates.forEach((c, idx) => {
        const lift = Math.max(0, Math.min(1, frame.exfilCrateLift * 1.25 - idx * 0.14));
        c.position.y = 0.48 + idx * 0.58 + lift * 1.05;
        c.rotation.y = lift * 0.22 * (idx % 2 === 0 ? 1 : -1);
      });

      return {
        glitchIntensity: frame.drawerPullOut * 0.3,
        magicDustIntensity: 0.2 + frame.exfilCrateLift * 0.32,
        stasisIntensity: 0.08,
        brakeReleaseBoost: frame.exfilCrateLift * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
