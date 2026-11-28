import * as THREE from 'three';

export interface FoundryPbrPalette {
  foundryFloorMat: THREE.MeshStandardMaterial;
  wallConcreteMat: THREE.MeshStandardMaterial;
  castIronMat: THREE.MeshStandardMaterial;
  conveyorBeltMat: THREE.MeshStandardMaterial;
  copperPlateMat: THREE.MeshStandardMaterial;
  goldBrassMat: THREE.MeshStandardMaterial;
  amberWaxMat: THREE.MeshStandardMaterial;
  crimsonHookMat: THREE.MeshStandardMaterial;
  emeraldCaliperMat: THREE.MeshStandardMaterial;
  cyanBeaconMat: THREE.MeshStandardMaterial;
  slateSteelMat: THREE.MeshStandardMaterial;
  walnutCrateMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createFoundryFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c8c3b8';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#bfb9ad' : '#cfcabf';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.28)';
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
    bctx.fillStyle = '#c4c4c4';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#5c5c5c';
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

function createBrushedAlloyTexture(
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
      ctx.globalAlpha = 0.08 + (i % 4) * 0.03;
      const y = (i * 19) % 256;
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

export function createFoundryPbrPalette(track: THREE.Texture[]): FoundryPbrPalette {
  const floorMaps = createFoundryFloorMaps(track);
  const ironTex = createBrushedAlloyTexture('#475569', '#94a3b8', track);
  const copperTex = createBrushedAlloyTexture('#b45309', '#fde68a', track);
  const brassTex = createBrushedAlloyTexture('#ca8a04', '#fef08a', track);

  return {
    foundryFloorMat: new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.016,
      roughness: 0.56,
      metalness: 0.08,
    }),
    wallConcreteMat: new THREE.MeshStandardMaterial({
      color: 0xd6d3cd,
      roughness: 0.68,
      metalness: 0.05,
    }),
    castIronMat: new THREE.MeshStandardMaterial({
      map: ironTex,
      roughness: 0.42,
      metalness: 0.74,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.78,
      metalness: 0.1,
    }),
    copperPlateMat: new THREE.MeshStandardMaterial({
      map: copperTex,
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.84,
    }),
    goldBrassMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xeab308,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.24,
    }),
    amberWaxMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.38,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
    }),
    crimsonHookMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.3,
      metalness: 0.52,
      emissive: 0xbe123c,
      emissiveIntensity: 0.45,
    }),
    emeraldCaliperMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.26,
      metalness: 0.62,
      emissive: 0x059669,
      emissiveIntensity: 0.5,
    }),
    cyanBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.35,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
    }),
    slateSteelMat: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.46,
      metalness: 0.68,
    }),
    walnutCrateMat: new THREE.MeshStandardMaterial({
      color: 0x78553a,
      roughness: 0.66,
      metalness: 0.06,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.16,
      metalness: 0.05,
      transmission: 0.62,
      thickness: 0.32,
      transparent: true,
      opacity: 0.82,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.5,
      metalness: 0.54,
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

export function createFoundryPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.7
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

export function buildFoundryEnvironment(
  palette: FoundryPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  bannerTitle = 'ROYAL BUILD FOUNDRY & SIGNING PRESS',
  bannerSub = 'SUNSPOT SWAP · AUTHENTIC SEAL · DGA BEACON'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.foundryFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.2, 0.28),
    palette.wallConcreteMat
  );
  backWall.position.set(0, 3.1, -depth / 2 + 0.14);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count keeps x=0 clean for plaques
  const pilasterXs = [-7.8, -4.8, -1.8, 1.8, 4.8, 7.8].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 6.2, 0.36),
      palette.castIronMat
    );
    pil.position.set(px, 3.1, -depth / 2 + 0.26);
    env.add(pil);
  }

  const overheadBeam = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.26, 0.34),
    palette.slateSteelMat
  );
  overheadBeam.position.set(0, 5.72, -depth / 2 + 0.55);
  env.add(overheadBeam);

  const beltTrack = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.4, 0.04, 2.0),
    palette.conveyorBeltMat
  );
  beltTrack.position.set(0, 0.02, 0.2);
  env.add(beltTrack);

  const plaque = createFoundryPlaque(
    bannerTitle,
    bannerSub,
    '#f59e0b',
    track,
    4.8,
    0.72
  );
  plaque.position.set(0, 5.12, -depth / 2 + 0.34);
  env.add(plaque);

  return env;
}

export interface WaxSealPressRig {
  group: THREE.Group;
  ramGroup: THREE.Group;
  waxDisc: THREE.Mesh;
}

export function buildWaxSealPressMachine(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): WaxSealPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.25, track, 0.44));

  const anvil = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.5, 2.0),
    palette.castIronMat
  );
  anvil.position.y = 0.25;
  anvil.castShadow = true;
  group.add(anvil);

  // Rear columns so front camera view of the press die stays wide open
  for (const sx of [-1.05, 1.05]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.3, 0.34),
      palette.slateSteelMat
    );
    col.position.set(sx, 1.9, -0.68);
    group.add(col);
  }

  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.42, 1.65),
    palette.castIronMat
  );
  crown.position.set(0, 3.48, -0.08);
  group.add(crown);

  const header = createFoundryPlaque(
    'WAX SIGNING PRESS',
    'SOLARWINDS SHA-256 CERT',
    '#f59e0b',
    track,
    2.1,
    0.5
  );
  header.position.set(0, 3.48, 0.76);
  group.add(header);

  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 2.52, 0.05);
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1.25, 16),
    palette.castIronMat
  );
  rod.position.y = 0.5;
  ramGroup.add(rod);

  const dieHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.48, 0.28, 20),
    palette.goldBrassMat
  );
  ramGroup.add(dieHead);
  group.add(ramGroup);

  const waxDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.45, 0.08, 20),
    palette.amberWaxMat
  );
  waxDisc.position.set(0, 0.56, 0.05);
  group.add(waxDisc);

  return { group, ramGroup, waxDisc };
}

export function buildCopperBlueprintPlate(
  palette: FoundryPbrPalette,
  infected: boolean
): THREE.Group {
  const plate = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.14, 1.15),
    palette.copperPlateMat
  );
  base.castShadow = true;
  plate.add(base);

  const border = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.06, 1.22),
    palette.goldBrassMat
  );
  border.position.y = -0.04;
  plate.add(border);

  for (let i = 0; i < 4; i++) {
    const trace = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.04, 0.07),
      palette.slateSteelMat
    );
    trace.position.set(0, 0.09, -0.34 + i * 0.22);
    plate.add(trace);
  }

  if (infected) {
    const hook = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.12, 0.36),
      palette.crimsonHookMat
    );
    hook.position.set(0.32, 0.14, 0.14);
    plate.add(hook);
  }

  return plate;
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
