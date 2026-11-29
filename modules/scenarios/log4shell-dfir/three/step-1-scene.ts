import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep1State,
} from '../choreography';
import {
  buildLabeledParcel,
  buildMailroomEnvironment,
  buildSortingConveyorWithArchCamera,
  createMailroomPbrPalette,
  createMailroomPlaqueTexture,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures, isSoftwareGl);

  // Enclosed Corporate Mailroom Intake Hall with Factory Windows & Pigeonhole Cubbies
  root.add(
    buildMailroomEnvironment(palette, {
      hallWidth: 15.6,
      includeStreetSplit: false,
      includeMailCubbies: true,
    })
  );

  // Hero Centerpiece: Long Industrial Sorting Belt Conveyor + Blue Front-Desk Arch Camera
  const conveyor = buildSortingConveyorWithArchCamera(palette, 7.6);
  conveyor.group.position.set(0, 0.28, 0.25);
  conveyor.group.scale.setScalar(1.08);
  root.add(conveyor.group);

  // Primary Kraft Delivery Parcel carrying standard `${jndi:ldap://...}` header label
  const primaryParcel = buildLabeledParcel(palette, false);
  primaryParcel.position.set(-3.2, 1.38, 0.25);
  primaryParcel.scale.setScalar(1.08);
  root.add(primaryParcel);

  // Second Trailing Parcel carrying disguised nested-lookup obfuscation (`${${lower:j}ndi:...}`)
  const obfuscatedParcel = buildLabeledParcel(palette, true);
  obfuscatedParcel.position.set(-5.2, 1.38, 0.25);
  obfuscatedParcel.scale.setScalar(1.02);
  root.add(obfuscatedParcel);

  // Holographic Snapshot Capture Frame popping above the arch camera when Phase 2 logs the header!
  const snapFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.96, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: palette.parcelLabelTexture,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      roughness: 0.35,
    })
  );
  snapFrame.position.set(0, 3.65, 0.25);
  snapFrame.visible = false;
  root.add(snapFrame);

  // Brass Facility Plaque in front of conveyor
  const plaqueTex = createMailroomPlaqueTexture(
    'EDGE-GW-02 · INGRESS CAMERA',
    'NGINX ACCESS LOGS + SURICATA 2034649',
    '#38BDF8',
    textures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.6, 0.07),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.34,
    })
  );
  plaque.position.set(0, 0.72, 2.35);
  plaque.rotation.x = -0.26;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.2, 2.35, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.1, 3.25, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.3, 12.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.25),
    update: (timeSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((timeSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep1State(tNorm, cutawayMode);

      // Animate conveyor rubber belt & brass rollers
      palette.beltTexture.offset.x = -timeSec * 0.72;
      conveyor.rollers.forEach((r) => {
        r.rotation.z = -timeSec * 3.1;
      });

      // Phase 1-3: Both parcels roll smoothly along the sorting conveyor under the front-desk arch camera
      primaryParcel.position.x = THREE.MathUtils.lerp(
        -3.35,
        3.25,
        st.parcelRollProgress
      );
      const obfProg = Math.max(0, Math.min(1, st.parcelRollProgress * 1.15 - 0.22));
      obfuscatedParcel.position.x = THREE.MathUtils.lerp(-4.0, 2.15, obfProg);
      obfuscatedParcel.visible = st.parcelRollProgress > 0.16;

      // Phase 2: Overhead Front-Desk Blue Arch Camera flashes & displays logged return-address snapshot!
      const lensMat = conveyor.cameraLens.material as THREE.MeshStandardMaterial;
      const flash =
        st.cameraFlashIntensity * (1.2 + Math.abs(Math.sin(timeSec * 6.0)) * 1.0);
      lensMat.emissiveIntensity = 0.7 + flash;

      const scanMat = conveyor.scanCurtain.material as THREE.MeshBasicMaterial;
      scanMat.opacity = 0.14 + st.cameraFlashIntensity * 0.28;
      if (st.obfuscationBypassGlow > 0.25) {
        scanMat.color.setHex(0xf59e0b);
      } else {
        scanMat.color.setHex(0x38bdf8);
      }

      snapFrame.visible = st.cameraFlashIntensity > 0.12;
      if (snapFrame.visible) {
        snapFrame.position.y = 3.55 + Math.sin(timeSec * 2.5) * 0.08;
        const sm = snapFrame.material as THREE.MeshStandardMaterial;
        sm.map =
          st.obfuscationBypassGlow > 0.4
            ? palette.obfLabelTexture
            : palette.parcelLabelTexture;
        sm.needsUpdate = true;
      }

      return {
        glitchIntensity: st.obfuscationBypassGlow * 0.32,
        magicDustIntensity: 0.2 + st.cameraFlashIntensity * 0.45,
        stasisIntensity: st.cameraFlashIntensity * 0.3,
        brakeReleaseBoost: st.parcelRollProgress * 0.2,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
