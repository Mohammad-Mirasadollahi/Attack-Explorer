import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_TIMELINE_DURATION_SEC,
  evaluateKerbChoreography,
} from '../choreography';
import {
  addContactShadow,
  buildBrassTumblerWheel,
  buildBronzeVoucher,
  buildHotelGuestCourier,
  buildHotelRoomArchitecture,
  buildMasterKeycard,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Photorealistic PBR 45s 5-Act Overview Diorama for Scenario #031 (`ad-kerberoasting`).
 * Grand European Hotel Lobby with Mahogany VIP Bellboard, Green-Marble & Brass Concierge Desk
 * with curved glass pneumatic arch & mechanical wax stamp arm, Cutaway Basement Safecracker Bench
 * with 3 machined brass tumbler wheels, and Finance Penthouse Suite Door with descending Emerald AES-256 shield.
 */
export function buildKerbBriefingPbrScene(isSoftwareGl: boolean): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  buildHotelRoomArchitecture(root, palette, 20, 12.5, 6.4);

  // Subtle architectural header plaque mounted high on center rear wall
  const hotelBannerTex = createHotelBrassPlaqueTexture(
    'GRAND SOVEREIGN HOTEL',
    'LOBBY DIRECTORY · CONCIERGE DESK · PENTHOUSE',
    textures
  );
  const hotelBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 1.15),
    new THREE.MeshStandardMaterial({ map: hotelBannerTex, roughness: 0.42, metalness: 0.35 })
  );
  hotelBanner.position.set(0, 5.25, -5.56);
  root.add(hotelBanner);

  // ── STATION 1 (LEFT, x = -6.0): MAHOGANY VIP SUITE BELLBOARD ──
  const bellboardGroup = new THREE.Group();
  bellboardGroup.position.set(-6.0, 0, -0.4);
  addContactShadow(bellboardGroup, palette.contactShadowTex, 3.0, 1.5);

  const boardBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.34, 0.92), palette.mahogany);
  boardBase.position.y = 0.17;
  boardBase.castShadow = !isSoftwareGl;
  bellboardGroup.add(boardBase);

  const boardBody = new THREE.Mesh(new THREE.BoxGeometry(2.25, 3.0, 0.38), palette.mahogany);
  boardBody.position.y = 1.84;
  boardBody.castShadow = !isSoftwareGl;
  bellboardGroup.add(boardBody);

  const boardPediment = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.24, 0.52), palette.brass);
  boardPediment.position.y = 3.44;
  bellboardGroup.add(boardPediment);

  const boardPlaqueTex = createHotelBrassPlaqueTexture('VIP BELLBOARD', 'PUBLIC SPN LIST', textures);
  const boardPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 0.56),
    new THREE.MeshStandardMaterial({ map: boardPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  boardPlaque.position.set(0, 2.95, 0.21);
  bellboardGroup.add(boardPlaque);

  const suiteIndicatorMats: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 4; i++) {
    const slotY = 2.34 - i * 0.44;
    const brassStrip = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.26, 0.05), palette.darkBronze);
    brassStrip.position.set(0, slotY, 0.21);
    bellboardGroup.add(brassStrip);

    const lampMat = new THREE.MeshStandardMaterial({
      color: i === 1 ? 0xf59e0b : 0x64748b,
      emissive: i === 1 ? 0xd97706 : 0x334155,
      emissiveIntensity: 0.18,
      roughness: 0.28,
      metalness: 0.3,
    });
    suiteIndicatorMats.push(lampMat);
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 12), lampMat);
    bulb.rotation.x = Math.PI / 2;
    bulb.position.set(-0.68, slotY, 0.24);
    bellboardGroup.add(bulb);
  }

  const scanBarMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    transparent: true,
    opacity: 0.88,
  });
  const scanBar = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.07, 0.08), scanBarMat);
  scanBar.position.set(0, 2.45, 0.26);
  bellboardGroup.add(scanBar);

  root.add(bellboardGroup);

  // ── STATION 2 (LEFT-CENTER, x = -1.65): GREEN-MARBLE CONCIERGE DESK + PNEUMATIC TUBE + STAMP ──
  const deskGroup = new THREE.Group();
  deskGroup.position.set(-1.65, 0, -0.2);
  addContactShadow(deskGroup, palette.contactShadowTex, 4.0, 2.1);

  const deskBody = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.32, 1.25), palette.mahogany);
  deskBody.position.y = 0.66;
  deskBody.castShadow = !isSoftwareGl;
  deskBody.receiveShadow = true;
  deskGroup.add(deskBody);

  const deskCounter = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.16, 1.48), palette.greenMarble);
  deskCounter.position.y = 1.4;
  deskCounter.castShadow = !isSoftwareGl;
  deskGroup.add(deskCounter);

  const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.08, 1.32), palette.brass);
  deskTrim.position.y = 0.14;
  deskGroup.add(deskTrim);

  const deskPlaqueTex = createHotelBrassPlaqueTexture('CONCIERGE KDC', 'VOUCHER COUNTER', textures);
  const deskPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.95, 0.54),
    new THREE.MeshStandardMaterial({ map: deskPlaqueTex, roughness: 0.36, metalness: 0.42 })
  );
  deskPlaque.position.set(0, 0.72, 0.64);
  deskGroup.add(deskPlaque);

  // Curved transparent glass pneumatic arch from Bellboard side into Concierge Desk
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.7, 2.0, -0.15),
    new THREE.Vector3(-4.0, 3.45, -0.15),
    new THREE.Vector3(-2.65, 3.45, -0.15),
    new THREE.Vector3(-2.25, 1.56, -0.15),
  ]);
  const pneumaticTube = new THREE.Mesh(
    new THREE.TubeGeometry(tubeCurve, 28, 0.14, 14, false),
    palette.clearGlass
  );
  root.add(pneumaticTube);
  for (const tPos of [0.06, 0.35, 0.65, 0.94]) {
    const pt = tubeCurve.getPoint(tPos);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 10, 18), palette.brass);
    collar.position.copy(pt);
    collar.rotation.y = Math.PI / 2;
    root.add(collar);
  }
  const deskReceiverFlange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.16, 18),
    palette.brass
  );
  deskReceiverFlange.position.set(-2.25, 1.56, -0.15);
  root.add(deskReceiverFlange);

  // Pneumatic brass request capsule traveling along tubeCurve
  const capsuleMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    emissive: 0xb45309,
    emissiveIntensity: 0.42,
    roughness: 0.24,
    metalness: 0.82,
  });
  const tubeCapsule = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.24, 6, 12), capsuleMat);
  tubeCapsule.rotation.z = Math.PI / 2;
  root.add(tubeCapsule);

  // Mechanical brass wax-seal press on concierge counter
  const pressFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.18), palette.darkBronze);
  pressFrame.position.set(0.2, 2.22, -0.22);
  deskGroup.add(pressFrame);
  const pressOverhang = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.66), palette.brass);
  pressOverhang.position.set(0.2, 2.94, 0.04);
  deskGroup.add(pressOverhang);

  const stampArm = new THREE.Group();
  stampArm.position.set(0.2, 2.52, 0.26);
  const stampRod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.68, 12), palette.brushedSteel);
  stampArm.add(stampRod);
  const stampHeadMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    emissive: 0xe11d48,
    emissiveIntensity: 0.24,
    roughness: 0.28,
    metalness: 0.72,
  });
  const stampHead = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.18, 18), stampHeadMat);
  stampHead.position.y = -0.36;
  stampArm.add(stampHead);
  deskGroup.add(stampArm);

  // Soft-bronze sealed voucher sliding from counter toward basement safecracker
  const bronzeVoucher = buildBronzeVoucher(palette);
  bronzeVoucher.position.set(0.2, 1.54, 0.26);
  deskGroup.add(bronzeVoucher);

  root.add(deskGroup);

  // ── STATION 3 (RIGHT-CENTER, x = 2.45): CUTAWAY SOUNDPROOF BASEMENT SAFECRACKER BENCH ──
  const benchGroup = new THREE.Group();
  benchGroup.position.set(2.45, 0, -0.1);
  addContactShadow(benchGroup, palette.contactShadowTex, 3.8, 2.2);

  const bunkerBase = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.12, 1.55), palette.basementConcrete);
  bunkerBase.position.y = 0.56;
  bunkerBase.castShadow = !isSoftwareGl;
  bunkerBase.receiveShadow = true;
  benchGroup.add(bunkerBase);

  const steelPlate = new THREE.Mesh(new THREE.BoxGeometry(3.42, 0.12, 1.66), palette.brushedSteel);
  steelPlate.position.y = 1.18;
  benchGroup.add(steelPlate);

  // Side walls & back wall of soundproof cutaway chamber
  const chamberBack = new THREE.Mesh(new THREE.BoxGeometry(3.26, 1.75, 0.16), palette.charcoalIron);
  chamberBack.position.set(0, 2.08, -0.7);
  benchGroup.add(chamberBack);
  for (const sx of [-1.58, 1.58]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.75, 1.48), palette.charcoalIron);
    wall.position.set(sx, 2.08, 0);
    benchGroup.add(wall);
  }

  const benchPlaqueTex = createHotelBrassPlaqueTexture('BASEMENT BENCH', 'OFFLINE SAFECRACKER', textures);
  const benchPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 0.52),
    new THREE.MeshStandardMaterial({ map: benchPlaqueTex, roughness: 0.42, metalness: 0.38 })
  );
  benchPlaque.position.set(0, 0.56, 0.8);
  benchGroup.add(benchPlaque);

  // Three machined brass safe tumbler wheels inside cutaway bench
  const tumblers: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const tWheel = buildBrassTumblerWheel(palette, 0.42);
    tWheel.position.set(-0.92 + i * 0.92, 1.98, 0.04);
    benchGroup.add(tWheel);
    tumblers.push(tWheel);
  }

  // Hinged glass-and-brass cutaway hood
  const cutawayPivot = new THREE.Group();
  cutawayPivot.position.set(0, 2.95, -0.68);
  const hoodFrame = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.09, 1.52), palette.brass);
  hoodFrame.position.set(0, 0, 0.74);
  cutawayPivot.add(hoodFrame);
  const hoodGlass = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.04, 1.32), palette.clearGlass);
  hoodGlass.position.set(0, 0, 0.74);
  cutawayPivot.add(hoodGlass);
  benchGroup.add(cutawayPivot);

  // Forged Golden Master Keycard rising & gliding to Finance Suite Door
  const masterKeycard = buildMasterKeycard(palette);
  masterKeycard.position.set(0, 2.5, 0.35);
  benchGroup.add(masterKeycard);

  root.add(benchGroup);

  // ── STATION 4 (FAR RIGHT, x = 6.3): FINANCE PENTHOUSE SUITE DOOR + EMERALD AES SHIELD ──
  const suiteGroup = new THREE.Group();
  suiteGroup.position.set(6.3, 0, -0.35);
  addContactShadow(suiteGroup, palette.contactShadowTex, 3.0, 1.8);

  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.85, 0.52), palette.mahogany);
  frameLeft.position.set(-1.12, 1.925, 0);
  suiteGroup.add(frameLeft);
  const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.85, 0.52), palette.mahogany);
  frameRight.position.set(1.12, 1.925, 0);
  suiteGroup.add(frameRight);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.42, 0.62), palette.mahogany);
  lintel.position.set(0, 3.92, 0.02);
  suiteGroup.add(lintel);
  const brassArchitrave = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.14, 0.68), palette.brass);
  brassArchitrave.position.set(0, 4.18, 0.04);
  suiteGroup.add(brassArchitrave);

  // Hinged oak-and-brass penthouse door leaf that swings inward when keycard swipes
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.96, 0, 0);
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.65, 0.16), palette.mahogany);
  doorLeaf.position.set(0.95, 1.825, 0);
  doorLeaf.castShadow = !isSoftwareGl;
  doorPivot.add(doorLeaf);
  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(1.52, 2.85, 0.19), palette.darkBronze);
  doorTrim.position.set(0.95, 1.85, 0);
  doorPivot.add(doorTrim);
  const doorHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 10), palette.brass);
  doorHandle.position.set(1.68, 1.68, 0.16);
  doorPivot.add(doorHandle);
  suiteGroup.add(doorPivot);

  const suitePlaqueTex = createHotelBrassPlaqueTexture('FINANCE SUITE', 'PENTHOUSE VAULT', textures);
  const suitePlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.95, 0.48),
    new THREE.MeshStandardMaterial({ map: suitePlaqueTex, roughness: 0.38, metalness: 0.42 })
  );
  suitePlaque.position.set(0, 3.92, 0.35);
  suiteGroup.add(suitePlaque);

  const statusLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.45,
    roughness: 0.25,
  });
  const statusLamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 14), statusLampMat);
  statusLamp.position.set(1.12, 3.15, 0.36);
  suiteGroup.add(statusLamp);

  // Hydraulic Armored Emerald AES-256 gMSA Shield descending cleanly in Act 5
  const emeraldShieldGroup = new THREE.Group();
  emeraldShieldGroup.position.set(0, 5.2, 0.42);
  const shieldFrame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 3.5, 0.14), palette.brushedSteel);
  emeraldShieldGroup.add(shieldFrame);
  const shieldPane = new THREE.Mesh(new THREE.BoxGeometry(1.92, 3.24, 0.18), palette.emeraldShieldGlass);
  emeraldShieldGroup.add(shieldPane);
  const shieldEmblemTex = createHotelTelemetryScreenTexture(
    'ARMORED EMERALD LOCK',
    [
      { text: 'AES-256 (0x12) ONLY', color: '#34d399' },
      { text: '120-CHAR AUTO gMSA', color: '#a7f3d0' },
      { text: 'RC4 SEAL REVOKED', color: '#fde68a' },
    ],
    'EMERALD',
    textures
  );
  const shieldBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(1.66, 0.86),
    new THREE.MeshStandardMaterial({ map: shieldEmblemTex, roughness: 0.35 })
  );
  shieldBadge.position.set(0, 0.1, 0.12);
  emeraldShieldGroup.add(shieldBadge);
  suiteGroup.add(emeraldShieldGroup);

  root.add(suiteGroup);

  // ── ARTICULATED HOTEL GUEST COURIER WALKING ACROSS LOBBY PROMENADE ──
  const guest = buildHotelGuestCourier(palette, isSoftwareGl);
  guest.group.position.set(-7.8, 0, 2.25);
  root.add(guest.group);

  // Anchors positioned clear of 3D plaques & top-left HUD
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.65, 4.15, -0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.45, 3.85, -0.1);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.4, 17.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.3, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.0),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_TIMELINE_DURATION_SEC) + KERB_TIMELINE_DURATION_SEC) %
          KERB_TIMELINE_DURATION_SEC) /
        KERB_TIMELINE_DURATION_SEC;
      const frame = evaluateKerbChoreography(tNorm, cutawayMode);

      // Articulated Guest walks smoothly from entrance -> Bellboard -> Concierge Desk
      const guestX = -7.8 + frame.guestWalkToBoard * 1.9 + frame.guestWalkToDesk * 3.85;
      const guestZ = 2.25 - frame.guestWalkToBoard * 0.65 + frame.guestWalkToDesk * 0.15;
      guest.group.position.set(guestX, 0, guestZ);
      const isWalking =
        (frame.guestWalkToBoard > 0.02 && frame.guestWalkToBoard < 0.98) ||
        (frame.guestWalkToDesk > 0.02 && frame.guestWalkToDesk < 0.98);
      const stride = isWalking ? Math.sin(timeSec * 8.5) * 0.42 : 0;
      guest.leftLeg.rotation.x = stride;
      guest.rightLeg.rotation.x = -stride;
      guest.rightArm.rotation.x = -0.2 - frame.bellboardGlow * 0.35;
      guest.group.rotation.y =
        frame.guestWalkToDesk > 0.15 ? Math.PI * 0.85 : Math.PI * 0.92;

      // Act 1: Bellboard scan bar & suite indicators
      scanBar.position.y = 2.45 - frame.bellboardScanY * 1.48;
      scanBar.visible = frame.bellboardGlow > 0.04 && frame.tubePacketProgress < 0.85;
      suiteIndicatorMats.forEach((mat, idx) => {
        if (idx === 1) {
          mat.emissiveIntensity = 0.2 + frame.bellboardGlow * 0.95;
        } else {
          mat.emissiveIntensity = 0.12 + frame.bellboardGlow * 0.25;
        }
      });

      // Act 2: Pneumatic capsule flight, mechanical stamp press, voucher slide
      const capPt = tubeCurve.getPoint(frame.tubePacketProgress);
      tubeCapsule.position.copy(capPt);
      tubeCapsule.visible = frame.tubePacketProgress > 0.01 && frame.tubePacketProgress < 0.99;

      stampArm.position.y = 2.52 - frame.stampArmStrike * 0.62;
      stampHeadMat.emissiveIntensity = 0.22 + frame.stampArmStrike * 0.85;

      bronzeVoucher.visible = frame.voucherIssued > 0.05;
      bronzeVoucher.position.set(
        0.2 + frame.voucherIssued * 3.65,
        1.54 + Math.sin(frame.voucherIssued * Math.PI) * 0.42,
        0.26
      );

      // Act 3: Cutaway hood opens & three machined brass tumbler wheels spin continuously
      cutawayPivot.rotation.x = -frame.cutawayOpen * 1.32;
      tumblers.forEach((wheel, idx) => {
        wheel.rotation.z = frame.tumblerSpin * Math.PI * (8 + idx * 3.5);
      });

      // Act 4: Master Keycard rises and glides into Finance Suite Door, door swings open
      masterKeycard.visible = frame.keycardPivot > 0.03 && frame.auditLanternBeam < 0.65;
      masterKeycard.position.set(
        frame.keycardPivot * 3.75,
        2.35 + Math.sin(frame.keycardPivot * Math.PI) * 0.88,
        0.35 + frame.keycardPivot * 0.18
      );
      masterKeycard.rotation.y = frame.keycardPivot * Math.PI * 0.5;
      doorPivot.rotation.y = -frame.doorBreachOpen * 1.08;

      // Act 4/5: Status lamp crimson breach -> emerald defense + hydraulic Emerald Shield descent
      if (frame.doorBreachOpen > 0.15 && frame.auditLanternBeam < 0.45) {
        statusLampMat.color.setHex(0xe11d48);
        statusLampMat.emissive.setHex(0xf43f5e);
        statusLampMat.emissiveIntensity = 0.95;
      } else {
        statusLampMat.color.setHex(0x10b981);
        statusLampMat.emissive.setHex(0x10b981);
        statusLampMat.emissiveIntensity = 0.4 + frame.auditLanternBeam * 0.5;
      }

      emeraldShieldGroup.visible = frame.auditLanternBeam > 0.05;
      emeraldShieldGroup.position.y = 5.15 - frame.auditLanternBeam * 3.3;

      return {
        glitchIntensity: Math.max(frame.stampArmStrike * 0.35, frame.doorBreachOpen * 0.45),
        magicDustIntensity: Math.max(frame.bellboardGlow * 0.3, frame.tumblerSpin * 0.45),
        stasisIntensity: frame.auditLanternBeam * 0.4,
        brakeReleaseBoost: frame.keycardPivot * 0.4,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
