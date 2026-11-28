import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { evaluateLockbitStep1State } from '../choreography';
import {
  addArchiveContactShadow,
  buildArchiveVaultArchitecture,
  buildBrassDispatchCapsule,
  createArchivePbrPalette,
  createArchivePlaqueTexture,
  createArchiveTelemetryScreenTexture,
} from './pbr-archive-assets';

/**
 * Standalone Photorealistic PBR 24s Step #1 Scene (`lockbit-step1-psexec`):
 * Close-up Remote Service Dispatch Conduit, Armored Brass Capsule (`lb3_black.exe`),
 * Heavy Master Power Breaker (`PSEXESVC` LocalSystem), and System Event ID 7045 Audit Console.
 */
export function buildLockbitStep1Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createArchivePbrPalette(textures);

  buildArchiveVaultArchitecture(root, palette, 16, 11, 5.8);

  // Left: Glass & Brass Overhead SMB ADMIN$ Pneumatic Conduit
  const conduitY = 2.65;
  const conduitTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 6.2, 22),
    palette.clearGlass
  );
  conduitTube.rotation.z = Math.PI / 2;
  conduitTube.position.set(-2.55, conduitY, 0.2);
  root.add(conduitTube);

  for (const cx of [-5.2, -3.5, -1.8, -0.35]) {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.045, 10, 20), palette.agedBrass);
    flange.rotation.y = Math.PI / 2;
    flange.position.set(cx, conduitY, 0.2);
    root.add(flange);
  }

  const capsule = buildBrassDispatchCapsule(palette);
  capsule.scale.setScalar(1.25);
  capsule.position.set(-4.8, conduitY, 0.2);
  root.add(capsule);

  // Center Hero: Heavy Industrial Archive Service Switchboard & Master Breaker
  const panelGroup = new THREE.Group();
  panelGroup.position.set(0.35, 0, 0.1);
  addArchiveContactShadow(panelGroup, palette.contactShadowTex, 3.8, 2.0);

  const housing = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.45, 1.35), palette.darkIron);
  housing.position.y = 1.725;
  housing.castShadow = !isSoftwareGl;
  panelGroup.add(housing);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.18, 1.48), palette.agedBrass);
  crown.position.y = 3.52;
  panelGroup.add(crown);

  // Armored Latch Collar receiving the brass capsule
  const latchRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.28,
    roughness: 0.28,
    metalness: 0.72,
  });
  const latchCollar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 12, 22), latchRingMat);
  latchCollar.rotation.y = Math.PI / 2;
  latchCollar.position.set(-1.46, conduitY, 0.1);
  panelGroup.add(latchCollar);

  // Recessed Breaker Bay with transparent cutaway guard
  const breakerBay = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.35, 0.28), palette.brushedSteel);
  breakerBay.position.set(0, 1.55, 0.62);
  panelGroup.add(breakerBay);

  const breakerPivot = new THREE.Group();
  breakerPivot.position.set(0, 1.55, 0.78);
  const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.78, 12), palette.brushedSteel);
  armL.position.set(-0.26, 0.36, 0);
  breakerPivot.add(armL);
  const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.78, 12), palette.brushedSteel);
  armR.position.set(0.26, 0.36, 0);
  breakerPivot.add(armR);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.74, 14), palette.crimsonMetal);
  grip.rotation.z = Math.PI / 2;
  grip.position.set(0, 0.74, 0);
  breakerPivot.add(grip);
  panelGroup.add(breakerPivot);

  const guardPivot = new THREE.Group();
  guardPivot.position.set(0, 2.25, 0.88);
  const guardGlass = new THREE.Mesh(new THREE.BoxGeometry(1.54, 1.4, 0.05), palette.clearGlass);
  guardGlass.position.set(0, -0.7, 0);
  guardPivot.add(guardGlass);
  panelGroup.add(guardPivot);

  const lampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.4,
    roughness: 0.24,
  });
  const topLamp = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), lampMat);
  topLamp.position.set(0, 3.84, 0.1);
  panelGroup.add(topLamp);

  const plaqueTex = createArchivePlaqueTexture('SERVICE BREAKER', 'PSEXESVC · LOCALSYSTEM', textures);
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.25, 0.54),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  plaque.position.set(0, 0.56, 0.7);
  panelGroup.add(plaque);
  root.add(panelGroup);

  // Right Station: System EID 7045 Service Audit Console
  const auditGroup = new THREE.Group();
  auditGroup.position.set(4.1, 0, 0.25);
  addArchiveContactShadow(auditGroup, palette.contactShadowTex, 2.4, 1.5);

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.35, 0.95), palette.walnutWood);
  pedestal.position.y = 0.675;
  auditGroup.add(pedestal);

  const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.48, 0.2), palette.darkIron);
  screenFrame.position.set(0, 2.2, 0);
  screenFrame.rotation.y = -0.25;
  auditGroup.add(screenFrame);

  const eidTex = createArchiveTelemetryScreenTexture(
    'SYSTEM EID 7045 · ALERT',
    [
      { text: 'SERVICE: PSEXESVC (SYSTEM)', color: '#fde68a' },
      { text: 'IMAGE: ADMIN$\\lb3_black.exe', color: '#fb7185' },
      { text: 'SRC: 10.10.15.8 (TCP/445)', color: '#7dd3fc' },
    ],
    'AMBER',
    textures
  );
  const eidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.24, 1.28),
    new THREE.MeshStandardMaterial({ map: eidTex, roughness: 0.32 })
  );
  eidScreen.position.set(-0.03, 2.2, 0.12);
  eidScreen.rotation.y = -0.25;
  auditGroup.add(eidScreen);
  root.add(auditGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.4, 3.6, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.35, 4.3, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(-0.2, 3.9, 10.8),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.1, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.2),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const st = evaluateLockbitStep1State(timeSec, cutawayMode);
      capsule.position.x = -4.8 + st.capsuleTravel * 3.7;
      guardPivot.rotation.x = -st.cutawayOpen * 1.25;
      breakerPivot.rotation.x = st.breakerDown * 2.15;

      latchRingMat.color.setHex(st.latchEngaged > 0.5 ? 0xf59e0b : 0x38bdf8);
      latchRingMat.emissive.setHex(st.latchEngaged > 0.5 ? 0xd97706 : 0x0284c7);
      latchRingMat.emissiveIntensity = 0.35 + st.latchEngaged * 0.65;

      if (st.alarmAmber) {
        lampMat.color.setHex(0xf59e0b);
        lampMat.emissive.setHex(0xd97706);
        lampMat.emissiveIntensity = 0.85 + 0.2 * Math.sin(timeSec * 8);
      } else {
        lampMat.color.setHex(0x10b981);
        lampMat.emissive.setHex(0x059669);
        lampMat.emissiveIntensity = 0.38;
      }

      auditGroup.position.y = -0.06 + st.auditTickerExtend * 0.06;

      return {
        glitchIntensity: st.alarmAmber ? 0.22 : 0,
        magicDustIntensity: st.capsuleTravel * 0.28,
        stasisIntensity: 0,
        brakeReleaseBoost: st.breakerDown * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
