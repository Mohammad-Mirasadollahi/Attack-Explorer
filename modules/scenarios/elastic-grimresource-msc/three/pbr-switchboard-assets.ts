import * as THREE from 'three';

export interface SwitchboardPbrPalette {
  hallFloorMat: THREE.MeshStandardMaterial;
  hallWallMat: THREE.MeshStandardMaterial;
  mahoganyWoodMat: THREE.MeshStandardMaterial;
  polishedBrassMat: THREE.MeshStandardMaterial;
  agedBronzeMat: THREE.MeshStandardMaterial;
  brushedSteelMat: THREE.MeshStandardMaterial;
  slateChassisMat: THREE.MeshStandardMaterial;
  indigoEnamelMat: THREE.MeshStandardMaterial;
  amberGlowMat: THREE.MeshStandardMaterial;
  crimsonCoreMat: THREE.MeshStandardMaterial;
  emeraldLensMat: THREE.MeshStandardMaterial;
  skySignalMat: THREE.MeshStandardMaterial;
  violetScanMat: THREE.MeshStandardMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  prismGlassMat: THREE.MeshPhysicalMaterial;
  cabinetGlassMat: THREE.MeshPhysicalMaterial;
  parchmentCardMat: THREE.MeshStandardMaterial;
}

function createSwitchboardFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181e30';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#1d253b' : '#232c45';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        // Subtle brass corner inlay dots
        ctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
        ctx.fillRect(x + 6, y + 6, 4, 4);
      }
    }
    ctx.strokeStyle = 'rgba(10, 14, 26, 0.78)';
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
  map.repeat.set(8, 5);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#d2d2d2';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#555555';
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
  bumpMap.repeat.set(8, 5);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createSwitchboardWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Deep executive slate-indigo upper wall
    ctx.fillStyle = '#181f35';
    ctx.fillRect(0, 0, 512, 342);
    for (let x = 0; x < 512; x += 128) {
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.22)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 14, 26, 100, 290);
    }
    // Polished brass chair rail
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 342, 512, 10);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 352, 512, 4);
    // Warm dark mahogany lower wainscot
    ctx.fillStyle = '#2d1a14';
    ctx.fillRect(0, 356, 512, 156);
    ctx.strokeStyle = '#5c3424';
    ctx.lineWidth = 4;
    for (let x = 16; x < 512; x += 128) {
      ctx.strokeRect(x, 374, 96, 118);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 1);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#d4d4d4';
    bctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#585858';
    bctx.fillRect(0, 170, 256, 8);
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createMahoganyGrainMap(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#4a2518';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 120; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(92, 46, 28, 0.35)' : 'rgba(30, 14, 9, 0.32)';
      ctx.lineWidth = 1 + (i % 3);
      const y = (i * 11) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + 4, 170, y - 4, 256, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

function createBrushedMetalMap(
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
    for (let i = 0; i < 150; i++) {
      ctx.globalAlpha = 0.08 + (i % 4) * 0.025;
      ctx.lineWidth = 1 + (i % 2);
      const y = (i * 17) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

export function createSwitchboardPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): SwitchboardPbrPalette {
  const floor = createSwitchboardFloorMaps(track);
  const wall = createSwitchboardWallMaps(track);
  const wood = createMahoganyGrainMap(track);
  const brass = createBrushedMetalMap('#d97706', '#fef3c7', track);
  const steel = createBrushedMetalMap('#cbd5e1', '#ffffff', track);

  return {
    hallFloorMat: new THREE.MeshStandardMaterial({
      map: floor.map,
      bumpMap: floor.bumpMap,
      bumpScale: 0.035,
      roughness: 0.46,
      metalness: 0.22,
    }),
    hallWallMat: new THREE.MeshStandardMaterial({
      map: wall.map,
      bumpMap: wall.bumpMap,
      bumpScale: 0.04,
      roughness: 0.68,
      metalness: 0.16,
    }),
    mahoganyWoodMat: new THREE.MeshStandardMaterial({
      map: wood,
      color: 0x6b3624,
      roughness: 0.42,
      metalness: 0.14,
    }),
    polishedBrassMat: new THREE.MeshStandardMaterial({
      map: brass,
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.22,
      roughness: 0.24,
      metalness: 0.88,
    }),
    agedBronzeMat: new THREE.MeshStandardMaterial({
      color: 0x7c4a1d,
      roughness: 0.46,
      metalness: 0.76,
    }),
    brushedSteelMat: new THREE.MeshStandardMaterial({
      map: steel,
      color: 0xdbe4f0,
      roughness: 0.26,
      metalness: 0.84,
    }),
    slateChassisMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.52,
      metalness: 0.54,
    }),
    indigoEnamelMat: new THREE.MeshStandardMaterial({
      color: 0x312e81,
      roughness: 0.38,
      metalness: 0.36,
    }),
    amberGlowMat: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
      roughness: 0.28,
      metalness: 0.35,
    }),
    crimsonCoreMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      roughness: 0.26,
      metalness: 0.32,
    }),
    emeraldLensMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.76,
      roughness: 0.26,
      metalness: 0.28,
    }),
    skySignalMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.74,
      roughness: 0.28,
      metalness: 0.3,
    }),
    violetScanMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.8,
      roughness: 0.26,
      metalness: 0.32,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 1.05,
      roughness: 0.2,
      metalness: 0.1,
    }),
    prismGlassMat: isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.42,
          roughness: 0.14,
          metalness: 0.12,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.48,
          roughness: 0.08,
          metalness: 0.05,
          transmission: 0.52,
          thickness: 0.28,
        }),
    cabinetGlassMat: isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: 0xc7d2fe,
          transparent: true,
          opacity: 0.26,
          roughness: 0.18,
          metalness: 0.08,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xe0e7ff,
          transparent: true,
          opacity: 0.28,
          roughness: 0.12,
          metalness: 0.05,
          transmission: 0.38,
          thickness: 0.14,
        }),
    parchmentCardMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xb45309,
      emissiveIntensity: 0.24,
      roughness: 0.62,
      metalness: 0.05,
    }),
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.44
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, `rgba(2, 6, 23, ${opacity})`);
    grad.addColorStop(0.65, `rgba(2, 6, 23, ${opacity * 0.45})`);
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  track.push(tex);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.014;
  return mesh;
}

export function createSwitchboardPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.62
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c1224';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 756, 180);
    ctx.fillStyle = accentHex;
    ctx.fillRect(18, 18, 12, 156);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 36px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 48, 68, 692);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(subtitle, 48, 130, 692);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: tex })
  );
}

export function createSwitchboardTelemetryScreen(
  header: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 3.55,
  height = 1.78
): THREE.Group {
  const g = new THREE.Group();
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.18, height + 0.18, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.45,
      metalness: 0.65,
    })
  );
  g.add(bezel);

  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 400;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070c1b';
    ctx.fillRect(0, 0, 768, 400);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 768, 64);
    ctx.fillStyle = '#040814';
    ctx.font = '800 30px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(header, 22, 34, 720);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 760, 392);

    ctx.font = '600 25px ui-monospace, SFMono-Regular, Menlo, monospace';
    lines.slice(0, 5).forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#f8fafc' : '#cbd5e1';
      ctx.fillText(line, 24, 114 + idx * 62, 720);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.068;
  g.add(screen);
  return g;
}

export function buildSwitchboardHallEnvironment(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[],
  roomWidth: number,
  roomDepth: number,
  bannerTitle: string,
  bannerSubtitle: string,
  accentHex: string
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomDepth),
    palette.hallFloorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, 9.6),
    palette.hallWallMat
  );
  backWall.position.set(0, 4.8, -roomDepth / 2);
  env.add(backWall);

  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomDepth, 9.6),
    palette.hallWallMat
  );
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-roomWidth / 2, 4.8, 0);
  env.add(leftWall);

  const rightWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomDepth, 9.6),
    palette.hallWallMat
  );
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(roomWidth / 2, 4.8, 0);
  env.add(rightWall);

  // Side architectural pilasters kept far clear of rear center banner
  for (const x of [-roomWidth * 0.44, roomWidth * 0.44]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 9.4, 0.48),
      palette.mahoganyWoodMat
    );
    col.position.set(x, 4.7, -roomDepth / 2 + 0.24);
    env.add(col);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.22, 0.56),
      palette.polishedBrassMat
    );
    trim.position.set(x, 6.85, -roomDepth / 2 + 0.24);
    env.add(trim);
  }

  // Warm brass overhead ceiling light rails
  for (const x of [-roomWidth * 0.34, 0, roomWidth * 0.34]) {
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.16, 0.42),
      palette.agedBronzeMat
    );
    housing.position.set(x, 7.6, -1.1);
    env.add(housing);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.06, 0.24),
      palette.warmLampMat
    );
    strip.position.set(x, 7.51, -1.1);
    env.add(strip);
  }

  // Brass cornice pipe across upper back wall
  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, roomWidth - 1.4, 16),
    palette.polishedBrassMat
  );
  cornice.rotation.z = Math.PI / 2;
  cornice.position.set(0, 6.72, -roomDepth / 2 + 0.42);
  env.add(cornice);

  // Rear wall banner shifted RIGHT (x = 1.65) and elevated (y = 6.12) above telemetry screen
  const bannerFrame = new THREE.Mesh(
    new THREE.BoxGeometry(6.55, 1.0, 0.14),
    palette.agedBronzeMat
  );
  bannerFrame.position.set(1.65, 6.12, -roomDepth / 2 + 0.16);
  env.add(bannerFrame);

  const bannerPlaque = createSwitchboardPlaque(
    bannerTitle,
    bannerSubtitle,
    accentHex,
    track,
    6.35,
    0.84
  );
  bannerPlaque.position.set(1.65, 6.12, -roomDepth / 2 + 0.24);
  env.add(bannerPlaque);

  // 3-point warm executive hall lighting
  const hemi = new THREE.HemisphereLight(0xe0e7ff, 0x1e1b2e, 0.9);
  env.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.48);
  keyLight.position.set(5.8, 9.5, 8.6);
  env.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.66);
  fillLight.position.set(-7.4, 5.2, 4.6);
  env.add(fillLight);

  const rimLight = new THREE.PointLight(0xf59e0b, 1.15, 18);
  rimLight.position.set(0.4, 5.2, -3.5);
  env.add(rimLight);

  return env;
}

export interface SwitchboardDeskRig {
  group: THREE.Group;
  cutawayDoor: THREE.Group;
  indicatorMat: THREE.MeshStandardMaterial;
}

export function buildManagementSwitchboardDesk(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[],
  plaqueTitle = 'MANAGEMENT SWITCHBOARD',
  plaqueSubtitle = 'SIGNED MMC.EXE · PID 6148'
): SwitchboardDeskRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.75, 1.15, track, 0.46));

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.16, 1.56),
    palette.agedBronzeMat
  );
  plinth.position.y = 0.08;
  group.add(plinth);

  // Desk left/right pedestals with open central cutaway bay
  for (const sx of [-1.06, 1.06]) {
    const ped = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.12, 1.38),
      palette.mahoganyWoodMat
    );
    ped.position.set(sx, 0.72, 0);
    group.add(ped);
  }

  const backBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 1.12, 0.16),
    palette.slateChassisMat
  );
  backBoard.position.set(0, 0.72, -0.58);
  group.add(backBoard);

  // Internal golden/crimson brass relay jacks inside cutaway bay
  for (let i = 0; i < 4; i++) {
    const jack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.24, 14),
      i < 2 ? palette.polishedBrassMat : palette.skySignalMat
    );
    jack.rotation.x = Math.PI / 2;
    jack.position.set(-0.45 + i * 0.3, 0.84, -0.44);
    group.add(jack);
  }

  // Hinged front cutaway glass door
  const cutawayDoor = new THREE.Group();
  cutawayDoor.position.set(-0.74, 0.72, 0.66);
  const doorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 1.02, 0.05),
    palette.cabinetGlassMat
  );
  doorGlass.position.set(0.74, 0, 0);
  cutawayDoor.add(doorGlass);
  const doorRim = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.08, 0.08),
    palette.polishedBrassMat
  );
  doorRim.position.set(0.74, 0.5, 0);
  cutawayDoor.add(doorRim);
  group.add(cutawayDoor);

  // Mahogany desk top + upright brass patchboard header
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.92, 0.14, 1.56),
    palette.mahoganyWoodMat
  );
  deskTop.position.y = 1.35;
  group.add(deskTop);

  const upperBoard = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 1.06, 0.36),
    palette.indigoEnamelMat
  );
  upperBoard.position.set(0, 1.94, -0.52);
  group.add(upperBoard);

  const crestBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 0.1, 0.42),
    palette.polishedBrassMat
  );
  crestBar.position.set(0, 2.5, -0.52);
  group.add(crestBar);

  const indicatorMat = palette.emeraldLensMat.clone();
  for (let i = 0; i < 5; i++) {
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      indicatorMat
    );
    bulb.position.set(-0.92 + i * 0.46, 2.15, -0.32);
    group.add(bulb);
  }

  const plaque = createSwitchboardPlaque(
    plaqueTitle,
    plaqueSubtitle,
    '#f59e0b',
    track,
    2.22,
    0.46
  );
  plaque.position.set(0, 1.72, -0.32);
  group.add(plaque);

  return { group, cutawayDoor, indicatorMat };
}

export interface GildedLedgerRig {
  group: THREE.Group;
  coverPivot: THREE.Group;
  cardMat: THREE.MeshStandardMaterial;
}

export function buildGildedLedgerFolder(
  palette: SwitchboardPbrPalette
): GildedLedgerRig {
  const group = new THREE.Group();

  const backCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.08, 0.84),
    palette.polishedBrassMat
  );
  group.add(backCover);

  const cardMat = palette.amberGlowMat.clone();
  const indexCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.04, 0.66),
    cardMat
  );
  indexCard.position.set(0.02, 0.07, 0);
  group.add(indexCard);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(-0.56, 0.06, 0);
  const frontCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.06, 0.84),
    palette.indigoEnamelMat
  );
  frontCover.position.set(0.56, 0.05, 0);
  coverPivot.add(frontCover);

  const seal = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.03, 10, 20),
    palette.polishedBrassMat
  );
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0.56, 0.09, 0);
  coverPivot.add(seal);

  group.add(coverPivot);
  return { group, coverPivot, cardMat };
}

export interface HelpPrismRig {
  group: THREE.Group;
  prismMesh: THREE.Mesh;
  ringMat: THREE.MeshStandardMaterial;
  chuteGlowMat: THREE.MeshStandardMaterial;
}

export function buildCrackedHelpPrismTower(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): HelpPrismRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.15, 1.15, track, 0.44));

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.98, 0.28, 24),
    palette.slateChassisMat
  );
  base.position.y = 0.14;
  group.add(base);

  const brassPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.56, 1.12, 20),
    palette.agedBronzeMat
  );
  brassPedestal.position.y = 0.84;
  group.add(brassPedestal);

  // Brass script chute angling out of pedestal base
  const chute = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.22, 1.05),
    palette.polishedBrassMat
  );
  chute.position.set(0.54, 1.04, 0.24);
  chute.rotation.z = -0.35;
  group.add(chute);

  const chuteGlowMat = palette.crimsonCoreMat.clone();
  const chuteRibbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.06, 0.92),
    chuteGlowMat
  );
  chuteRibbon.position.set(0.56, 1.15, 0.24);
  chuteRibbon.rotation.z = -0.35;
  group.add(chuteRibbon);

  // Faceted Glass Prism (3-sided cylinder) mounted in brass gimbal ring
  const ringMat = palette.amberGlowMat.clone();
  const gimbal = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.06, 12, 28),
    ringMat
  );
  gimbal.position.y = 2.28;
  group.add(gimbal);

  const prismMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.18, 3),
    palette.prismGlassMat
  );
  prismMesh.position.y = 2.28;
  group.add(prismMesh);

  const plaque = createSwitchboardPlaque(
    'HELP-GLASS PRISM',
    'apds.dll · redirect.html XSS',
    '#f43f5e',
    track,
    1.95,
    0.46
  );
  plaque.position.set(0, 0.62, 0.62);
  group.add(plaque);

  return { group, prismMesh, ringMat, chuteGlowMat };
}

export interface FoldingPressRig {
  group: THREE.Group;
  rollerTop: THREE.Mesh;
  rollerBottom: THREE.Mesh;
  airborneCore: THREE.Group;
  coreMat: THREE.MeshStandardMaterial;
}

export function buildClockworkFoldingPress(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): FoldingPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.35, 1.1, track, 0.45));

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.96, 1.35),
    palette.slateChassisMat
  );
  base.position.y = 0.48;
  group.add(base);

  // Twin brass side frames
  for (const sx of [-0.88, 0.88]) {
    const stanchion = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.56, 0.92),
      palette.polishedBrassMat
    );
    stanchion.position.set(sx, 1.72, 0);
    group.add(stanchion);
  }

  // Twin spinning clockwork rollers
  const rollerGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.62, 16);
  const rollerTop = new THREE.Mesh(rollerGeo, palette.brushedSteelMat);
  rollerTop.rotation.z = Math.PI / 2;
  rollerTop.position.set(0, 1.98, 0);
  group.add(rollerTop);

  const rollerBottom = new THREE.Mesh(rollerGeo, palette.agedBronzeMat);
  rollerBottom.rotation.z = Math.PI / 2;
  rollerBottom.position.set(0, 1.44, 0);
  group.add(rollerBottom);

  // Airborne assembling crimson engine core (Zero-Disk CLR PASTELOADER)
  const airborneCore = new THREE.Group();
  airborneCore.position.set(0, 3.12, 0);
  const coreMat = palette.crimsonCoreMat.clone();
  const octa = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), coreMat);
  airborneCore.add(octa);

  const halo1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.045, 10, 28),
    palette.amberGlowMat
  );
  halo1.rotation.x = Math.PI / 3;
  airborneCore.add(halo1);

  const halo2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.045, 10, 28),
    palette.skySignalMat
  );
  halo2.rotation.y = Math.PI / 3;
  airborneCore.add(halo2);

  group.add(airborneCore);

  const plaque = createSwitchboardPlaque(
    'CLOCKWORK PRESS',
    'DotNetToJScript · CLR IN RAM',
    '#f59e0b',
    track,
    2.02,
    0.46
  );
  plaque.position.set(0, 0.48, 0.72);
  group.add(plaque);

  return { group, rollerTop, rollerBottom, airborneCore, coreMat };
}

export interface CourierBoothRig {
  group: THREE.Group;
  doorPivot: THREE.Group;
  twinLocker: THREE.Mesh;
  lockerMat: THREE.MeshStandardMaterial;
  antennaLampMat: THREE.MeshStandardMaterial;
}

export function buildCourierSurrogateBooth(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): CourierBoothRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.3, 1.1, track, 0.46));

  const floorBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.24, 1.42),
    palette.slateChassisMat
  );
  floorBase.position.y = 0.12;
  group.add(floorBase);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(1.96, 3.05, 0.14),
    palette.indigoEnamelMat
  );
  backWall.position.set(0, 1.76, -0.62);
  group.add(backWall);

  for (const sx of [-0.94, 0.94]) {
    const side = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 3.05, 1.36),
      palette.brushedSteelMat
    );
    side.position.set(sx, 1.76, 0);
    group.add(side);
  }

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(2.08, 0.18, 1.46),
    palette.brushedSteelMat
  );
  roof.position.set(0, 3.36, 0);
  group.add(roof);

  // Twin internal storage locker (RwSection Cobalt Strike payload)
  const lockerMat = palette.skySignalMat.clone();
  const twinLocker = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 1.24, 0.76),
    lockerMat
  );
  twinLocker.position.set(0, 1.56, -0.06);
  group.add(twinLocker);

  // Hinged frosted-glass booth door
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.9, 1.76, 0.68);
  const doorPane = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 2.9, 0.06),
    palette.cabinetGlassMat
  );
  doorPane.position.set(0.9, 0, 0);
  doorPivot.add(doorPane);
  const doorHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.48, 0.12),
    palette.polishedBrassMat
  );
  doorHandle.position.set(1.66, 0, 0.06);
  doorPivot.add(doorHandle);
  group.add(doorPivot);

  // Top covert radio transmitter mast
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.075, 0.92, 12),
    palette.brushedSteelMat
  );
  mast.position.set(0, 3.9, 0);
  group.add(mast);

  const antennaLampMat = palette.emeraldLensMat.clone();
  const beaconOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    antennaLampMat
  );
  beaconOrb.position.set(0, 4.42, 0);
  group.add(beaconOrb);

  const plaque = createSwitchboardPlaque(
    'COURIER BOOTH',
    'dllhost.exe · RwSection Beacon',
    '#38bdf8',
    track,
    1.88,
    0.44
  );
  plaque.position.set(0, 0.48, 0.75);
  group.add(plaque);

  return { group, doorPivot, twinLocker, lockerMat, antennaLampMat };
}

export interface WatchtowerLensRig {
  group: THREE.Group;
  turretHead: THREE.Group;
  lensMat: THREE.MeshStandardMaterial;
}

export function buildWatchtowerLensRig(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): WatchtowerLensRig {
  const group = new THREE.Group();
  group.add(createContactShadow(0.95, 0.95, track, 0.4));

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.74, 0.24, 18),
    palette.slateChassisMat
  );
  base.position.y = 0.12;
  group.add(base);

  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.34, 2.25, 16),
    palette.agedBronzeMat
  );
  tower.position.y = 1.36;
  group.add(tower);

  const turretHead = new THREE.Group();
  turretHead.position.y = 2.62;

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.56, 0.88),
    palette.polishedBrassMat
  );
  turretHead.add(housing);

  const lensMat = palette.emeraldLensMat.clone();
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.18, 20),
    lensMat
  );
  lens.rotation.x = Math.PI / 2;
  lens.position.z = 0.48;
  turretHead.add(lens);

  group.add(turretHead);
  return { group, turretHead, lensMat };
}

export function disposeStepScene(
  root: THREE.Group,
  textures: THREE.Texture[]
): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material?.dispose();
      }
    }
  });
  textures.forEach((t) => t.dispose());
}
