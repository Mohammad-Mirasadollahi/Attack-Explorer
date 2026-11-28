import * as THREE from 'three';

export interface MailroomPbrPalette {
  tileFloorMat: THREE.MeshStandardMaterial;
  mailroomWallMat: THREE.MeshStandardMaterial;
  copperPressMat: THREE.MeshStandardMaterial;
  brushedBrassMat: THREE.MeshStandardMaterial;
  steelFrameMat: THREE.MeshStandardMaterial;
  beltRubberMat: THREE.MeshStandardMaterial;
  kraftParcelMat: THREE.MeshStandardMaterial;
  crimsonAlertMat: THREE.MeshStandardMaterial;
  skyCameraMat: THREE.MeshStandardMaterial;
  emeraldAirlockMat: THREE.MeshStandardMaterial;
  pneumaticGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createMailroomTileMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#475569' : '#3b4a5e';
        ctx.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
      }
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 3);
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#cccccc';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#505050';
    bctx.lineWidth = 3;
    for (let i = 0; i <= 256; i += 32) {
      bctx.beginPath();
      bctx.moveTo(0, i);
      bctx.lineTo(256, i);
      bctx.stroke();
      bctx.beginPath();
      bctx.moveTo(i, 0);
      bctx.lineTo(i, 256);
      bctx.stroke();
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 3);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createBrushedAlloyMap(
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
      const y = (i * 15) % 256;
      ctx.beginPath();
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

export function createMailroomPbrPalette(
  track: THREE.Texture[]
): MailroomPbrPalette {
  const tiles = createMailroomTileMaps(track);
  const copperTex = createBrushedAlloyMap('#b45309', '#fdba74', track);
  const brassTex = createBrushedAlloyMap('#ca8a04', '#fef08a', track);
  const steelTex = createBrushedAlloyMap('#475569', '#cbd5e1', track);

  return {
    tileFloorMat: new THREE.MeshStandardMaterial({
      map: tiles.map,
      bumpMap: tiles.bumpMap,
      bumpScale: 0.018,
      roughness: 0.56,
      metalness: 0.1,
    }),
    mailroomWallMat: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.66,
      metalness: 0.05,
    }),
    copperPressMat: new THREE.MeshStandardMaterial({
      map: copperTex,
      color: 0xd97706,
      roughness: 0.26,
      metalness: 0.86,
      emissive: 0x78350f,
      emissiveIntensity: 0.2,
    }),
    brushedBrassMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xeab308,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.18,
    }),
    steelFrameMat: new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.36,
      metalness: 0.82,
    }),
    beltRubberMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.84,
      metalness: 0.06,
    }),
    kraftParcelMat: new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.74,
      metalness: 0.04,
    }),
    crimsonAlertMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      roughness: 0.26,
      metalness: 0.48,
      emissive: 0xe11d48,
      emissiveIntensity: 0.68,
    }),
    skyCameraMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.5,
      emissive: 0x0284c7,
      emissiveIntensity: 0.62,
    }),
    emeraldAirlockMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.26,
      metalness: 0.48,
      emissive: 0x059669,
      emissiveIntensity: 0.66,
    }),
    pneumaticGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.68,
      thickness: 0.26,
      transparent: true,
      opacity: 0.78,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.46,
      metalness: 0.58,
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

export function createMailroomPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.8,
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
      roughness: 0.4,
      metalness: 0.16,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.12,
    })
  );
}

export function buildMailroomEnvironment(
  palette: MailroomPbrPalette,
  track: THREE.Texture[],
  width = 18.5,
  depth = 11.5,
  bannerTitle = 'AUTOMATED PNEUMATIC MAILROOM & LOGGING PRESS',
  bannerSub = 'LOG4J-CORE 2.14.1 JNDI LOOKUP · ZEEK TCP/1389 · AUDITD EXECVE · 2.17.1+ AIRLOCK'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.tileFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.4, 0.3),
    palette.mailroomWallMat
  );
  backWall.position.set(0, 3.2, -depth / 2 + 0.15);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count leaves x=0 clear
  const pilXs = [-8.2, -5.0, -1.9, 1.9, 5.0, 8.2].filter(
    (x) => Math.abs(x) < width / 2 - 0.35
  );
  for (const px of pilXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 6.4, 0.38),
      palette.steelFrameMat
    );
    pil.position.set(px, 3.2, -depth / 2 + 0.28);
    env.add(pil);
  }

  const banner = createMailroomPlaque(
    bannerTitle,
    bannerSub,
    '#f59e0b',
    track,
    5.6,
    0.76
  );
  banner.position.set(0, 5.32, -depth / 2 + 0.36);
  env.add(banner);

  return env;
}

export function buildMailroomGear(
  radius: number,
  thickness: number,
  teeth: number,
  mat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, thickness, 20),
    mat
  );
  disc.rotation.x = Math.PI / 2;
  disc.castShadow = true;
  g.add(disc);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.26, radius * 0.22, thickness * 0.9),
      mat
    );
    tooth.position.set(Math.cos(a) * (radius + radius * 0.08), Math.sin(a) * (radius + radius * 0.08), 0);
    tooth.rotation.z = a;
    g.add(tooth);
  }
  return g;
}

export function buildSortingConveyor(palette: MailroomPbrPalette): {
  group: THREE.Group;
  parcel: THREE.Group;
  cameraLensMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.9, 1.65),
    palette.steelFrameMat
  );
  frame.position.y = 0.45;
  frame.castShadow = true;
  group.add(frame);

  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 0.12, 1.4),
    palette.beltRubberMat
  );
  belt.position.y = 0.96;
  group.add(belt);

  // Rear-mounted overhead Nginx front-desk arch camera
  const archPost = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 2.2, 0.18),
    palette.steelFrameMat
  );
  archPost.position.set(0, 2.0, -0.85);
  group.add(archPost);
  const archArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 1.05),
    palette.steelFrameMat
  );
  archArm.position.set(0, 3.05, -0.4);
  group.add(archArm);

  const cameraLensMat = palette.skyCameraMat.clone();
  const cameraHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.34, 0.48),
    palette.darkChassisMat
  );
  cameraHead.position.set(0, 2.86, 0.05);
  group.add(cameraHead);
  const cameraLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.14, 16),
    cameraLensMat
  );
  cameraLens.position.set(0, 2.66, 0.05);
  group.add(cameraLens);

  // Labeled inbound parcel carrying bracketed header token
  const parcel = new THREE.Group();
  parcel.position.set(-1.55, 1.38, 0);
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.68, 0.74),
    palette.kraftParcelMat
  );
  box.castShadow = true;
  parcel.add(box);
  const labelStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.22, 0.04),
    palette.crimsonAlertMat
  );
  labelStrip.position.set(0, 0.06, 0.38);
  parcel.add(labelStrip);
  group.add(parcel);

  return { group, parcel, cameraLensMat };
}

export function buildCopperLoggingPress(palette: MailroomPbrPalette): {
  group: THREE.Group;
  cutawayHatch: THREE.Group;
  gears: THREE.Group[];
  literalShield: THREE.Mesh;
} {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 1.35, 2.05),
    palette.darkChassisMat
  );
  plinth.position.y = 0.675;
  plinth.castShadow = true;
  group.add(plinth);

  const copperCasing = new THREE.Mesh(
    new THREE.BoxGeometry(3.05, 0.24, 1.95),
    palette.copperPressMat
  );
  copperCasing.position.y = 1.44;
  group.add(copperCasing);

  // Three interlocking copper lookup gears inside upper chamber
  const gears: THREE.Group[] = [];
  const specs = [
    { x: -0.78, y: 2.08, r: 0.44, teeth: 10, mat: palette.copperPressMat },
    { x: 0.02, y: 2.38, r: 0.52, teeth: 12, mat: palette.crimsonAlertMat },
    { x: 0.84, y: 2.04, r: 0.42, teeth: 10, mat: palette.brushedBrassMat },
  ];
  for (const s of specs) {
    const gear = buildMailroomGear(s.r, 0.28, s.teeth, s.mat);
    gear.position.set(s.x, s.y, 0.08);
    group.add(gear);
    gears.push(gear);
  }

  // Hinged glass cutaway hatch
  const cutawayHatch = new THREE.Group();
  cutawayHatch.position.set(0, 1.56, -0.95);
  const pane = new THREE.Mesh(
    new THREE.BoxGeometry(3.08, 1.45, 1.92),
    palette.pneumaticGlassMat
  );
  pane.position.set(0, 0.72, 0.95);
  cutawayHatch.add(pane);
  group.add(cutawayHatch);

  // Emerald literal-ink upgrade shield plate (Log4j 2.17.1+)
  const literalShield = new THREE.Mesh(
    new THREE.BoxGeometry(3.16, 1.52, 0.16),
    palette.emeraldAirlockMat
  );
  literalShield.position.set(0, 2.28, 1.06);
  literalShield.visible = false;
  group.add(literalShield);

  return { group, cutawayHatch, gears, literalShield };
}

export function buildPneumaticTubeAndAirlock(palette: MailroomPbrPalette): {
  group: THREE.Group;
  canister: THREE.Mesh;
  airlockValve: THREE.Mesh;
  annexLampMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  // Glass street-side vacuum tube spanning horizontally
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 4.8, 20),
    palette.pneumaticGlassMat
  );
  tube.rotation.z = Math.PI / 2;
  tube.position.set(0, 2.45, 0);
  group.add(tube);

  // Two brass flange collars
  for (const fx of [-2.1, 2.1]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.06, 10, 24),
      palette.brushedBrassMat
    );
    flange.rotation.y = Math.PI / 2;
    flange.position.set(fx, 2.45, 0);
    group.add(flange);
  }

  // Crimson outbound canister shooting down tube
  const canister = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.72, 16),
    palette.crimsonAlertMat
  );
  canister.rotation.z = Math.PI / 2;
  canister.position.set(-2.0, 2.45, 0);
  group.add(canister);

  // Emerald egress airlock gate valve dropping straight through tube center
  const valveFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 3.3, 0.95),
    palette.steelFrameMat
  );
  valveFrame.position.set(0, 1.65, -0.55);
  group.add(valveFrame);

  const airlockValve = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 1.35, 0.88),
    palette.emeraldAirlockMat
  );
  airlockValve.position.set(0, 3.9, 0);
  group.add(airlockValve);

  // Right annex workshop alarm kiosk (auditd java -> sh)
  const kiosk = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 2.4, 1.5),
    palette.darkChassisMat
  );
  kiosk.position.set(2.9, 1.2, 0);
  kiosk.castShadow = true;
  group.add(kiosk);

  const annexLampMat = palette.crimsonAlertMat.clone();
  const annexLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 18, 16),
    annexLampMat
  );
  annexLamp.position.set(2.9, 2.75, 0);
  group.add(annexLamp);

  return { group, canister, airlockValve, annexLampMat };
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
