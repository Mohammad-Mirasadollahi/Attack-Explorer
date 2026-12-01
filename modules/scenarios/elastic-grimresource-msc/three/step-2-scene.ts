import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep2State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildCrackedHelpPrismTower,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimStep2Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      23.6,
      13.6,
      'STEP #2 · APDS.DLL HELP-GLASS PRISM & LOCAL ZONE SCRIPT CHUTE',
      'res://apds.dll/redirect.html#target=javascript:... -> mshtml + jscript.dll',
      '#f43f5e'
    )
  );

  // LEFT: Management Switchboard Emitter Desk (MSHTML frame)
  const desk = buildManagementSwitchboardDesk(
    palette,
    textures,
    'MSHTML FRAME',
    'res://apds.dll/redirect.html'
  );
  desk.group.position.set(-4.05, 0, 0.4);
  desk.group.rotation.y = 0.24;
  root.add(desk.group);

  // CENTER: Cracked Help-Glass Prism Tower (apds.dll XSS)
  const prism = buildCrackedHelpPrismTower(palette, textures);
  prism.group.position.set(0.05, 0, 0.35);
  prism.group.scale.setScalar(1.16);
  root.add(prism.group);

  // Incoming Amber Index Beam (Desk -> Prism)
  const inBeamMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.82,
  });
  const inBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 3.85, 12),
    inBeamMat
  );
  inBeam.rotation.z = Math.PI / 2 - 0.12;
  inBeam.position.set(-1.95, 2.38, 0.38);
  root.add(inBeam);

  // Deflected Crimson XSS Beam (Prism -> Script Relay Receiver)
  const outBeamMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.85,
  });
  const outBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 3.75, 12),
    outBeamMat
  );
  outBeam.rotation.z = Math.PI / 2 + 0.18;
  outBeam.position.set(2.05, 2.15, 0.38);
  root.add(outBeam);

  // RIGHT: Brass Script Relay Receiver (jscript.dll + vbscript.dll)
  const receiver = new THREE.Group();
  receiver.position.set(4.0, 0, 0.45);
  receiver.add(createContactShadow(1.35, 1.05, textures, 0.44));

  const recBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 1.55, 1.38),
    palette.slateChassisMat
  );
  recBase.position.y = 0.78;
  receiver.add(recBase);

  const scriptRibbonMat = palette.crimsonCoreMat.clone();
  const scriptReel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.54, 0.36, 22),
    scriptRibbonMat
  );
  scriptReel.rotation.x = Math.PI / 2;
  scriptReel.position.set(0, 2.15, 0);
  receiver.add(scriptReel);

  const recPlaque = createSwitchboardPlaque(
    'BRASS SCRIPT CHUTE',
    'jscript.dll + vbscript.dll',
    '#f43f5e',
    textures,
    2.02,
    0.46
  );
  recPlaque.position.set(0, 0.78, 0.74);
  receiver.add(recPlaque);
  root.add(receiver);

  // Rear Telemetry Monitor
  const screen = createSwitchboardTelemetryScreen(
    'SYSMON EID 7 · APDS + JSCRIPT LOAD',
    [
      'PROCESS: mmc.exe (PID 6148)',
      'LOADED:  apds.dll + mshtml.dll',
      'LOADED:  jscript.dll + vbscript.dll',
      'ZONE:    Local Computer (NO wscript.exe)',
    ],
    '#f43f5e',
    textures,
    4.15,
    1.82
  );
  screen.position.set(1.65, 4.42, -6.42);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.05, 2.85, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.0, 2.35, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.85, 15.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.05, 2.35, 0.35),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimStep2State(tNorm, mode);

      desk.cutawayDoor.rotation.y = -st.cutawayOpen * 1.32;
      inBeam.visible = st.beamFireProgress > 0.05;
      inBeam.scale.y = 0.25 + st.beamFireProgress * 0.75;
      inBeamMat.opacity = 0.35 + st.beamFireProgress * 0.55;

      prism.prismMesh.rotation.y = timeSec * (0.7 + st.prismDeflectProgress * 2.8);
      prism.ringMat.emissiveIntensity = 0.35 + st.prismDeflectProgress * 1.05;
      prism.chuteGlowMat.emissiveIntensity = 0.4 + st.chuteRibbonProgress * 1.05;

      outBeam.visible = st.prismDeflectProgress > 0.08;
      outBeam.scale.y = 0.25 + st.prismDeflectProgress * 0.75;
      outBeamMat.opacity = 0.3 + st.prismDeflectProgress * 0.65;

      scriptReel.rotation.y = timeSec * (1.2 + st.chuteRibbonProgress * 4.2);
      scriptRibbonMat.emissiveIntensity = 0.35 + st.chuteRibbonProgress * 0.95;

      return {
        glitchIntensity: st.prismDeflectProgress * 0.36,
        magicDustIntensity: 0.2 + st.chuteRibbonProgress * 0.32,
        stasisIntensity: st.beamFireProgress * 0.24,
        brakeReleaseBoost: st.chuteRibbonProgress * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
