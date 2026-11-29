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
      18.4,
      11.6,
      'WKS-FIN-09 · X-RAY INSPECTION & ZERO-FLOOR WORKSHOP',
      'POWERSHELL.EXE (PID 5412) · AMSISCANBUFFER 0x7FF9C2142840'
    )
  );

  // LEFT ZONE: Automated X-Ray Inspection Belt + Recessed 6-Pin Circuit Cavity
  const xrayGroup = new THREE.Group();
  xrayGroup.position.set(-3.55, 0, 0.35);
  xrayGroup.add(createContactShadow(3.1, 1.55, textures, 0.44));

  // Heavy conveyor base & rollers
  const beltFrame = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.56, 1.92),
    palette.gunmetalMat
  );
  beltFrame.position.y = 0.28;
  xrayGroup.add(beltFrame);

  const beltSurface = new THREE.Mesh(
    new THREE.BoxGeometry(5.48, 0.16, 1.66),
    palette.conveyorBeltMat
  );
  beltSurface.position.y = 0.64;
  xrayGroup.add(beltSurface);

  for (const rx of [-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4]) {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 1.84, 12),
      palette.brushedChromeMat
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(rx, 0.52, 0);
    xrayGroup.add(roller);
  }

  // Open-front X-Ray Inspection Arch (rear wall + side jambs + liftable roof)
  const chamberBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 2.32, 0.22),
    palette.anodizedSteelMat
  );
  chamberBack.position.set(0, 1.86, -0.86);
  xrayGroup.add(chamberBack);

  for (const sx of [-1.36, 1.36]) {
    const jamb = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.32, 1.88),
      palette.gunmetalMat
    );
    jamb.position.set(sx, 1.86, 0);
    xrayGroup.add(jamb);
  }

  const chamberRoof = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.28, 1.96),
    palette.anodizedSteelMat
  );
  chamberRoof.position.set(0, 3.08, 0);
  xrayGroup.add(chamberRoof);

  // Cyan X-Ray scan curtain inside tunnel
  const scanCurtainMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.12, 1.92),
    scanCurtainMat
  );
  scanCurtain.rotation.y = Math.PI / 2;
  scanCurtain.position.set(-0.65, 1.72, 0);
  xrayGroup.add(scanCurtain);

  // Heavy steel drop-gate with hazard bottom strip (slams down on red canister)
  const dropGate = new THREE.Group();
  dropGate.position.set(1.26, 2.52, 0);
  const gatePlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 1.56, 1.62),
    palette.crimsonThreatMat
  );
  dropGate.add(gatePlate);
  const gateEdge = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.2, 1.64),
    palette.hazardStripeMat
  );
  gateEdge.position.y = -0.72;
  dropGate.add(gateEdge);
  xrayGroup.add(dropGate);

  // Recessed 6-pin fuse block inside the X-Ray side circuit bay
  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.32, 0.16);
  fuseRig.group.scale.setScalar(0.92);
  fuseRig.jumper.visible = true;
  xrayGroup.add(fuseRig.group);

  // Amber cavity glow strip when hatch is unbolted (RWX 0x40)
  const rwxGlowMat = palette.amberRwxMat.clone();
  const rwxStrip = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.1, 0.12),
    rwxGlowMat
  );
  rwxStrip.position.set(0, 2.74, 0.65);
  xrayGroup.add(rwxStrip);

  // Hinged bolted blue glass safety hatch
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.26, 1.88, 0.94);
  const glassHatch = new THREE.Mesh(
    new THREE.BoxGeometry(2.52, 1.56, 0.1),
    palette.blueSafetyGlassMat
  );
  glassHatch.position.x = 1.26;
  hatchPivot.add(glassHatch);

  const hatchFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 0.1, 0.14),
    palette.brushedChromeMat
  );
  hatchFrame.position.set(1.26, 0.78, 0);
  hatchPivot.add(hatchFrame);

  // Hex bolt on right edge of hatch
  const hexBolt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.18, 6),
    palette.brassJumperMat
  );
  hexBolt.rotation.x = Math.PI / 2;
  hexBolt.position.set(2.38, 0, 0.08);
  hatchPivot.add(hexBolt);
  xrayGroup.add(hatchPivot);

  // Forged Brass Master Wrench turning the bolt during Act 2
  const brassWrench = buildBrassMasterWrench(palette);
  brassWrench.scale.setScalar(0.76);
  brassWrench.position.set(1.16, 1.88, 1.18);
  xrayGroup.add(brassWrench);

  // Violet UV Hinge Sensor Beacon (Ring 0 EtwTiLogProtectVM)
  const uvMat = palette.violetUvMat.clone();
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    uvMat
  );
  uvBeacon.position.set(-1.28, 3.36, 0.88);
  xrayGroup.add(uvBeacon);

  const xrayPlaque = createWorkshopPlaque(
    'AMSISCANBUFFER X-RAY',
    '0x7FF9C2142840 · 6-PIN FUSE BOX',
    '#06b6d4',
    textures,
    2.95,
    0.58
  );
  xrayPlaque.position.set(0, 3.82, -0.78);
  xrayGroup.add(xrayPlaque);
  root.add(xrayGroup);

  // Parcels riding the X-Ray inspection belt
  const greenCrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.54, 0.68),
    palette.emeraldSafeMat
  );
  greenCrate.position.set(-6.0, 1.0, 0.35);
  root.add(greenCrate);

  const redCanister = new THREE.Group();
  const canBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.68, 16),
    palette.crimsonThreatMat
  );
  redCanister.add(canBody);
  const canStripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.295, 0.295, 0.16, 16),
    palette.hazardStripeMat
  );
  redCanister.add(canStripe);
  redCanister.position.set(-5.8, 1.06, 0.35);
  root.add(redCanister);

  // CENTER-BACK: Elevated Security Watchtower (Defender / MpOav.dll) + Overhead Copper Alarm Cable
  const watchtower = buildElevatedWatchtower(palette, textures);
  watchtower.group.position.set(0.15, 0, -2.45);
  watchtower.group.scale.setScalar(0.92);
  root.add(watchtower.group);

  // Armored copper alarm wire connecting X-Ray roof to Watchtower deck
  const wireMat = palette.cyanXrayMat.clone();
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.55, 3.22, -0.2),
    new THREE.Vector3(-2.1, 4.18, -1.05),
    new THREE.Vector3(-0.75, 3.65, -2.05),
  ]);
  const watchWire = new THREE.Mesh(
    new THREE.TubeGeometry(wireCurve, 20, 0.065, 10, false),
    wireMat
  );
  root.add(watchWire);

  // FAR-LEFT BACK: Compact Mechanical Paper-Tape Printer (PowerShell EID 4104)
  const printer = buildPaperTapePrinter(palette, textures);
  printer.group.position.set(-6.6, 0, -2.45);
  printer.group.scale.setScalar(0.78);
  printer.group.rotation.y = 0.35;
  root.add(printer.group);

  // Articulated Covert Technician walking across the shared workshop floor
  const technician = buildCovertTechnician(palette);
  technician.position.set(-4.2, 0, 2.4);
  root.add(technician);

  // RIGHT ZONE: Padlocked Warehouse Door + 0.00 KG Floor Scale + Pneumatic Air-Tube + Hovering Drone
  const levGroup = new THREE.Group();
  levGroup.position.set(4.25, 0, 0.25);
  levGroup.add(createContactShadow(2.45, 1.75, textures, 0.42));

  const doorAndScale = buildPadlockedWarehouseDoorAndScale(palette, textures);
  doorAndScale.position.set(0, 0, -0.55);
  doorAndScale.scale.setScalar(0.92);
  levGroup.add(doorAndScale);

  const airTube = buildPneumaticAirTube(palette);
  airTube.position.set(0, 3.55, 0.22);
  airTube.scale.setScalar(0.86);
  levGroup.add(airTube);

  const levRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.32, 0.075, 12, 34),
    palette.violetUvMat
  );
  levRing.rotation.x = Math.PI / 2;
  levRing.position.set(0, 1.42, 0.22);
  levGroup.add(levRing);

  const droneRig = buildReflectiveHoverDrone(palette);
  droneRig.group.position.set(0, 2.2, 0.22);
  droneRig.group.scale.setScalar(0.86);
  levGroup.add(droneRig.group);

  const levPlaque = createWorkshopPlaque(
    'REFLECTIVE RAM RING',
    '0x000001E4A2100000 · MEM_PRIVATE RWX',
    '#a855f7',
    textures,
    3.15,
    0.58
  );
  levPlaque.position.set(0, 3.82, -1.62);
  levGroup.add(levPlaque);
  root.add(levGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.55, 2.05, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.25, 2.25, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 5.2, 13.8),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, 0.0),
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
      dropGate.position.y = 2.56 - s.dropGateClosed * 1.15;

      // Technician walks smoothly from workbench to hatch to levitation ring
      technician.position.x = s.technicianX;
      technician.position.z = s.technicianZ;
      technician.rotation.y = s.technicianFacingY;

      brassWrench.visible = s.wrenchVisible;
      brassWrench.rotation.z = s.wrenchTurnAngle;

      hatchPivot.rotation.y = -s.hatchOpenRad;
      chamberRoof.position.y = 3.08 + s.cutawayAmount * 0.62;
      rwxGlowMat.emissiveIntensity = 0.1 + s.rwxUnlockGlow * 1.05;

      // 6 copper fuses lift out staggered, brass jumper drops in
      fuseRig.fuses.forEach((f, idx) => {
        const localEx = Math.max(0, Math.min(1, s.copperFusesExtracted * 1.35 - idx * 0.06));
        f.visible = localEx < 0.94;
        f.position.y = 0.42 + localEx * 1.1;
      });
      fuseRig.jumper.visible = s.brassJumperInserted > 0.04;
      fuseRig.jumper.position.y = (1 - s.brassJumperInserted) * 1.05;

      // Watchtower alarm wire dims to dead gray once jumper seats
      wireMat.emissiveIntensity = 0.06 + s.watchtowerWireLive * 0.85;
      wireMat.color.setHex(s.watchtowerWireLive > 0.35 ? 0x06b6d4 : 0x475569);
      scanCurtainMat.opacity = 0.08 + s.watchtowerWireLive * 0.24 + s.xrayAlertLevel * 0.3;

      // Watchtower siren pulses crimson in Act 1, reads blind green all-clear in Acts 3-5
      watchtower.sirenLampMat.emissiveIntensity = 0.12 + s.watchtowerSirenPulse * 1.3;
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

      // Paper-tape witness & violet UV hinge beacon
      printer.ribbon.scale.set(1, Math.max(0.12, s.paperTapeLength), 1);
      printer.ribbon.position.y = 2.08 + s.paperTapeLength * 0.65;

      uvMat.emissiveIntensity = 0.18 + s.uvHingeBeacon * 1.05;
      uvBeacon.scale.setScalar(0.85 + s.uvHingeBeacon * 0.42);

      // Mid-air hovering drone parts snap together cleanly above 0.00 kg scale
      droneRig.group.visible = s.airTubeDropProgress > 0.04;
      droneRig.group.position.y =
        3.95 - s.airTubeDropProgress * (3.95 - s.droneHoverY);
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
