import * as THREE from 'three';

export interface CentrifugePbrPalette {
  hallFloorMat: THREE.MeshStandardMaterial;
  hallWallMat: THREE.MeshStandardMaterial;
  stainlessSteelMat: THREE.MeshStandardMaterial;
  anodizedSteelMat: THREE.MeshStandardMaterial;
  gunmetalMat: THREE.MeshStandardMaterial;
  siemensTealMat: THREE.MeshStandardMaterial;
  hazardStripeMat: THREE.MeshStandardMaterial;
  copperCableMat: THREE.MeshStandardMaterial;
  brassShimMat: THREE.MeshStandardMaterial;
  brassDarkMat: THREE.MeshStandardMaterial;
  amberUsbMat: THREE.MeshStandardMaterial;
  crimsonAlertMat: THREE.MeshStandardMaterial;
  emeraldSafeMat: THREE.MeshStandardMaterial;
  skyTelemetryMat: THREE.MeshStandardMaterial;
  violetAuditMat: THREE.MeshStandardMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
  cabinetGlassMat: THREE.MeshPhysicalMaterial;
  goldenBinderMat: THREE.MeshStandardMaterial;
}

function createHallFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#222c38';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#273342' : '#2d3a4b';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.fillRect(x + 10, y + 14, 24, 5);
        ctx.fillRect(x + 28, y + 40, 20, 5);
      }
    }
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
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
    ctx.fillStyle = 'rgba(203, 213, 225, 0.25)';
    for (let y = 10; y < 512; y += 64) {
      for (let x = 10; x < 512; x += 64) {
        ctx.fillRect(x, y, 3, 3);
        ctx.fillRect(x + 42, y + 42, 3, 3);
      }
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
    bctx.fillStyle = '#cfcfcf';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#505050';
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

function createHallWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b2634';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 340; y += 68) {
      ctx.fillStyle = y % 136 === 0 ? '#1f2c3c' : '#243447';
      ctx.fillRect(0, y, 512, 66);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
      ctx.fillRect(0, y + 66, 512, 2);
    }
    // Industrial petrol-teal + safety amber dado trim
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 340, 512, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 350, 512, 6);
    ctx.fillStyle = '#141e2b';
    ctx.fillRect(0, 356, 512, 156);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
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
    bctx.fillStyle = '#5f5f5f';
    for (let y = 0; y < 256; y += 34) {
      bctx.fillRect(0, y + 32, 256, 2);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);
  track.push(bumpMap);
  return { map, bumpMap };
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
    for (let i = 0; i < 160; i++) {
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

function createHazardStripeMap(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#111827';
    for (let x = -64; x < 320; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 16, 0);
      ctx.lineTo(x - 16, 64);
      ctx.lineTo(x - 32, 64);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  track.push(tex);
  return tex;
}

export function createCentrifugePbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): CentrifugePbrPalette {
  const floor = createHallFloorMaps(track);
  const wall = createHallWallMaps(track);
  const silverBrush = createBrushedMetalMap('#cbd5e1', '#ffffff', track);
  const brassBrush = createBrushedMetalMap('#d97706', '#fde68a', track);
  const hazardTex = createHazardStripeMap(track);

  return {
    hallFloorMat: new THREE.MeshStandardMaterial({
      map: floor.map,
      bumpMap: floor.bumpMap,
      bumpScale: 0.04,
      roughness: 0.56,
      metalness: 0.25,
    }),
    hallWallMat: new THREE.MeshStandardMaterial({
      map: wall.map,
      bumpMap: wall.bumpMap,
      bumpScale: 0.05,
      roughness: 0.72,
      metalness: 0.18,
    }),
    stainlessSteelMat: new THREE.MeshStandardMaterial({
      map: silverBrush,
      color: 0xdbe4ee,
      roughness: 0.24,
      metalness: 0.86,
    }),
    anodizedSteelMat: new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.36,
      metalness: 0.74,
    }),
    gunmetalMat: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.44,
      metalness: 0.68,
    }),
    siemensTealMat: new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.38,
      metalness: 0.42,
    }),
    hazardStripeMat: new THREE.MeshStandardMaterial({
      map: hazardTex,
      roughness: 0.52,
      metalness: 0.16,
    }),
    copperCableMat: new THREE.MeshStandardMaterial({
      color: 0xd97742,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.22,
      roughness: 0.3,
      metalness: 0.84,
    }),
    brassShimMat: new THREE.MeshStandardMaterial({
      map: brassBrush,
      color: 0xf59e0b,
      emissive: 0x92400e,
      emissiveIntensity: 0.3,
      roughness: 0.26,
      metalness: 0.88,
    }),
    brassDarkMat: new THREE.MeshStandardMaterial({
      color: 0x92400e,
      roughness: 0.45,
      metalness: 0.78,
    }),
    amberUsbMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.45,
    }),
    crimsonAlertMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      roughness: 0.28,
      metalness: 0.32,
    }),
    emeraldSafeMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.72,
      roughness: 0.3,
      metalness: 0.3,
    }),
    skyTelemetryMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.72,
      roughness: 0.28,
      metalness: 0.32,
    }),
    violetAuditMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.78,
      roughness: 0.28,
      metalness: 0.32,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 1.05,
      roughness: 0.2,
      metalness: 0.1,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.58,
      metalness: 0.48,
    }),
    cabinetGlassMat: isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.26,
          roughness: 0.18,
          metalness: 0.08,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.28,
          roughness: 0.12,
          metalness: 0.05,
          transmission: 0.35,
          thickness: 0.12,
        }),
    goldenBinderMat: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0x78350f,
      emissiveIntensity: 0.26,
      roughness: 0.34,
      metalness: 0.65,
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

export function createWorkshopPlaque(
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
    ctx.fillStyle = '#0b1322';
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

export function createTelemetryScreen(
  header: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 3.2,
  height = 1.65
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
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, 768, 400);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 768, 64);
    ctx.fillStyle = '#040914';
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

export function buildCentrifugeHallEnvironment(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[],
  roomWidth: number,
  roomDepth: number,
  bannerTitle: string,
  bannerSubtitle: string,
  accentHex: string
): THREE.Group {
  const env = new THREE.Group();

  // Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomDepth),
    palette.hallFloorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  env.add(floor);

  // Back wall
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, 9.6),
    palette.hallWallMat
  );
  backWall.position.set(0, 4.8, -roomDepth / 2);
  env.add(backWall);

  // Side walls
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

  // Side steel structural columns kept clear of rear center banner
  for (const x of [-roomWidth * 0.44, roomWidth * 0.44]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 9.4, 0.48),
      palette.gunmetalMat
    );
    col.position.set(x, 4.7, -roomDepth / 2 + 0.24);
    env.add(col);
  }

  // Overhead high-bay lamps
  for (const x of [-roomWidth * 0.34, 0, roomWidth * 0.34]) {
    const lampHousing = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.16, 0.42),
      palette.gunmetalMat
    );
    lampHousing.position.set(x, 7.6, -1.2);
    env.add(lampHousing);

    const lampStrip = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.06, 0.24),
      palette.warmLampMat
    );
    lampStrip.position.set(x, 7.51, -1.2);
    env.add(lampStrip);
  }

  // Overhead vacuum header pipe spanning the centrifuge hall
  const headerPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, roomWidth - 1.2, 16),
    palette.stainlessSteelMat
  );
  headerPipe.rotation.z = Math.PI / 2;
  headerPipe.position.set(0, 6.75, -roomDepth / 2 + 0.85);
  env.add(headerPipe);

  // Rear wall banner shifted RIGHT (x = 1.65) to keep top-left Storyboard HUD clear
  const bannerFrame = new THREE.Mesh(
    new THREE.BoxGeometry(6.45, 1.02, 0.14),
    palette.gunmetalMat
  );
  bannerFrame.position.set(1.65, 5.72, -roomDepth / 2 + 0.16);
  env.add(bannerFrame);

  const bannerPlaque = createWorkshopPlaque(
    bannerTitle,
    bannerSubtitle,
    accentHex,
    track,
    6.25,
    0.86
  );
  bannerPlaque.position.set(1.65, 5.72, -roomDepth / 2 + 0.24);
  env.add(bannerPlaque);

  // Industrial floor lighting (3-point key + cool fill + rim)
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.88);
  env.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
  keyLight.position.set(5.5, 9.5, 8.5);
  env.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
  fillLight.position.set(-7.5, 5.2, 4.5);
  env.add(fillLight);

  const rimLight = new THREE.PointLight(0xf59e0b, 1.1, 18);
  rimLight.position.set(0, 5.4, -3.6);
  env.add(rimLight);

  return env;
}

export interface EngineeringConsoleRig {
  group: THREE.Group;
  usbPortPos: THREE.Vector3;
  screenMat: THREE.MeshBasicMaterial;
}

export function buildEngineeringConsole(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[],
  screenTitle = 'SIMATIC STEP 7 · FIELD PG',
  screenLines = [
    'HOST: ENG-WS01 (AIR-GAPPED)',
    'TARGET: CPU 315-2DP · TCP/102',
    'DLL: s7otbxdx.dll [LINKED]',
  ]
): EngineeringConsoleRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.65, 1.05, track, 0.44));

  const basePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.16, 1.48),
    palette.hazardStripeMat
  );
  basePlinth.position.y = 0.08;
  group.add(basePlinth);

  const deskBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.08, 1.32),
    palette.gunmetalMat
  );
  deskBody.position.y = 0.7;
  group.add(deskBody);

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 0.12, 1.46),
    palette.anodizedSteelMat
  );
  deskTop.position.y = 1.28;
  group.add(deskTop);

  // Rugged Siemens Field PG chassis
  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.84, 0.92),
    palette.siemensTealMat
  );
  tower.position.set(-0.78, 1.76, -0.08);
  group.add(tower);

  // USB slot bezel on right face of rugged tower
  const usbBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.16, 0.24),
    palette.darkChassisMat
  );
  usbBezel.position.set(-0.45, 1.66, 0.18);
  group.add(usbBezel);

  // Monitor housing + crisp canvas telemetry
  const monitorBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 1.04, 0.14),
    palette.darkChassisMat
  );
  monitorBack.position.set(0.42, 1.98, -0.22);
  group.add(monitorBack);

  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.34, 0.22),
    palette.anodizedSteelMat
  );
  stand.position.set(0.42, 1.48, -0.22);
  group.add(stand);

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#04121c';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 0, 512, 54);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(screenTitle, 16, 36);
    ctx.font = '600 21px ui-monospace, SFMono-Regular, Menlo, monospace';
    screenLines.forEach((ln, idx) => {
      ctx.fillStyle = idx === 0 ? '#38bdf8' : '#e2e8f0';
      ctx.fillText(ln, 18, 108 + idx * 58);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  track.push(tex);
  const screenMat = new THREE.MeshBasicMaterial({ map: tex });
  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 0.9),
    screenMat
  );
  screenPlane.position.set(0.42, 1.98, -0.142);
  group.add(screenPlane);

  // Keyboard tray
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.06, 0.42),
    palette.darkChassisMat
  );
  keyboard.position.set(0.42, 1.37, 0.36);
  group.add(keyboard);

  return {
    group,
    usbPortPos: new THREE.Vector3(-0.42, 1.66, 0.18),
    screenMat,
  };
}

export function buildUsbThumbDrive(palette: CentrifugePbrPalette): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.16, 0.24),
    palette.amberUsbMat
  );
  g.add(body);

  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.175, 0.255),
    palette.darkChassisMat
  );
  grip.position.x = 0.08;
  g.add(grip);

  const tongue = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.09, 0.15),
    palette.stainlessSteelMat
  );
  tongue.position.x = -0.38;
  g.add(tongue);

  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    palette.crimsonAlertMat
  );
  led.position.set(0.29, 0, 0);
  g.add(led);
  return g;
}

export interface BrassShimRig {
  group: THREE.Group;
  ringMat: THREE.MeshStandardMaterial;
}

export function buildBrassSplitterShim(
  palette: CentrifugePbrPalette
): BrassShimRig {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.96, 18),
    palette.brassShimMat
  );
  body.rotation.z = Math.PI / 2;
  group.add(body);

  for (const x of [-0.46, 0.46]) {
    const flange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.12, 18),
      palette.brassDarkMat
    );
    flange.rotation.z = Math.PI / 2;
    flange.position.x = x;
    group.add(flange);
  }

  // Hollow side splitter tap turret
  const turret = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.2, 0.46, 14),
    palette.brassShimMat
  );
  turret.position.set(0, 0.36, 0);
  group.add(turret);

  const ringMat = palette.crimsonAlertMat.clone();
  const ledRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.045, 10, 24),
    ringMat
  );
  ledRing.rotation.y = Math.PI / 2;
  group.add(ledRing);

  return { group, ringMat };
}

export interface S7ControllerRig {
  group: THREE.Group;
  doorPivot: THREE.Group;
  ob1Card: THREE.Mesh;
  ob35Card: THREE.Mesh;
  db890Card: THREE.Mesh;
  ob1Mat: THREE.MeshStandardMaterial;
  ob35Mat: THREE.MeshStandardMaterial;
  db890Mat: THREE.MeshStandardMaterial;
}

export function buildS7ControllerCabinet(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[]
): S7ControllerRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.45, 1.05, track, 0.46));

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.25, 0.22, 1.38),
    palette.hazardStripeMat
  );
  plinth.position.y = 0.11;
  group.add(plinth);

  const lowerCab = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 1.15, 1.24),
    palette.gunmetalMat
  );
  lowerCab.position.y = 0.8;
  group.add(lowerCab);

  // Upper rack backbox (open front for cutaway visibility)
  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 1.72, 0.16),
    palette.darkChassisMat
  );
  backPanel.position.set(0, 2.22, -0.54);
  group.add(backPanel);

  for (const sx of [-1.0, 1.0]) {
    const side = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 1.72, 1.24),
      palette.siemensTealMat
    );
    side.position.set(sx, 2.22, 0);
    group.add(side);
  }
  const topRoof = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 0.14, 1.24),
    palette.siemensTealMat
  );
  topRoof.position.set(0, 3.12, 0);
  group.add(topRoof);

  // DIN Rail + PS307 & CPU 315-2DP modules
  const dinRail = new THREE.Mesh(
    new THREE.BoxGeometry(1.86, 0.1, 0.08),
    palette.stainlessSteelMat
  );
  dinRail.position.set(0, 2.24, -0.4);
  group.add(dinRail);

  const ps307 = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 1.1, 0.56),
    palette.anodizedSteelMat
  );
  ps307.position.set(-0.68, 2.24, -0.14);
  group.add(ps307);

  // 3 SRAM Logic Slot Cards: OB1, OB35, DB890
  const ob1Mat = palette.emeraldSafeMat.clone();
  const ob35Mat = palette.skyTelemetryMat.clone();
  const db890Mat = palette.amberUsbMat.clone();

  const ob1Card = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.06, 0.54), ob1Mat);
  ob1Card.position.set(-0.2, 2.24, -0.12);
  group.add(ob1Card);

  const ob35Card = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.06, 0.54), ob35Mat);
  ob35Card.position.set(0.24, 2.24, -0.12);
  group.add(ob35Card);

  const db890Card = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.06, 0.54), db890Mat);
  db890Card.position.set(0.68, 2.24, -0.12);
  group.add(db890Card);

  // Front glass cutaway door hinged on left
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.98, 2.22, 0.62);
  const doorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.96, 1.62, 0.06),
    palette.cabinetGlassMat
  );
  doorGlass.position.set(0.98, 0, 0);
  doorPivot.add(doorGlass);
  const doorFrameTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 0.08, 0.09),
    palette.anodizedSteelMat
  );
  doorFrameTop.position.set(0.98, 0.8, 0);
  doorPivot.add(doorFrameTop);
  const doorFrameBot = doorFrameTop.clone();
  doorFrameBot.position.y = -0.8;
  doorPivot.add(doorFrameBot);
  group.add(doorPivot);

  const plaque = createWorkshopPlaque(
    'S7-315 CONTROLLER',
    'OB1 · OB35 · DB890 SRAM',
    '#0f766e',
    track,
    1.95,
    0.46
  );
  plaque.position.set(0, 0.82, 0.64);
  group.add(plaque);

  return {
    group,
    doorPivot,
    ob1Card,
    ob35Card,
    db890Card,
    ob1Mat,
    ob35Mat,
    db890Mat,
  };
}

export interface CentrifugeRotorRig {
  group: THREE.Group;
  rotorSpinGroup: THREE.Group;
  stressRingMat: THREE.MeshStandardMaterial;
  vfdBarMat: THREE.MeshStandardMaterial;
}

export function buildSpinningCentrifugeRotor(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[]
): CentrifugeRotorRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.35, 1.35, track, 0.48));

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.14, 0.34, 24),
    palette.hazardStripeMat
  );
  pedestal.position.y = 0.17;
  group.add(pedestal);

  const motorBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.88, 0.72, 24),
    palette.gunmetalMat
  );
  motorBase.position.y = 0.7;
  group.add(motorBase);

  // Tall spinning silver centrifuge rotor tube
  const rotorSpinGroup = new THREE.Group();
  rotorSpinGroup.position.y = 1.06;

  const coreColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 3.45, 24),
    palette.stainlessSteelMat
  );
  coreColumn.position.y = 1.72;
  rotorSpinGroup.add(coreColumn);

  // Vertical machined flutes so rotation speed is immediately visible
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const flute = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 3.2, 0.1),
      palette.anodizedSteelMat
    );
    flute.position.set(Math.cos(angle) * 0.48, 1.72, Math.sin(angle) * 0.48);
    flute.rotation.y = -angle;
    rotorSpinGroup.add(flute);
  }

  const stressRingMat = palette.emeraldSafeMat.clone();
  for (const ry of [0.55, 1.45, 2.35, 3.15]) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.065, 12, 28),
      stressRingMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    rotorSpinGroup.add(ring);
  }
  group.add(rotorSpinGroup);

  // Top vacuum cap
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.56, 0.42, 20),
    palette.gunmetalMat
  );
  cap.position.y = 4.72;
  group.add(cap);

  // Side VFD converter drive box
  const vfdBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.82, 0.42),
    palette.siemensTealMat
  );
  vfdBox.position.set(-0.98, 0.88, 0.22);
  group.add(vfdBox);

  const vfdBarMat = palette.emeraldSafeMat.clone();
  const vfdBar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.05), vfdBarMat);
  vfdBar.position.set(-0.98, 1.06, 0.44);
  group.add(vfdBar);

  return { group, rotorSpinGroup, stressRingMat, vfdBarMat };
}

export interface OperatorBalconyRig {
  group: THREE.Group;
  reelLeft: THREE.Mesh;
  reelRight: THREE.Mesh;
  needlePivot: THREE.Group;
  statusLampMat: THREE.MeshStandardMaterial;
}

export function buildOperatorGaugeBalcony(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[]
): OperatorBalconyRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.15, track, 0.42));

  // Mezzanine support legs
  for (const sx of [-1.25, 1.25]) {
    for (const sz of [-0.72, 0.72]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 2.25, 0.14),
        palette.gunmetalMat
      );
      leg.position.set(sx, 1.12, sz);
      group.add(leg);
    }
  }

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.16, 1.75),
    palette.anodizedSteelMat
  );
  deck.position.y = 2.28;
  group.add(deck);

  // WinCC gauge wall cabinet
  const wallBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.48, 1.38, 0.62),
    palette.darkChassisMat
  );
  wallBox.position.set(0, 3.05, -0.35);
  group.add(wallBox);

  // Steady green 1,064 Hz dial bezel
  const dialFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.06, 24),
    new THREE.MeshBasicMaterial({ color: 0x064e3b })
  );
  dialFace.rotation.x = Math.PI / 2;
  dialFace.position.set(-0.56, 3.12, -0.02);
  group.add(dialFace);

  const dialRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.43, 0.04, 10, 28),
    palette.emeraldSafeMat
  );
  dialRim.position.set(-0.56, 3.12, 0.01);
  group.add(dialRim);

  const needlePivot = new THREE.Group();
  needlePivot.position.set(-0.56, 3.12, 0.04);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.34, 0.03),
    palette.emeraldSafeMat
  );
  needle.position.y = 0.14;
  needlePivot.add(needle);
  group.add(needlePivot);

  // 21-second magnetic tape replay reels on right side of console
  const reelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.08, 18);
  const reelLeft = new THREE.Mesh(reelGeo, palette.amberUsbMat);
  reelLeft.rotation.x = Math.PI / 2;
  reelLeft.position.set(0.38, 3.12, 0.02);
  group.add(reelLeft);

  const reelRight = new THREE.Mesh(reelGeo, palette.amberUsbMat);
  reelRight.rotation.x = Math.PI / 2;
  reelRight.position.set(0.92, 3.12, 0.02);
  group.add(reelRight);

  const statusLampMat = palette.emeraldSafeMat.clone();
  const statusBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.14, 0.22, 16),
    statusLampMat
  );
  statusBeacon.position.set(0, 3.85, -0.35);
  group.add(statusBeacon);

  const plaque = createWorkshopPlaque(
    'OPERATOR GAUGE WALL',
    'WINCC: 1,064 HZ STEADY (REPLAY)',
    '#10b981',
    track,
    2.32,
    0.46
  );
  plaque.position.set(0, 2.28, 0.89);
  group.add(plaque);

  return { group, reelLeft, reelRight, needlePivot, statusLampMat };
}

export function buildGoldenBlueprintBinder(
  palette: CentrifugePbrPalette,
  track: THREE.Texture[]
): THREE.Group {
  const g = new THREE.Group();
  g.add(createContactShadow(0.95, 0.95, track, 0.4));

  const standBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.78, 0.18, 18),
    palette.gunmetalMat
  );
  standBase.position.y = 0.09;
  g.add(standBase);

  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 1.35, 16),
    palette.anodizedSteelMat
  );
  post.position.y = 0.85;
  g.add(post);

  const lectern = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.12, 0.96),
    palette.darkChassisMat
  );
  lectern.position.y = 1.56;
  lectern.rotation.x = 0.22;
  g.add(lectern);

  const binder = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.22, 0.78),
    palette.goldenBinderMat
  );
  binder.position.set(0, 1.72, 0.02);
  binder.rotation.x = 0.22;
  g.add(binder);

  const seal = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.035, 10, 20),
    palette.emeraldSafeMat
  );
  seal.rotation.x = Math.PI / 2 + 0.22;
  seal.position.set(0, 1.85, 0.05);
  g.add(seal);

  return g;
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
