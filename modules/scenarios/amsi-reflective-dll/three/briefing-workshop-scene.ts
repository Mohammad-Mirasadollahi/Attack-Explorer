import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_TIMELINE_DURATION_SEC,
  evaluateAmsiChoreography,
} from '../choreography';
import {
  buildBrassMasterWrench,
  buildCovertTechnician,
  buildElevatedWatchtower,
  buildPadlockedWarehouseDoorAndScale,
  buildPaperTapePrinter,
  buildPneumaticAirTube,
  buildReflectiveHoverDrone,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures, isSoftwareGl);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      24.4,
      13.6,
      'WKS-FIN-09 · X-RAY INSPECTION & ZERO-FLOOR WORKSHOP',
      'POWERSHELL.EXE (PID 5412) · AMSISCANBUFFER 0x7FF9C2142840 · MEM_PRIVATE RWX',
      '#06b6d4'
    )
  );

  // LEFT ZONE: Automated X-Ray Inspection Belt + Recessed 6-Pin Circuit Bay
  const xrayGroup = new THREE.Group();
  xrayGroup.position.set(-3.75, 0, 0.35);
  xrayGroup.add(createContactShadow(3.2, 1.65, textures, 0.48));

  // Heavy conveyor steel bed + stainless steel drive rollers
  const beltFrame = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.58, 1.98),
    palette.gunmetalMat
  );
  beltFrame.position.y = 0.29;
  xrayGroup.add(beltFrame);

  const beltSurface = new THREE.Mesh(
    new THREE.BoxGeometry(5.68, 0.16, 1.72),
    palette.conveyorBeltMat
  );
  beltSurface.position.y = 0.66;
  xrayGroup.add(beltSurface);

  for (const rx of [-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4]) {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 1.9, 12),
      palette.brushedChromeMat
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(rx, 0.54, 0);
    xrayGroup.add(roller);
  }

  // Open-front X-Ray Tunnel Arch (rear wall + side jambs + liftable cutaway roof)
  const chamberBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 2.38, 0.24),
    palette.anodizedSteelMat
  );
  chamberBack.position.set(0, 1.9, -0.88);
  xrayGroup.add(chamberBack);

  for (const sx of [-1.42, 1.42]) {
    const jamb = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 2.38, 1.94),
      palette.gunmetalMat
    );
    jamb.position.set(sx, 1.9, 0);
    xrayGroup.add(jamb);
  }

  const chamberRoof = new THREE.Mesh(
    new THREE.BoxGeometry(3.08, 0.28, 2.02),
    palette.anodizedSteelMat
  );
  chamberRoof.position.set(0, 3.16, 0);
  xrayGroup.add(chamberRoof);

  // Volumetric cyan X-Ray scan curtain inside tunnel
  const scanCurtainMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(1.72, 1.96),
    scanCurtainMat
  );
  scanCurtain.rotation.y = Math.PI / 2;
  scanCurtain.position.set(-0.72, 1.78, 0);
  xrayGroup.add(scanCurtain);

  // Heavy hydraulic steel drop-gate with hazard strike edge (slams down on red canister)
  const dropGate = new THREE.Group();
  dropGate.position.set(1.28, 2.58, 0);
  const gatePlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.6, 1.66),
    palette.crimsonThreatMat
  );
  dropGate.add(gatePlate);
  const gateEdge = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.22, 1.68),
    palette.hazardStripeMat
  );
  gateEdge.position.y = -0.74;
  dropGate.add(gateEdge);
  xrayGroup.add(dropGate);

  // Recessed 6-pin fuse block with silkscreened 4C 8B DC 49 89 5B + engraved brass jumper
  const fuseRig = buildSixPinFuseBlock(palette, false, textures);
  fuseRig.group.position.set(0, 1.34, 0.16);
  fuseRig.group.scale.setScalar(0.94);
  fuseRig.jumper.visible = true;
  xrayGroup.add(fuseRig.group);

  // Amber cavity glow strip when hatch is unbolted (RWX 0x40)
  const rwxGlowMat = palette.amberRwxMat.clone();
  const rwxStrip = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.11, 0.14),
    rwxGlowMat
  );
  rwxStrip.position.set(0, 2.8, 0.68);
  xrayGroup.add(rwxStrip);

  // Hinged bolted blue safety glass hatch
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.3, 1.92, 0.96);
  const glassHatch = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 1.62, 0.1),
    palette.blueSafetyGlassMat
  );
  glassHatch.position.x = 1.3;
  hatchPivot.add(glassHatch);

  for (const fy of [-0.8, 0.8]) {
    const hatchFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.66, 0.1, 0.14),
      palette.brushedChromeMat
    );
    hatchFrame.position.set(1.3, fy, 0);
    hatchPivot.add(hatchFrame);
  }

  // Brass hex bolt on right edge of hatch
  const hexBolt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.2, 6),
    palette.brassJumperMat
  );
  hexBolt.rotation.x = Math.PI / 2;
  hexBolt.position.set(2.44, 0, 0.08);
  hatchPivot.add(hexBolt);
  xrayGroup.add(hatchPivot);

  // Forged Brass Master Wrench turning the bolt during Act 2
  const brassWrench = buildBrassMasterWrench(palette);
  brassWrench.scale.setScalar(0.76);
  brassWrench.position.set(1.18, 1.92, 1.22);
  xrayGroup.add(brassWrench);

  // Violet UV Hinge Sensor Beacon (Ring 0 EtwTiLogProtectVM)
  const uvMat = palette.violetUvMat.clone();
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 16),
    uvMat
  );
  uvBeacon.position.set(-1.32, 3.44, 0.9);
  xrayGroup.add(uvBeacon);

  const xrayPlaque = createWorkshopPlaque(
    'AMSISCANBUFFER X-RAY',
    '0x7FF9C2142840 · 6-PIN FUSE BOX',
    '#06b6d4',
    textures,
    3.05,
    0.6
  );
  xrayPlaque.position.set(0, 3.88, -0.78);
  xrayGroup.add(xrayPlaque);
  root.add(xrayGroup);

  // Parcels riding the X-Ray inspection belt
  const greenCrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.56, 0.7),
    palette.emeraldSafeMat
  );
  greenCrate.position.set(-6.2, 1.04, 0.35);
  root.add(greenCrate);

  const redCanister = new THREE.Group();
  const canBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.72, 18),
    palette.crimsonThreatMat
  );
  redCanister.add(canBody);
  const canStripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.315, 0.315, 0.18, 18),
    palette.hazardStripeMat
  );
  redCanister.add(canStripe);
  const canCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.12, 16),
    palette.brushedChromeMat
  );
  canCap.position.y = 0.4;
  redCanister.add(canCap);
  redCanister.position.set(-6.0, 1.1, 0.35);
  root.add(redCanister);

  // CENTER-BACK: Elevated Security Watchtower (Defender / MpOav.dll) + Overhead Copper Alarm Cable
  const watchtower = buildElevatedWatchtower(palette, textures);
  watchtower.group.position.set(0.2, 0, -2.55);
  watchtower.group.scale.setScalar(0.92);
  root.add(watchtower.group);

  // Armored copper alarm conduit connecting X-Ray roof to Watchtower deck
  const wireMat = palette.cyanXrayMat.clone();
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.75, 3.28, -0.22),
    new THREE.Vector3(-2.15, 4.28, -1.1),
    new THREE.Vector3(-0.72, 3.68, -2.15),
  ]);
  const watchWire = new THREE.Mesh(
    new THREE.TubeGeometry(wireCurve, 22, 0.075, 10, false),
    wireMat
  );
  root.add(watchWire);

  // FAR-LEFT BACK: Mechanical Paper-Tape Printer (PowerShell Operational EID 4104)
  const printer = buildPaperTapePrinter(palette, textures);
  printer.group.position.set(-7.15, 0, -2.25);
  printer.group.scale.setScalar(0.8);
  printer.group.rotation.y = 0.36;
  root.add(printer.group);

  // Articulated Covert Technician walking across the shared workshop floor
  const technician = buildCovertTechnician(palette);
  technician.position.set(-4.2, 0, 2.4);
  root.add(technician);

  // RIGHT ZONE: Padlocked Warehouse Door + 0.00 KG Floor Scale + Pneumatic Air-Tube + Hovering Drone
  const levGroup = new THREE.Group();
  levGroup.position.set(4.55, 0, 0.25);
  levGroup.add(createContactShadow(2.55, 1.85, textures, 0.46));

  const doorAndScale = buildPadlockedWarehouseDoorAndScale(palette, textures);
  doorAndScale.position.set(0, 0, -0.55);
  doorAndScale.scale.setScalar(0.92);
  levGroup.add(doorAndScale);

  const airTube = buildPneumaticAirTube(palette);
  airTube.position.set(0, 3.65, 0.24);
  airTube.scale.setScalar(0.88);
  levGroup.add(airTube);

  const levRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.078, 12, 36),
    palette.violetUvMat
  );
  levRing.rotation.x = Math.PI / 2;
  levRing.position.set(0, 1.46, 0.24);
  levGroup.add(levRing);

  const droneRig = buildReflectiveHoverDrone(palette);
  droneRig.group.position.set(0, 2.25, 0.24);
  droneRig.group.scale.setScalar(0.88);
  levGroup.add(droneRig.group);

  const levPlaque = createWorkshopPlaque(
    'REFLECTIVE RAM RING',
    '0x000001E4A2100000 · MEM_PRIVATE RWX',
    '#a855f7',
    textures,
    3.2,
    0.6
  );
  levPlaque.position.set(0, 3.88, -1.62);
  levGroup.add(levPlaque);
  root.add(levGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.75, 2.65, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.55, 2.85, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 5.4, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.25, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.1, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_TIMELINE_DURATION_SEC) + AMSI_TIMELINE_DURATION_SEC) %
          AMSI_TIMELINE_DURATION_SEC) /
        AMSI_TIMELINE_DURATION_SEC;
      const s = evaluateAmsiChoreography(t, cutawayMode);

      greenCrate.visible = s.greenCrateVisible;
      greenCrate.position.x = s.greenCrateX;
      redCanister.visible = s.redCanisterVisible;
      redCanister.position.x = s.redCanisterX;
      dropGate.position.y = 2.62 - s.dropGateClosed * 1.18;

      technician.position.x = s.technicianX;
      technician.position.z = s.technicianZ;
      technician.rotation.y = s.technicianFacingY;

      brassWrench.visible = s.wrenchVisible;
      brassWrench.rotation.z = s.wrenchTurnAngle;

      hatchPivot.rotation.y = -s.hatchOpenRad;
      chamberRoof.position.y = 3.16 + s.cutawayAmount * 0.62;
      rwxGlowMat.emissiveIntensity = 0.1 + s.rwxUnlockGlow * 1.1;

      fuseRig.fuses.forEach((f, idx) => {
        const localEx = Math.max(0, Math.min(1, s.copperFusesExtracted * 1.35 - idx * 0.06));
        f.visible = localEx < 0.94;
        f.position.y = 0.44 + localEx * 1.12;
      });
      fuseRig.jumper.visible = s.brassJumperInserted > 0.04;
      fuseRig.jumper.position.y = (1 - s.brassJumperInserted) * 1.08;

      wireMat.emissiveIntensity = 0.06 + s.watchtowerWireLive * 0.88;
      wireMat.color.setHex(s.watchtowerWireLive > 0.35 ? 0x06b6d4 : 0x475569);
      scanCurtainMat.opacity = 0.08 + s.watchtowerWireLive * 0.24 + s.xrayAlertLevel * 0.32;

      watchtower.sirenLampMat.emissiveIntensity = 0.12 + s.watchtowerSirenPulse * 1.35;
      if (s.xrayAlertLevel > 0.2) {
        watchtower.screenMat.color.setHex(0xe11d48);
        watchtower.screenMat.emissive.setHex(0xe11d48);
        watchtower.statusLampMat.color.setHex(0xe11d48);
        watchtower.statusLampMat.emissive.setHex(0xe11d48);
      } else {
        watchtower.screenMat.color.setHex(0x10b981);
        watchtower.screenMat.emissive.setHex(0x10b981);
        watchtower.statusLampMat.color.setHex(0x10b981);
        watchtower.statusLampMat.emissive.setHex(0x10b981);
      }

      printer.ribbon.scale.set(1, Math.max(0.14, s.paperTapeLength), 1);
      printer.ribbon.position.y = 2.12 + s.paperTapeLength * 0.68;

      uvMat.emissiveIntensity = 0.18 + s.uvHingeBeacon * 1.1;
      uvBeacon.scale.setScalar(0.85 + s.uvHingeBeacon * 0.42);

      droneRig.group.visible = s.airTubeDropProgress > 0.04;
      droneRig.group.position.y =
        4.0 - s.airTubeDropProgress * (4.0 - s.droneHoverY);
      droneRig.group.rotation.y = s.droneSpinRad;
      droneRig.gearRing.rotation.z = -s.droneSpinRad * 1.4;
      const spread = (1 - s.droneAssemblyProgress) * 0.58;
      droneRig.parts.forEach((arm, idx) => {
        const a = (idx * Math.PI) / 2 + Math.PI / 4;
        arm.position.set(Math.cos(a) * spread, spread * 0.35, Math.sin(a) * spread);
      });

      return {
        glitchIntensity: s.xrayAlertLevel * 0.38 + s.skipPulseActive * 0.32,
        magicDustIntensity: 0.22 + s.droneAssemblyProgress * 0.38,
        stasisIntensity: s.uvHingeBeacon * 0.45,
        brakeReleaseBoost: s.brassJumperInserted * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
