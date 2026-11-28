import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_STEP_DURATION_SEC,
  evaluateKerbStep2State,
} from '../choreography';
import {
  addContactShadow,
  buildBronzeVoucher,
  buildHotelRoomArchitecture,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Standalone Photorealistic PBR 24s Step #2 Scene (`kerb-step2-tgs`):
 * Green-Marble & Mahogany Concierge Counter, Curved Glass Pneumatic Request Tube,
 * Weighted Brass Mechanical Wax-Seal Stamp Press (RC4 0x17), and EID 4769 Audit Register.
 */
export function buildKerbStep2Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  buildHotelRoomArchitecture(root, palette, 16, 11, 5.8);

  // ── LEFT STATION: PNEUMATIC DISPATCH PEDESTAL (CLIENT TGS-REQ) ──
  const dispatchGroup = new THREE.Group();
  dispatchGroup.position.set(-4.35, 0, 0.15);
  addContactShadow(dispatchGroup, palette.contactShadowTex, 2.0, 1.5);

  const dispatchBase = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.55, 0.95), palette.mahogany);
  dispatchBase.position.y = 0.775;
  dispatchBase.castShadow = !isSoftwareGl;
  dispatchGroup.add(dispatchBase);

  const dispatchCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.36, 18), palette.brass);
  dispatchCap.position.y = 1.72;
  dispatchGroup.add(dispatchCap);

  const dispatchPlaqueTex = createHotelBrassPlaqueTexture('GUEST DISPATCH', 'TGS-REQ · ETYPE 0x17', textures);
  const dispatchPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 0.42),
    new THREE.MeshStandardMaterial({ map: dispatchPlaqueTex, roughness: 0.38, metalness: 0.42 })
  );
  dispatchPlaque.position.set(0, 0.85, 0.49);
  dispatchGroup.add(dispatchPlaque);
  root.add(dispatchGroup);

  // ── CURVED GLASS PNEUMATIC TUBE ARCH TO CONCIERGE COUNTER ──
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.35, 1.88, 0.15),
    new THREE.Vector3(-3.6, 3.85, 0.15),
    new THREE.Vector3(-1.35, 3.85, 0.15),
    new THREE.Vector3(-0.75, 1.62, 0.15),
  ]);
  const glassTube = new THREE.Mesh(
    new THREE.TubeGeometry(archCurve, 34, 0.16, 16, false),
    palette.clearGlass
  );
  root.add(glassTube);
  for (const t of [0.08, 0.34, 0.66, 0.92]) {
    const pt = archCurve.getPoint(t);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.036, 10, 18), palette.brass);
    ring.position.copy(pt);
    ring.rotation.y = Math.PI / 2;
    root.add(ring);
  }
  const receiverCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.32, 0.18, 18),
    palette.brass
  );
  receiverCollar.position.set(-0.75, 1.62, 0.15);
  root.add(receiverCollar);

  // Pneumatic brass request capsule
  const capsule = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.11, 0.28, 8, 14),
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      emissive: 0xd97706,
      emissiveIntensity: 0.42,
      roughness: 0.24,
      metalness: 0.84,
    })
  );
  capsule.rotation.z = Math.PI / 2;
  root.add(capsule);

  // ── CENTER HERO: GREEN-MARBLE CONCIERGE DESK & MECHANICAL STAMP PRESS ──
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0.1, 0, 0.15);
  addContactShadow(counterGroup, palette.contactShadowTex, 4.6, 2.2);

  const counterBody = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.38, 1.48), palette.mahogany);
  counterBody.position.y = 0.69;
  counterBody.castShadow = !isSoftwareGl;
  counterBody.receiveShadow = true;
  counterGroup.add(counterBody);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(4.06, 0.18, 1.68), palette.greenMarble);
  counterTop.position.y = 1.47;
  counterTop.castShadow = !isSoftwareGl;
  counterGroup.add(counterTop);

  const counterPlaqueTex = createHotelBrassPlaqueTexture('CONCIERGE KDC DESK', 'CORP-DC01 · TCP/88', textures);
  const counterPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 0.6),
    new THREE.MeshStandardMaterial({ map: counterPlaqueTex, roughness: 0.36, metalness: 0.42 })
  );
  counterPlaque.position.set(0, 0.72, 0.76);
  counterGroup.add(counterPlaque);

  // Brass mechanical press gantry
  const columnLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 14), palette.darkBronze);
  columnLeft.position.set(-0.55, 2.45, -0.2);
  counterGroup.add(columnLeft);
  const columnRight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 14), palette.darkBronze);
  columnRight.position.set(0.75, 2.45, -0.2);
  counterGroup.add(columnRight);
  const crossbeam = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.24, 0.42), palette.brass);
  crossbeam.position.set(0.1, 3.28, -0.04);
  counterGroup.add(crossbeam);

  // Articulated crimson wax-stamp press arm
  const stampArm = new THREE.Group();
  stampArm.position.set(0.1, 2.75, 0.12);
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.92, 14), palette.brushedSteel);
  stampArm.add(piston);
  const sealDieMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    emissive: 0xe11d48,
    emissiveIntensity: 0.24,
    roughness: 0.28,
    metalness: 0.74,
  });
  const sealDie = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.22, 20), sealDieMat);
  sealDie.position.y = -0.52;
  stampArm.add(sealDie);
  counterGroup.add(stampArm);

  // Protective glass sneeze-guard / cutaway panel
  const guardPivot = new THREE.Group();
  guardPivot.position.set(0.1, 3.28, 0.42);
  const guardGlass = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.45, 0.05), palette.clearGlass);
  guardGlass.position.set(0, -0.78, 0);
  guardPivot.add(guardGlass);
  counterGroup.add(guardPivot);

  // Soft-bronze wax sealed voucher sliding out along brass rail
  const voucher = buildBronzeVoucher(palette);
  voucher.scale.setScalar(1.22);
  voucher.position.set(0.1, 1.62, 0.24);
  counterGroup.add(voucher);

  root.add(counterGroup);

  // ── RIGHT STATION: CONCIERGE AUDIT REGISTER (SECURITY EID 4769) ──
  const ledgerGroup = new THREE.Group();
  ledgerGroup.position.set(4.15, 0, 0.2);
  addContactShadow(ledgerGroup, palette.contactShadowTex, 2.3, 1.6);

  const ledgerPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.32, 0.96), palette.mahogany);
  ledgerPedestal.position.y = 0.66;
  ledgerPedestal.castShadow = !isSoftwareGl;
  ledgerGroup.add(ledgerPedestal);

  const consoleFrame = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.45, 0.22), palette.charcoalIron);
  consoleFrame.position.set(0, 2.18, 0);
  consoleFrame.rotation.y = -0.26;
  ledgerGroup.add(consoleFrame);

  const ledgerTex = createHotelTelemetryScreenTexture(
    'SECURITY EID 4769 · ALERT',
    [
      { text: 'SERVICE: svc_sql_prod (NO $)', color: '#fde68a' },
      { text: 'TICKET ENCRYPTION: 0x17 RC4', color: '#fb7185' },
      { text: 'TICKET OPTIONS: 0x40810000', color: '#38bdf8' },
    ],
    'ROSE',
    textures
  );
  const ledgerScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.06, 1.24),
    new THREE.MeshStandardMaterial({ map: ledgerTex, roughness: 0.34 })
  );
  ledgerScreen.position.set(-0.04, 2.18, 0.12);
  ledgerScreen.rotation.y = -0.26;
  ledgerGroup.add(ledgerScreen);

  const alertLampMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xe11d48,
    emissiveIntensity: 0.2,
    roughness: 0.26,
  });
  const alertLamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), alertLampMat);
  alertLamp.position.set(0, 3.12, 0);
  ledgerGroup.add(alertLamp);

  root.add(ledgerGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.3, 4.2, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.15, 3.55, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.4, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.4, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.1, 2.2, 0.15),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_STEP_DURATION_SEC) + KERB_STEP_DURATION_SEC) %
          KERB_STEP_DURATION_SEC) /
        KERB_STEP_DURATION_SEC;
      const frame = evaluateKerbStep2State(tNorm, cutawayMode);

      const pt = archCurve.getPoint(frame.capsuleTravel);
      capsule.position.copy(pt);
      capsule.visible = frame.capsuleTravel > 0.01 && frame.capsuleTravel < 0.99;

      guardPivot.rotation.x = -frame.cutawayOpen * 1.15;

      // Press strikes down onto wax voucher and recoils
      stampArm.position.y = 2.75 - frame.stampStrike * 0.56;
      sealDieMat.emissiveIntensity = 0.2 + frame.stampStrike * 0.9;

      voucher.visible = frame.stampStrike > 0.25 || frame.voucherSlide > 0.05;
      voucher.position.set(0.1 + frame.voucherSlide * 1.55, 1.62, 0.24 + frame.voucherSlide * 0.25);

      alertLampMat.emissiveIntensity =
        0.18 + frame.eid4769Flash * (0.78 + Math.sin(timeSec * 7.5) * 0.2);

      return {
        glitchIntensity: frame.stampStrike * 0.45,
        magicDustIntensity: frame.capsuleTravel * 0.35,
        stasisIntensity: frame.eid4769Flash * 0.35,
        brakeReleaseBoost: frame.voucherSlide * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
