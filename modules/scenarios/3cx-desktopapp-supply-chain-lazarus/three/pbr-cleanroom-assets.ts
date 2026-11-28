import * as THREE from 'three';

export interface CleanroomPbrPalette {
  cleanFloorMat: THREE.MeshStandardMaterial;
  wallPanelMat: THREE.MeshStandardMaterial;
  trimMat: THREE.MeshStandardMaterial;
  conveyorSteelMat: THREE.MeshStandardMaterial;
  conveyorBeltMat: THREE.MeshStandardMaterial;
  phoneShellMat: THREE.MeshStandardMaterial;
  walnutDeskMat: THREE.MeshStandardMaterial;
  goldBrassMat: THREE.MeshStandardMaterial;
  crimsonMetalMat: THREE.MeshStandardMaterial;
  emeraldSealMat: THREE.MeshStandardMaterial;
  amberCoreMat: THREE.MeshStandardMaterial;
  cyanBeaconMat: THREE.MeshStandardMaterial;
  violetWatchMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createCleanroomTileMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d8dee9';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const shade = ((x + y) / 64) % 2 === 0 ? '#cfd7e4' : '#dce3ee';
        ctx.fillStyle = shade;
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 3);
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#c8c8c8';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#606060';
    bctx.lineWidth = 3;
    for (let i = 0; i <= 256; i += 32) {
      bctx.beginPath();
      bctx.moveTo(i, 0);
      bctx.lineTo(i, 256);
      bctx.stroke();
      bctx.beginPath();
      bctx.moveTo(0, i);
      bctx.lineTo(256, i);
      bctx.stroke();
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(5, 3);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createBrushedMetalTexture(
  baseHex: string,
  streakHex: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = streakHex;
    for (let i = 0; i < 160; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.025;
      ctx.beginPath();
      const y = (i * 17) % 256;
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + ((i % 3) - 1) * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

function createWalnutTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(42,24,12,0.34)' : 'rgba(130,86,48,0.18)';
      ctx.fillRect(0, y, 256, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

export function createCleanroomPbrPalette(track: THREE.Texture[]): CleanroomPbrPalette {
  const floorMaps = createCleanroomTileMaps(track);
  const steelTex = createBrushedMetalTexture('#64748b', '#cbd5e1', track);
  const brassTex = createBrushedMetalTexture('#c8922d', '#fef08a', track);
  const walnutTex = createWalnutTexture(track);

  return {
    cleanFloorMat: new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.015,
      roughness: 0.42,
      metalness: 0.08,
    }),
    wallPanelMat: new THREE.MeshStandardMaterial({
      color: 0xdbe3ee,
      roughness: 0.56,
      metalness: 0.06,
    }),
    trimMat: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.44,
      metalness: 0.65,
    }),
    conveyorSteelMat: new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.34,
      metalness: 0.78,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.74,
      metalness: 0.12,
    }),
    phoneShellMat: new THREE.MeshStandardMaterial({
      color: 0xe8edf4,
      roughness: 0.32,
      metalness: 0.08,
    }),
    walnutDeskMat: new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughness: 0.52,
      metalness: 0.06,
    }),
    goldBrassMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xeab308,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.22,
    }),
    crimsonMetalMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.32,
      metalness: 0.54,
      emissive: 0xbe123c,
      emissiveIntensity: 0.35,
    }),
    emeraldSealMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.26,
      metalness: 0.62,
      emissive: 0x059669,
      emissiveIntensity: 0.55,
    }),
    amberCoreMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.22,
      metalness: 0.45,
      emissive: 0xd97706,
      emissiveIntensity: 0.75,
    }),
    cyanBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.35,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
    }),
    violetWatchMat: new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      roughness: 0.28,
      metalness: 0.45,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.55,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.16,
      metalness: 0.05,
      transmission: 0.65,
      thickness: 0.35,
      transparent: true,
      opacity: 0.82,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.48,
      metalness: 0.55,
    }),
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.42
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    g.addColorStop(0, `rgba(15, 23, 42, ${opacity})`);
    g.addColorStop(0.65, `rgba(15, 23, 42, ${opacity * 0.42})`);
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  track.push(tex);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.022;
  return mesh;
}

export function createCleanroomPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.72
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 176;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 640, 176);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 624, 160);
    ctx.fillStyle = accentHex;
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText(title, 48, 76, 560);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px ui-monospace, monospace';
    ctx.fillText(subtitle, 48, 128, 560);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  track.push(tex);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.42,
      metalness: 0.14,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.12,
    })
  );
}

export function buildCleanroomEnvironment(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.cleanFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.2, 0.28),
    palette.wallPanelMat
  );
  backWall.position.set(0, 3.1, -depth / 2 + 0.14);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count (6 pilasters) keeping x=0 clean for center plaques/screens
  const pilasterXs = [-7.8, -4.8, -1.8, 1.8, 4.8, 7.8].filter((x) => Math.abs(x) < width / 2 - 0.3);
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 6.2, 0.36),
      palette.conveyorSteelMat
    );
    pil.position.set(px, 3.1, -depth / 2 + 0.26);
    env.add(pil);
  }

  // Cleanroom overhead steel truss beam (rear-mounted, never occluding camera)
  const truss = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.24, 0.32),
    palette.trimMat
  );
  truss.position.set(0, 5.75, -depth / 2 + 0.55);
  env.add(truss);

  // Subtle floor zone runner strip
  const runner = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.4, 0.02, 2.2),
    palette.conveyorBeltMat
  );
  runner.position.set(0, 0.015, 0.2);
  env.add(runner);

  const topPlaque = createCleanroomPlaque(
    '3CX TELECOM CLEANROOM & TRADER DESK',
    'PRE-SIGNING TAMPER · VALID EV SEAL · ICON GALLERY',
    '#10b981',
    track,
    4.6,
    0.72
  );
  topPlaque.position.set(0, 5.15, -depth / 2 + 0.34);
  env.add(topPlaque);

  return env;
}

export interface VoipPhoneRig {
  group: THREE.Group;
  lidPivot: THREE.Group;
  hologramSeal: THREE.Mesh;
  riggedGear: THREE.Group;
  prismTop: THREE.Mesh;
  amberCore: THREE.Mesh;
  cipherRibbon: THREE.Mesh;
  hoverRadio: THREE.Group;
}

export function buildVoipPhoneUnit(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): VoipPhoneRig {
  const group = new THREE.Group();

  // Base matte-white VoIP handset chassis
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.44, 1.5),
    palette.phoneShellMat
  );
  base.position.y = 0.22;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Inner dark PCB bay
  const bay = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.08, 1.2),
    palette.darkChassisMat
  );
  bay.position.y = 0.44;
  group.add(bay);

  // Handset cradle rail on left
  const cradle = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.3, 1.38),
    palette.trimMat
  );
  cradle.position.set(-0.92, 0.48, 0);
  group.add(cradle);

  // Rigged brass audio gear (ffmpeg.dll)
  const riggedGear = new THREE.Group();
  riggedGear.position.set(-0.34, 0.56, 0.05);
  const gearDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.14, 18),
    palette.goldBrassMat
  );
  riggedGear.add(gearDisc);
  for (let i = 0; i < 8; i++) {
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.15, 0.12),
      palette.crimsonMetalMat
    );
    const a = (i / 8) * Math.PI * 2;
    tooth.position.set(Math.cos(a) * 0.33, 0, Math.sin(a) * 0.33);
    tooth.rotation.y = -a;
    riggedGear.add(tooth);
  }
  group.add(riggedGear);

  // Frosted crystal prism (d3dcompiler_47.dll) + internal amber wax capsule (0xFEEDFACE)
  const prismBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.14, 0.68),
    palette.conveyorSteelMat
  );
  prismBase.position.set(0.42, 0.54, 0.05);
  group.add(prismBase);

  const amberCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.28, 16),
    palette.amberCoreMat
  );
  amberCore.position.set(0.42, 0.7, 0.05);
  group.add(amberCore);

  const prismTop = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    palette.frostedGlassMat
  );
  prismTop.position.set(0.42, 0.88, 0.05);
  group.add(prismTop);

  // Golden RC4 cipher ribbon spool
  const cipherRibbon = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.045, 12, 28),
    palette.amberCoreMat
  );
  cipherRibbon.rotation.x = Math.PI / 2;
  cipherRibbon.position.set(0.1, 1.15, 0.05);
  group.add(cipherRibbon);

  // Hovering unbacked holographic micro-radio (RWX shellcode)
  const hoverRadio = new THREE.Group();
  hoverRadio.position.set(0.1, 1.65, 0.05);
  const radioBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.34, 0.32),
    palette.cyanBeaconMat
  );
  hoverRadio.add(radioBody);
  const antenna = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.42, 8),
    palette.goldBrassMat
  );
  antenna.position.set(0.16, 0.34, 0);
  hoverRadio.add(antenna);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.028, 10, 24),
    palette.crimsonMetalMat
  );
  ring.rotation.x = Math.PI / 2;
  hoverRadio.add(ring);
  group.add(hoverRadio);

  // Hinged matte-white cutaway lid + authentic gold-emerald EV hologram seal
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.46, -0.74);
  const lidMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 0.14, 1.48),
    palette.phoneShellMat
  );
  lidMesh.position.set(0, 0.07, 0.74);
  lidPivot.add(lidMesh);

  const hologramSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.05, 16),
    palette.emeraldSealMat
  );
  hologramSeal.position.set(0.38, 0.16, 0.76);
  hologramSeal.visible = false;
  lidPivot.add(hologramSeal);

  const lidScreen = createCleanroomPlaque('3CX v18.12.407', 'EV SIGNED', '#10b981', track, 0.9, 0.34);
  lidScreen.rotation.x = -Math.PI / 2;
  lidScreen.position.set(-0.34, 0.145, 0.74);
  lidPivot.add(lidScreen);

  group.add(lidPivot);
  return {
    group,
    lidPivot,
    hologramSeal,
    riggedGear,
    prismTop,
    amberCore,
    cipherRibbon,
    hoverRadio,
  };
}

export interface HologramPressRig {
  group: THREE.Group;
  ramGroup: THREE.Group;
  statusLamp: THREE.Mesh;
}

export function buildHologramPressMachine(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): HologramPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.2, track, 0.44));

  // Heavy steel press plinth
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.42, 2.0),
    palette.conveyorSteelMat
  );
  base.position.y = 0.21;
  base.castShadow = true;
  group.add(base);

  // Rear-positioned twin columns so front camera view of the stamp is completely unobstructed
  for (const sx of [-1.1, 1.1]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.2, 0.34),
      palette.trimMat
    );
    col.position.set(sx, 1.8, -0.68);
    group.add(col);
  }

  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.42, 1.65),
    palette.conveyorSteelMat
  );
  crown.position.set(0, 3.35, -0.1);
  group.add(crown);

  const plaque = createCleanroomPlaque('EV SIGNING PRESS', '3CX LTD · DIGICERT', '#eab308', track, 2.1, 0.52);
  plaque.position.set(0, 3.35, 0.74);
  group.add(plaque);

  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 2.45, 0.05);
  const piston = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 1.2, 16),
    palette.conveyorSteelMat
  );
  piston.position.y = 0.45;
  ramGroup.add(piston);
  const stampDie = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.48, 0.26, 20),
    palette.goldBrassMat
  );
  ramGroup.add(stampDie);
  group.add(ramGroup);

  const statusLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 14, 14),
    palette.emeraldSealMat
  );
  statusLamp.position.set(1.12, 3.68, 0.4);
  group.add(statusLamp);

  return { group, ramGroup, statusLamp };
}

export interface IconGalleryRig {
  group: THREE.Group;
  tile4Pivot: THREE.Group;
  crimsonStrip: THREE.Mesh;
}

export function buildIconGalleryWall(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): IconGalleryRig {
  const group = new THREE.Group();
  group.add(createContactShadow(2.2, 0.65, track, 0.35));

  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 2.9, 0.22),
    palette.walnutDeskMat
  );
  backing.position.y = 2.05;
  group.add(backing);

  const header = createCleanroomPlaque('PUBLIC ICON GALLERY', 'GITHUB IconStorages/images', '#38bdf8', track, 3.6, 0.52);
  header.position.set(0, 3.82, 0.06);
  group.add(header);

  const tile4Pivot = new THREE.Group();
  const crimsonStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.14, 0.08),
    palette.crimsonMetalMat
  );

  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tx = -1.2 + col * 1.2;
    const ty = 2.65 - row * 1.15;

    const frameGroup = i === 3 ? tile4Pivot : new THREE.Group();
    frameGroup.position.set(tx, ty, 0.16);

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.94, 0.86, 0.1),
      i === 3 ? palette.goldBrassMat : palette.trimMat
    );
    frameGroup.add(frame);

    const art = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.68, 0.12),
      i === 3 ? palette.cyanBeaconMat : palette.phoneShellMat
    );
    frameGroup.add(art);

    if (i === 3) {
      crimsonStrip.position.set(0, -0.42, 0.07);
      frameGroup.add(crimsonStrip);
    }

    group.add(frameGroup);
  }

  return { group, tile4Pivot, crimsonStrip };
}

export function disposeStepScene(root: THREE.Group, textures: THREE.Texture[]): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      obj.geometry?.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else if (mat) {
        mat.dispose();
      }
    }
  });
  textures.forEach((t) => t.dispose());
}
