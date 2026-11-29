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
  ghostCrimsonMat: THREE.MeshStandardMaterial;
  emeraldCaliperMat: THREE.MeshStandardMaterial;
  cyanBeaconMat: THREE.MeshStandardMaterial;
  slateSteelMat: THREE.MeshStandardMaterial;
  walnutCrateMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
  parchmentMat: THREE.MeshStandardMaterial;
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
    ctx.fillStyle = '#c5bfb2';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const checker = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = checker ? '#bcb6a9' : '#cbc5b9';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        // Subtle mineral grain
        ctx.fillStyle = 'rgba(255, 250, 240, 0.08)';
        ctx.fillRect(x + 6, y + 6, 24, 18);
        ctx.fillStyle = 'rgba(30, 41, 59, 0.05)';
        ctx.fillRect(x + 34, y + 36, 22, 16);
      }
    }
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.34)';
    ctx.lineWidth = 2.5;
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
    // Subtle brass floor expansion strips
    ctx.strokeStyle = 'rgba(180, 130, 40, 0.25)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 256);
    ctx.lineTo(512, 256);
    ctx.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 4);
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#cccccc';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#525252';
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
  bumpMap.repeat.set(6, 4);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createWallPanelTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#dcd8cf');
    grad.addColorStop(0.68, '#cfc9be');
    grad.addColorStop(0.7, '#9ca3af');
    grad.addColorStop(1, '#7c8594');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Architectural panel seams
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.22)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 350; y += 116) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    // Brass dado trim rail
    ctx.fillStyle = '#b48a3e';
    ctx.fillRect(0, 352, 512, 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  track.push(tex);
  return tex;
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
    for (let i = 0; i < 180; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.03;
      const y = (i * 17) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + ((i % 3) - 1) * 2);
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

function createWalnutWoodMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#6f4a2e';
    ctx.fillRect(0, 0, 256, 256);
    // Horizontal crate planks
    for (let p = 0; p < 4; p++) {
      const y0 = p * 64;
      ctx.fillStyle = p % 2 === 0 ? '#744e31' : '#654228';
      ctx.fillRect(0, y0 + 2, 256, 60);
      ctx.strokeStyle = 'rgba(42, 24, 12, 0.35)';
      ctx.lineWidth = 1.4;
      for (let g = 0; g < 14; g++) {
        const gy = y0 + 6 + g * 4;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(85, gy + ((g % 3) - 1) * 3, 170, gy - ((g % 3) - 1) * 3, 256, gy);
        ctx.stroke();
      }
      ctx.fillStyle = '#331d0e';
      ctx.fillRect(0, y0, 256, 3);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#b8b8b8';
    bctx.fillRect(0, 0, 256, 256);
    for (let p = 0; p < 4; p++) {
      bctx.fillStyle = '#404040';
      bctx.fillRect(0, p * 64, 256, 4);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  track.push(bumpMap);

  return { map, bumpMap };
}

function createRibbedBeltTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b2434';
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 24) {
      ctx.fillStyle = '#283548';
      ctx.fillRect(x, 0, 8, 256);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 8, 0, 3, 256);
    }
    // Edge guide stripes
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 8, 256, 6);
    ctx.fillRect(0, 242, 256, 6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  track.push(tex);
  return tex;
}

export function createFoundryPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): FoundryPbrPalette {
  const floorMaps = createFoundryFloorMaps(track);
  const wallTex = createWallPanelTexture(track);
  const ironTex = createBrushedAlloyTexture('#3b4759', '#94a3b8', track);
  const steelTex = createBrushedAlloyTexture('#526075', '#cbd5e1', track);
  const copperTex = createBrushedAlloyTexture('#b85d19', '#fde68a', track);
  const brassTex = createBrushedAlloyTexture('#c9941a', '#fef9c3', track);
  const walnutMaps = createWalnutWoodMaps(track);
  const beltTex = createRibbedBeltTexture(track);

  return {
    foundryFloorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.018,
      roughness: 0.54,
      metalness: 0.08,
    }),
    wallConcreteMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wallTex,
      roughness: 0.66,
      metalness: 0.08,
    }),
    castIronMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: ironTex,
      roughness: 0.42,
      metalness: 0.72,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: beltTex,
      roughness: 0.72,
      metalness: 0.14,
    }),
    copperPlateMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: copperTex,
      roughness: 0.28,
      metalness: 0.82,
    }),
    goldBrassMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x78350f,
      emissiveIntensity: 0.18,
    }),
    amberWaxMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.32,
      emissive: 0xd97706,
      emissiveIntensity: 0.58,
    }),
    crimsonHookMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.26,
      metalness: 0.54,
      emissive: 0xbe123c,
      emissiveIntensity: 0.52,
    }),
    ghostCrimsonMat: new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      roughness: 0.18,
      metalness: 0.25,
      emissive: 0xe11d48,
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    }),
    emeraldCaliperMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.24,
      metalness: 0.64,
      emissive: 0x059669,
      emissiveIntensity: 0.48,
    }),
    cyanBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.2,
      metalness: 0.36,
      emissive: 0x0284c7,
      emissiveIntensity: 0.62,
    }),
    slateSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.38,
      metalness: 0.7,
    }),
    walnutCrateMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: walnutMaps.map,
      bumpMap: walnutMaps.bumpMap,
      bumpScale: 0.022,
      roughness: 0.64,
      metalness: 0.06,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.18,
      metalness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.62,
      thickness: isSoftwareGl ? 0 : 0.28,
      transparent: true,
      opacity: isSoftwareGl ? 0.44 : 0.82,
      depthWrite: false,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x111a2c,
      roughness: 0.48,
      metalness: 0.56,
    }),
    parchmentMat: new THREE.MeshStandardMaterial({
      color: 0xf7f2e4,
      roughness: 0.82,
      metalness: 0.02,
    }),
  };
}

export function alignBeamBetween(
  mesh: THREE.Object3D,
  start: THREE.Vector3,
  end: THREE.Vector3
): number {
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  if (len < 0.0001) return 0;
  mesh.position.copy(start).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.normalize()
  );
  mesh.scale.set(1, len, 1);
  return len;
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
  height = 0.64
): THREE.Group {
  const group = new THREE.Group();

  // Anodized metal bezel housing
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.1, height + 0.08, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.36,
      metalness: 0.78,
    })
  );
  bezel.position.z = -0.045;
  group.add(bezel);

  // Corner brass rivets
  const rivetMat = new THREE.MeshStandardMaterial({
    color: 0xd9a433,
    roughness: 0.25,
    metalness: 0.88,
  });
  const rivetGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10);
  rivetGeo.rotateX(Math.PI / 2);
  for (const rx of [-width / 2 - 0.01, width / 2 + 0.01]) {
    for (const ry of [-height / 2, height / 2]) {
      const r = new THREE.Mesh(rivetGeo, rivetMat);
      r.position.set(rx, ry, 0.004);
      group.add(r);
    }
  }

  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 752, 176);
    ctx.fillStyle = accentHex;
    ctx.fillRect(22, 24, 12, 144);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText(title, 54, 82, 684);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 28px ui-monospace, monospace';
    ctx.fillText(subtitle, 54, 142, 684);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  track.push(tex);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      roughness: 0.34,
      metalness: 0.1,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.28,
    })
  );
  face.position.z = 0.002;
  group.add(face);
  return group;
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
    new THREE.BoxGeometry(width, 6.4, 0.28),
    palette.wallConcreteMat
  );
  backWall.position.set(0, 3.2, -depth / 2 + 0.14);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count outside ±2.8 keeps the center top banner plaque 100% unobstructed
  const pilasterXs = [-8.2, -5.8, -3.4, 3.4, 5.8, 8.2].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 6.4, 0.38),
      palette.castIronMat
    );
    pil.position.set(px, 3.2, -depth / 2 + 0.26);
    env.add(pil);

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.22, 0.48),
      palette.goldBrassMat
    );
    cap.position.set(px, 5.55, -depth / 2 + 0.3);
    env.add(cap);
  }

  // Overhead steel foundry gantry beam + symmetric side pendant foundry lamps (leaving center banner clear)
  const overheadBeam = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.28, 0.36),
    palette.slateSteelMat
  );
  overheadBeam.position.set(0, 5.82, -depth / 2 + 0.56);
  env.add(overheadBeam);

  const lampXs = [-4.8, 4.8].filter((x) => Math.abs(x) < width / 2 - 1.4);
  for (const lx of lampXs) {
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.22, 16, 1, true),
      palette.castIronMat
    );
    shade.position.set(lx, 5.45, -depth / 2 + 0.85);
    env.add(shade);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      palette.amberWaxMat
    );
    bulb.position.set(lx, 5.36, -depth / 2 + 0.85);
    env.add(bulb);
  }

  // Floor assembly-line steel channel track
  const beltTrack = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.2, 0.04, 2.2),
    palette.conveyorBeltMat
  );
  beltTrack.position.set(0, 0.02, 0.2);
  env.add(beltTrack);

  for (const tz of [-0.94, 1.34]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(width - 2.1, 0.06, 0.09),
      palette.goldBrassMat
    );
    rail.position.set(0, 0.03, tz);
    env.add(rail);
  }

  // Rear header plaque mounted proud of the back wall between the ±3.4 pilasters
  const plaque = createFoundryPlaque(
    bannerTitle,
    bannerSub,
    '#f59e0b',
    track,
    5.4,
    0.72
  );
  plaque.position.set(0, 5.05, -depth / 2 + 0.44);
  env.add(plaque);

  return env;
}

export function buildSculptedGear(
  radius: number,
  thickness: number,
  teeth: number,
  mat: THREE.Material,
  hubMat: THREE.Material
): THREE.Group {
  const gear = new THREE.Group();

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.78, radius * 0.18, 10, 24),
    mat
  );
  rim.rotation.x = Math.PI / 2;
  gear.add(rim);

  const web = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.76, radius * 0.76, thickness * 0.65, 20),
    mat
  );
  gear.add(web);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.3, thickness * 1.45, 16),
    hubMat
  );
  gear.add(hub);

  const toothW = (Math.PI * 2 * radius) / (teeth * 2.1);
  const toothGeo = new THREE.BoxGeometry(toothW, thickness, radius * 0.28);
  for (let i = 0; i < teeth; i++) {
    const angle = (i / teeth) * Math.PI * 2;
    const tooth = new THREE.Mesh(toothGeo, mat);
    tooth.position.set(
      Math.cos(angle) * (radius * 0.94),
      0,
      Math.sin(angle) * (radius * 0.94)
    );
    tooth.rotation.y = -angle + Math.PI / 2;
    gear.add(tooth);
  }
  return gear;
}

export function buildGoldWaxCrest(
  palette: FoundryPbrPalette,
  radius = 0.28
): THREE.Group {
  const crest = new THREE.Group();

  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.08, 0.06, 20),
    palette.amberWaxMat
  );
  crest.add(baseDisc);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.84, radius * 0.14, 10, 20),
    palette.goldBrassMat
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.035;
  crest.add(rim);

  const crownCore = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.42, radius * 0.5, 0.05, 6),
    palette.goldBrassMat
  );
  crownCore.position.y = 0.04;
  crest.add(crownCore);

  return crest;
}

export interface BlueprintPlateRig {
  group: THREE.Group;
  crimsonGear: THREE.Group | null;
}

export function buildCopperBlueprintPlate(
  palette: FoundryPbrPalette,
  infected: boolean,
  track?: THREE.Texture[],
  opts?: { withWaxCrest?: boolean; plateLabel?: string }
): THREE.Group {
  const plate = new THREE.Group();

  // Beveled brass backing cradle
  const border = new THREE.Mesh(
    new THREE.BoxGeometry(1.74, 0.09, 1.26),
    palette.goldBrassMat
  );
  border.position.y = 0.045;
  border.castShadow = true;
  plate.add(border);

  // Etched copper slab
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.12, 1.14),
    palette.copperPlateMat
  );
  base.position.y = 0.09;
  base.castShadow = true;
  plate.add(base);

  // Corner brass alignment pins
  const pinGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.16, 10);
  for (const px of [-0.74, 0.74]) {
    for (const pz of [-0.49, 0.49]) {
      const pin = new THREE.Mesh(pinGeo, palette.goldBrassMat);
      pin.position.set(px, 0.1, pz);
      plate.add(pin);
    }
  }

  // Engraved copper face diagram
  if (track) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 352;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = infected ? '#7c2d12' : '#9a4a12';
      ctx.fillRect(0, 0, 512, 352);
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 6;
      ctx.strokeRect(12, 12, 488, 328);

      // Etched MSIL blueprint grooves
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
      ctx.lineWidth = 3;
      for (let row = 0; row < 5; row++) {
        const y = 74 + row * 48;
        ctx.beginPath();
        ctx.moveTo(32, y);
        ctx.lineTo(infected ? 280 : 464, y);
        ctx.stroke();
      }
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 26px ui-monospace, monospace';
      ctx.fillText(
        opts?.plateLabel ??
          (infected ? 'OrionImprovement.Initialize()' : 'InventoryManager.cs'),
        28,
        48,
        456
      );
      ctx.fillStyle = infected ? '#fda4af' : '#86efac';
      ctx.font = 'bold 22px ui-monospace, monospace';
      ctx.fillText(
        infected ? 'TROJAN MSIL · +64 KB HOOK' : 'CLEAN GIT · RefreshInternal()',
        28,
        322,
        456
      );
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    track.push(tex);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 1.08),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.32,
        metalness: 0.58,
      })
    );
    face.rotation.x = -Math.PI / 2;
    face.position.y = 0.155;
    plate.add(face);
  }

  // Physical raised engraving bars
  for (let i = 0; i < 4; i++) {
    const trace = new THREE.Mesh(
      new THREE.BoxGeometry(infected ? 0.72 : 1.24, 0.032, 0.055),
      palette.slateSteelMat
    );
    trace.position.set(infected ? -0.3 : 0, 0.165, -0.32 + i * 0.21);
    plate.add(trace);
  }

  if (infected) {
    const gear = buildSculptedGear(
      0.3,
      0.085,
      10,
      palette.crimsonHookMat,
      palette.goldBrassMat
    );
    gear.name = 'crimsonHookGear';
    gear.position.set(0.4, 0.2, 0.08);
    plate.add(gear);

    const guardRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.024, 10, 24),
      palette.crimsonHookMat
    );
    guardRing.rotation.x = Math.PI / 2;
    guardRing.position.set(0.4, 0.19, 0.08);
    plate.add(guardRing);
  }

  if (opts?.withWaxCrest) {
    const waxCrest = buildGoldWaxCrest(palette, 0.24);
    waxCrest.position.set(-0.46, 0.18, -0.26);
    plate.add(waxCrest);
  }

  return plate;
}

export interface ConveyorAssemblyRig {
  group: THREE.Group;
  slats: THREE.Mesh[];
  rollers: THREE.Mesh[];
  length: number;
}

export function buildConveyorAssembly(
  palette: FoundryPbrPalette,
  track: THREE.Texture[],
  length = 8.4,
  width = 1.9
): ConveyorAssemblyRig {
  const group = new THREE.Group();
  group.add(createContactShadow(length * 0.52, width * 0.68, track, 0.44));

  // Tapered cast-iron support legs
  const legCount = Math.max(2, Math.round(length / 2.6) + 1);
  for (let i = 0; i < legCount; i++) {
    const lx = -length / 2 + 0.55 + (i / (legCount - 1)) * (length - 1.1);
    for (const lz of [-width / 2 + 0.18, width / 2 - 0.18]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.72, 0.18),
        palette.castIronMat
      );
      leg.position.set(lx, 0.36, lz);
      leg.castShadow = true;
      group.add(leg);

      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.06, 0.28),
        palette.slateSteelMat
      );
      foot.position.set(lx, 0.03, lz);
      group.add(foot);
    }
    const crossBrace = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.1, width - 0.36),
      palette.slateSteelMat
    );
    crossBrace.position.set(lx, 0.28, 0);
    group.add(crossBrace);
  }

  // Side chassis rails with brass trim
  for (const rz of [-width / 2, width / 2]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.22, 0.14),
      palette.castIronMat
    );
    rail.position.set(0, 0.76, rz);
    rail.castShadow = true;
    group.add(rail);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(length - 0.16, 0.05, 0.16),
      palette.goldBrassMat
    );
    trim.position.set(0, 0.87, rz);
    group.add(trim);
  }

  // Belt surface
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(length - 0.24, 0.1, width - 0.16),
    palette.conveyorBeltMat
  );
  belt.position.set(0, 0.78, 0);
  belt.receiveShadow = true;
  group.add(belt);

  // Rotating end drive drums
  const rollers: THREE.Mesh[] = [];
  for (const ex of [-length / 2 + 0.12, length / 2 - 0.12]) {
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, width - 0.12, 16),
      palette.goldBrassMat
    );
    drum.rotation.x = Math.PI / 2;
    drum.position.set(ex, 0.75, 0);
    group.add(drum);
    rollers.push(drum);
  }

  // Animated conveyor cleats/slats
  const slats: THREE.Mesh[] = [];
  const slatCount = Math.max(8, Math.round(length * 1.4));
  const slatGeo = new THREE.BoxGeometry(0.08, 0.035, width - 0.28);
  for (let i = 0; i < slatCount; i++) {
    const slat = new THREE.Mesh(slatGeo, palette.slateSteelMat);
    slat.position.set(
      -length / 2 + 0.35 + (i / slatCount) * (length - 0.7),
      0.84,
      0
    );
    group.add(slat);
    slats.push(slat);
  }

  return { group, slats, rollers, length };
}

export function animateConveyorSlats(
  rig: ConveyorAssemblyRig,
  speed: number,
  elapsedSec: number
): void {
  const usable = rig.length - 0.7;
  const count = rig.slats.length;
  for (let i = 0; i < count; i++) {
    const frac = ((i / count) + elapsedSec * speed) % 1;
    const wrapped = frac < 0 ? frac + 1 : frac;
    rig.slats[i].position.x = -usable / 2 + wrapped * usable;
  }
  for (const drum of rig.rollers) {
    drum.rotation.y = elapsedSec * speed * 8;
  }
}

export interface FoundryGhostRig {
  group: THREE.Group;
  armPivot: THREE.Group;
  auraRing: THREE.Mesh;
}

export function buildFoundryGhostArm(
  palette: FoundryPbrPalette
): FoundryGhostRig {
  const group = new THREE.Group();

  // Spectral hooded torso silhouette floating behind the compiler rollers
  const cloak = new THREE.Mesh(
    new THREE.ConeGeometry(0.54, 1.38, 18),
    palette.ghostCrimsonMat
  );
  cloak.position.y = 0.72;
  group.add(cloak);

  const cowl = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 16),
    palette.ghostCrimsonMat
  );
  cowl.position.set(0, 1.44, 0.06);
  group.add(cowl);

  // Glowing spectral eyes (crimson telemetry dots)
  for (const ex of [-0.1, 0.1]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      palette.crimsonHookMat
    );
    eye.position.set(ex, 1.47, 0.31);
    group.add(eye);
  }

  // Floating etheric aura ring
  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.032, 10, 28),
    palette.ghostCrimsonMat
  );
  auraRing.rotation.x = Math.PI / 2;
  auraRing.position.y = 0.35;
  group.add(auraRing);

  // Articulated spectral swap arm reaching forward over the conveyor
  const armPivot = new THREE.Group();
  armPivot.position.set(0, 1.15, 0.16);

  const upperArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 0.85, 12),
    palette.ghostCrimsonMat
  );
  upperArm.rotation.x = Math.PI / 2.2;
  upperArm.position.set(0, -0.06, 0.42);
  armPivot.add(upperArm);

  const wrist = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 12, 12),
    palette.crimsonHookMat
  );
  wrist.position.set(0, -0.14, 0.86);
  armPivot.add(wrist);

  // Twin magnetic pincer prongs holding the rigged plate
  for (const px of [-0.34, 0.34]) {
    const prong = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.24, 0.36),
      palette.crimsonHookMat
    );
    prong.position.set(px, -0.22, 0.98);
    armPivot.add(prong);
  }

  group.add(armPivot);
  return { group, armPivot, auraRing };
}

export interface WaxSealPressRig {
  group: THREE.Group;
  ramGroup: THREE.Group;
  waxDisc: THREE.Mesh;
  pressGaugeNeedle: THREE.Mesh;
}

export function buildWaxSealPressMachine(
  palette: FoundryPbrPalette,
  track: THREE.Texture[],
  opts?: { headerTitle?: string; headerSub?: string }
): WaxSealPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.75, 1.35, track, 0.46));

  // Tiered cast-iron foundry anvil
  const anvilFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.22, 2.25),
    palette.slateSteelMat
  );
  anvilFoot.position.y = 0.11;
  group.add(anvilFoot);

  const anvil = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.46, 2.0),
    palette.castIronMat
  );
  anvil.position.y = 0.45;
  anvil.castShadow = true;
  anvil.receiveShadow = true;
  group.add(anvil);

  // Brass die bolster plate on top of anvil
  const bolster = new THREE.Mesh(
    new THREE.BoxGeometry(1.95, 0.08, 1.45),
    palette.goldBrassMat
  );
  bolster.position.y = 0.72;
  group.add(bolster);

  // Rear twin cast-iron columns + brass tie-rods (keeps front wide open!)
  for (const sx of [-1.1, 1.1]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 3.25, 0.38),
      palette.castIronMat
    );
    col.position.set(sx, 2.15, -0.74);
    col.castShadow = true;
    group.add(col);

    const tieRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 3.15, 12),
      palette.goldBrassMat
    );
    tieRod.position.set(sx * 0.78, 2.15, -0.52);
    group.add(tieRod);
  }

  // Heavy royal mint crown beam + pressure cylinder turret
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.52, 1.75),
    palette.castIronMat
  );
  crown.position.set(0, 3.68, -0.06);
  crown.castShadow = true;
  group.add(crown);

  const turret = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.64, 0.56, 20),
    palette.goldBrassMat
  );
  turret.position.set(0, 4.18, 0.04);
  group.add(turret);

  // Pressure dial mounted on right cheek of crown
  const gaugeRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.08, 18),
    palette.goldBrassMat
  );
  gaugeRing.rotation.x = Math.PI / 2;
  gaugeRing.position.set(1.12, 3.68, 0.85);
  group.add(gaugeRing);

  const gaugeFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.09, 18),
    palette.parchmentMat
  );
  gaugeFace.rotation.x = Math.PI / 2;
  gaugeFace.position.set(1.12, 3.68, 0.86);
  group.add(gaugeFace);

  const pressGaugeNeedle = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.14, 0.02),
    palette.crimsonHookMat
  );
  pressGaugeNeedle.position.set(1.12, 3.72, 0.92);
  group.add(pressGaugeNeedle);

  const header = createFoundryPlaque(
    opts?.headerTitle ?? 'ROYAL WAX-SEAL PRESS',
    opts?.headerSub ?? 'SOLARWINDS AUTHENTICODE',
    '#f59e0b',
    track,
    1.86,
    0.46
  );
  header.position.set(-0.14, 3.68, 0.87);
  group.add(header);

  // Hydraulic ram + engraved golden signet head
  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 2.7, 0.06);

  const piston = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 1.35, 18),
    palette.slateSteelMat
  );
  piston.position.y = 0.56;
  ramGroup.add(piston);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.16, 18),
    palette.goldBrassMat
  );
  collar.position.y = 0.08;
  ramGroup.add(collar);

  const dieHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.52, 0.32, 24),
    palette.goldBrassMat
  );
  dieHead.position.y = -0.14;
  ramGroup.add(dieHead);

  const stampTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.44, 0.08, 20),
    palette.amberWaxMat
  );
  stampTip.position.y = -0.32;
  ramGroup.add(stampTip);
  group.add(ramGroup);

  // Glowing embossed golden wax crest disc resting on bolster
  const waxDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.48, 0.08, 22),
    palette.amberWaxMat
  );
  waxDisc.position.set(0, 0.8, 0.06);
  group.add(waxDisc);

  return { group, ramGroup, waxDisc, pressGaugeNeedle };
}

export interface NavigationClockCrateRig {
  group: THREE.Group;
  cutawayDoor: THREE.Group;
  hiddenGear: THREE.Group;
  waxCrest: THREE.Group;
}

export function buildNavigationClockCrate(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): NavigationClockCrateRig {
  const group = new THREE.Group();

  // Hollow cutaway walnut crate walls (back, left, right, bottom, lid)
  const bottom = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.12, 1.34),
    palette.walnutCrateMat
  );
  bottom.position.y = 0.06;
  bottom.castShadow = true;
  group.add(bottom);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.18, 0.12),
    palette.walnutCrateMat
  );
  backWall.position.set(0, 0.65, -0.61);
  backWall.castShadow = true;
  group.add(backWall);

  for (const sx of [-0.72, 0.72]) {
    const side = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 1.18, 1.34),
      palette.walnutCrateMat
    );
    side.position.set(sx, 0.65, 0);
    side.castShadow = true;
    group.add(side);
  }

  // Top lid with brass straps
  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(1.64, 0.12, 1.42),
    palette.walnutCrateMat
  );
  lid.position.set(0, 1.28, 0);
  lid.castShadow = true;
  group.add(lid);

  for (const bx of [-0.62, 0.62]) {
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 1.34, 1.44),
      palette.goldBrassMat
    );
    strap.position.set(bx, 0.68, 0);
    group.add(strap);
  }

  // Authentic Golden Royal Wax Crest stamped right on top of lid
  const waxCrest = buildGoldWaxCrest(palette, 0.34);
  waxCrest.position.set(0, 1.38, 0.06);
  group.add(waxCrest);

  // Interior dark velvet chamber + glowing crimson backdoor clockwork gear
  const interiorBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1.04, 0.06),
    palette.darkChassisMat
  );
  interiorBack.position.set(0, 0.65, -0.52);
  group.add(interiorBack);

  const hiddenGear = buildSculptedGear(
    0.36,
    0.12,
    12,
    palette.crimsonHookMat,
    palette.goldBrassMat
  );
  hiddenGear.rotation.x = Math.PI / 2;
  hiddenGear.position.set(0, 0.66, -0.1);
  group.add(hiddenGear);

  // Secondary brass clockwork pinion meshed beside crimson gear
  const brassPinion = buildSculptedGear(
    0.2,
    0.1,
    8,
    palette.goldBrassMat,
    palette.castIronMat
  );
  brassPinion.rotation.x = Math.PI / 2;
  brassPinion.position.set(0.42, 0.42, -0.14);
  group.add(brassPinion);

  // Sliding front cutaway wall with authentic navigation clock face texture
  const cutawayDoor = new THREE.Group();
  cutawayDoor.position.set(0, 0.65, 0.62);

  const doorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 1.12, 0.1),
    palette.walnutCrateMat
  );
  cutawayDoor.add(doorPanel);

  // Brass ship-clock face on front of crate door
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 256, 256);
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.fillStyle = '#f8f5ec';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#ca8a04';
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128, 62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(176, 146);
    ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ORION DLL', 128, 198);
  }
  const clockTex = new THREE.CanvasTexture(c);
  clockTex.colorSpace = THREE.SRGBColorSpace;
  track.push(clockTex);

  const clockRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.42, 0.08, 22),
    palette.goldBrassMat
  );
  clockRim.rotation.x = Math.PI / 2;
  clockRim.position.z = 0.06;
  cutawayDoor.add(clockRim);

  const clockDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.35, 22),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: clockTex,
      roughness: 0.32,
      metalness: 0.1,
    })
  );
  clockDial.position.z = 0.105;
  cutawayDoor.add(clockDial);

  group.add(cutawayDoor);

  return { group, cutawayDoor, hiddenGear, waxCrest };
}

export interface CityGateCheckpointRig {
  group: THREE.Group;
  barrierPivot: THREE.Group;
  statusLamp: THREE.Mesh;
}

export function buildCityGateCheckpoint(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): CityGateCheckpointRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.4, 1.15, track, 0.42));

  // Security scanner arch pillars
  for (const gz of [-0.96, 0.96]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 2.75, 0.36),
      palette.slateSteelMat
    );
    post.position.set(0, 1.38, gz);
    post.castShadow = true;
    group.add(post);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.42),
      palette.goldBrassMat
    );
    trim.position.set(0, 2.75, gz);
    group.add(trim);
  }

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.36, 2.38),
    palette.castIronMat
  );
  lintel.position.set(0, 2.94, 0);
  group.add(lintel);

  const statusLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    palette.emeraldCaliperMat
  );
  statusLamp.position.set(0, 3.26, 0);
  group.add(statusLamp);

  // Lifting checkpoint barrier arm on front stanchion
  const barrierPivot = new THREE.Group();
  barrierPivot.position.set(-0.22, 1.32, 0.88);

  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.1, 1.72),
    palette.amberWaxMat
  );
  arm.position.set(0, 0, -0.82);
  barrierPivot.add(arm);

  for (let i = 0; i < 4; i++) {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.11, 0.18),
      palette.darkChassisMat
    );
    stripe.position.set(0, 0, -0.24 - i * 0.4);
    barrierPivot.add(stripe);
  }
  group.add(barrierPivot);

  return { group, barrierPivot, statusLamp };
}

export interface FourteenDaySandTimerRig {
  group: THREE.Group;
  upperSand: THREE.Mesh;
  lowerSand: THREE.Mesh;
  shutterDoor: THREE.Mesh;
  watchmanNeedle: THREE.Group;
  dayHand: THREE.Group;
}

export function buildFourteenDaySandTimer(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): FourteenDaySandTimerRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.3, track, 0.44));

  // Ornate cast-iron & brass cabinet pedestal
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.05, 1.95),
    palette.castIronMat
  );
  base.position.y = 0.525;
  base.castShadow = true;
  group.add(base);

  const topDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.62, 0.1, 2.06),
    palette.goldBrassMat
  );
  topDeck.position.y = 1.08;
  group.add(topDeck);

  // Hourglass frame (left side of pedestal, x = -0.35)
  const hgGroup = new THREE.Group();
  hgGroup.position.set(-0.35, 1.14, 0.05);

  const hgBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.68, 0.14, 22),
    palette.goldBrassMat
  );
  hgBase.position.y = 0.07;
  hgGroup.add(hgBase);

  const hgCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.62, 0.14, 22),
    palette.goldBrassMat
  );
  hgCap.position.y = 1.98;
  hgGroup.add(hgCap);

  // 4 turned brass pillars
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1.86, 12),
      palette.goldBrassMat
    );
    pillar.position.set(Math.cos(a) * 0.5, 1.02, Math.sin(a) * 0.5);
    hgGroup.add(pillar);
  }

  // Sculpted LatheGeometry hourglass glass vessel
  const hgPoints = [
    new THREE.Vector2(0.02, 0.12),
    new THREE.Vector2(0.44, 0.16),
    new THREE.Vector2(0.42, 0.48),
    new THREE.Vector2(0.14, 0.88),
    new THREE.Vector2(0.06, 1.02),
    new THREE.Vector2(0.14, 1.16),
    new THREE.Vector2(0.42, 1.56),
    new THREE.Vector2(0.44, 1.88),
    new THREE.Vector2(0.02, 1.92),
  ];
  const glassBulb = new THREE.Mesh(
    new THREE.LatheGeometry(hgPoints, 24),
    palette.frostedGlassMat
  );
  hgGroup.add(glassBulb);

  // Draining upper sand + rising lower sand mound
  const upperSand = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.52, 18),
    palette.amberWaxMat
  );
  upperSand.rotation.x = Math.PI;
  upperSand.position.y = 1.38;
  hgGroup.add(upperSand);

  const lowerSand = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.54, 18),
    palette.amberWaxMat
  );
  lowerSand.position.y = 0.4;
  hgGroup.add(lowerSand);

  group.add(hgGroup);

  // Side-mounted FNV-1a Watchman Checklist Dial (right side of pedestal, x = 0.72)
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0.74, 2.02, 0.12);

  const dialRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.48, 0.18, 22),
    palette.goldBrassMat
  );
  dialRim.rotation.x = Math.PI / 2;
  dialGroup.add(dialRim);

  const dc = document.createElement('canvas');
  dc.width = 256;
  dc.height = 256;
  const dctx = dc.getContext('2d');
  if (dctx) {
    dctx.fillStyle = '#0b1220';
    dctx.fillRect(0, 0, 256, 256);
    dctx.strokeStyle = '#38bdf8';
    dctx.lineWidth = 8;
    dctx.beginPath();
    dctx.arc(128, 128, 110, 0, Math.PI * 2);
    dctx.stroke();
    dctx.fillStyle = '#86efac';
    dctx.font = 'bold 26px ui-monospace, monospace';
    dctx.textAlign = 'center';
    dctx.fillText('FNV-1a', 128, 86);
    dctx.fillStyle = '#fde68a';
    dctx.font = 'bold 22px ui-monospace, monospace';
    dctx.fillText('14 DAYS', 128, 178);
    for (let t = 0; t < 14; t++) {
      const a = (t / 14) * Math.PI * 2 - Math.PI / 2;
      dctx.fillStyle = t >= 11 ? '#f43f5e' : '#38bdf8';
      dctx.beginPath();
      dctx.arc(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92, 5, 0, Math.PI * 2);
      dctx.fill();
    }
  }
  const dialTex = new THREE.CanvasTexture(dc);
  dialTex.colorSpace = THREE.SRGBColorSpace;
  track.push(dialTex);

  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.41, 22),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: dialTex,
      roughness: 0.35,
      emissive: 0xffffff,
      emissiveMap: dialTex,
      emissiveIntensity: 0.22,
    })
  );
  dialFace.position.z = 0.098;
  dialGroup.add(dialFace);

  const watchmanNeedle = new THREE.Group();
  watchmanNeedle.position.z = 0.12;
  const nBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.32, 0.03),
    palette.amberWaxMat
  );
  nBar.position.y = 0.12;
  watchmanNeedle.add(nBar);
  dialGroup.add(watchmanNeedle);

  const dayHand = watchmanNeedle;
  group.add(dialGroup);

  // Retractable Frosted Glass Dormancy Shutter framing the front
  for (const fx of [-1.14, 1.14]) {
    const trackRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 2.25, 0.14),
      palette.slateSteelMat
    );
    trackRail.position.set(fx, 2.2, 0.88);
    group.add(trackRail);
  }

  const shutterDoor = new THREE.Mesh(
    new THREE.BoxGeometry(2.18, 1.75, 0.09),
    palette.frostedGlassMat
  );
  shutterDoor.position.set(0, 2.02, 0.88);
  group.add(shutterDoor);

  return { group, upperSand, lowerSand, shutterDoor, watchmanNeedle, dayHand };
}

export interface RooftopRadioSpireRig {
  group: THREE.Group;
  shutterDoor: THREE.Mesh;
  emitterOrb: THREE.Mesh;
  waveRings: THREE.Mesh[];
  emitterWorldOffset: THREE.Vector3;
}

export function buildRooftopRadioSpire(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): RooftopRadioSpireRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.3, track, 0.44));

  // Customer Hall Orion Monitoring Server Chassis
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 1.85, 1.7),
    palette.slateSteelMat
  );
  chassis.position.y = 0.925;
  chassis.castShadow = true;
  group.add(chassis);

  // Dark recessed server rack bay on front
  const bay = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.15, 0.1),
    palette.darkChassisMat
  );
  bay.position.set(0, 0.98, 0.82);
  group.add(bay);

  // Rack blade LED bars inside bay
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.14, 0.06),
      palette.castIronMat
    );
    blade.position.set(0, 0.62 + i * 0.24, 0.87);
    group.add(blade);
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.05, 0.04),
      i === 2 ? palette.crimsonHookMat : palette.cyanBeaconMat
    );
    led.position.set(-0.56, 0.62 + i * 0.24, 0.91);
    group.add(led);
  }

  // Frosted front shutter
  const shutterDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.82, 1.18, 0.08),
    palette.frostedGlassMat
  );
  shutterDoor.position.set(0, 0.98, 0.94);
  group.add(shutterDoor);

  // Rooftop brass plinth
  const roofDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.12, 1.8),
    palette.goldBrassMat
  );
  roofDeck.position.y = 1.9;
  group.add(roofDeck);

  // Tapered lattice radio dispatch spire (4 corner struts + cross rings)
  const spireBaseY = 1.96;
  const spireH = 1.75;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.05, spireH, 8),
      palette.castIronMat
    );
    strut.position.set(Math.cos(a) * 0.26, spireBaseY + spireH * 0.5, Math.sin(a) * 0.26);
    strut.rotation.z = Math.cos(a) * 0.14;
    strut.rotation.x = -Math.sin(a) * 0.14;
    group.add(strut);
  }

  for (const ry of [2.35, 2.85, 3.35]) {
    const rSize = 0.42 - (ry - 2.35) * 0.18;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rSize, 0.025, 8, 16),
      palette.goldBrassMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    group.add(ring);
  }

  // Center RF mast + cross dipoles
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.065, 2.05, 12),
    palette.slateSteelMat
  );
  mast.position.y = 2.98;
  group.add(mast);

  for (const dy of [3.2, 3.55]) {
    const dipole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.95, 8),
      palette.goldBrassMat
    );
    dipole.rotation.z = Math.PI / 2;
    dipole.position.y = dy;
    group.add(dipole);
  }

  const emitterOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 18, 18),
    palette.cyanBeaconMat
  );
  emitterOrb.position.set(0, 4.02, 0);
  group.add(emitterOrb);

  // 3 concentric expanding pulse rings
  const waveRings: THREE.Mesh[] = [];
  const ringMats = [
    palette.cyanBeaconMat,
    palette.cyanBeaconMat,
    palette.crimsonHookMat,
  ];
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.55 + i * 0.24, 0.036, 10, 32),
      ringMats[i]
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 4.02, 0);
    group.add(ring);
    waveRings.push(ring);
  }

  return {
    group,
    shutterDoor,
    emitterOrb,
    waveRings,
    emitterWorldOffset: new THREE.Vector3(0, 4.02, 0),
  };
}

export interface DgaRelayDishRig {
  group: THREE.Group;
  dishAssembly: THREE.Group;
  feedTipOffset: THREE.Vector3;
}

export function buildDgaRelayDish(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): DgaRelayDishRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.5, 1.25, track, 0.44));

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.25, 1.65),
    palette.castIronMat
  );
  plinth.position.y = 0.625;
  plinth.castShadow = true;
  group.add(plinth);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.56, 0.42, 18),
    palette.slateSteelMat
  );
  collar.position.y = 1.46;
  group.add(collar);

  // Azimuth-elevation dish assembly tilted toward -X (the Orion radio spire)
  const dishAssembly = new THREE.Group();
  dishAssembly.position.set(0, 2.38, 0);
  dishAssembly.rotation.z = 0.92;

  // True parabolic LatheGeometry dish bowl
  const bowlPts = [
    new THREE.Vector2(0.02, 0),
    new THREE.Vector2(0.28, 0.04),
    new THREE.Vector2(0.58, 0.16),
    new THREE.Vector2(0.86, 0.34),
    new THREE.Vector2(1.04, 0.5),
    new THREE.Vector2(0.98, 0.52),
    new THREE.Vector2(0.52, 0.2),
    new THREE.Vector2(0.02, 0.06),
  ];
  const bowl = new THREE.Mesh(
    new THREE.LatheGeometry(bowlPts, 28),
    palette.slateSteelMat
  );
  bowl.castShadow = true;
  dishAssembly.add(bowl);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.04, 10, 28),
    palette.goldBrassMat
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.51;
  dishAssembly.add(rim);

  // Tripod feed legs + glowing crimson LNB emitter tip
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.92, 8),
      palette.goldBrassMat
    );
    leg.position.set(Math.cos(a) * 0.4, 0.58, Math.sin(a) * 0.4);
    leg.rotation.z = Math.cos(a) * 0.44;
    leg.rotation.x = -Math.sin(a) * 0.44;
    dishAssembly.add(leg);
  }

  const lnbTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    palette.crimsonHookMat
  );
  lnbTip.position.y = 0.98;
  dishAssembly.add(lnbTip);

  group.add(dishAssembly);

  return {
    group,
    dishAssembly,
    feedTipOffset: new THREE.Vector3(-0.78, 2.98, 0),
  };
}

export interface AdfsSignetVaultRig {
  group: THREE.Group;
  vaultDoor: THREE.Mesh;
  signetStamp: THREE.Group;
  teardropOrb: THREE.Mesh;
}

export function buildAdfsSignetVault(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): AdfsSignetVaultRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.65, 1.35, track, 0.46));

  // Heavy armored federation vault body
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.24, 2.05),
    palette.slateSteelMat
  );
  plinth.position.y = 0.12;
  group.add(plinth);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 2.35, 1.85),
    palette.castIronMat
  );
  body.position.y = 1.42;
  body.castShadow = true;
  group.add(body);

  // Inner dark recessed vault alcove
  const alcove = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 1.65, 0.16),
    palette.darkChassisMat
  );
  alcove.position.set(0, 1.48, 0.86);
  group.add(alcove);

  // Brass vault pediment trim
  const pediment = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 0.18, 1.98),
    palette.goldBrassMat
  );
  pediment.position.y = 2.66;
  group.add(pediment);

  // Sliding frosted inspection vault door
  const vaultDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 1.72, 0.1),
    palette.frostedGlassMat
  );
  vaultDoor.position.set(0, 1.48, 0.98);
  group.add(vaultDoor);

  // Sculpted Brass Chief Signet Stamp (turned walnut handle + brass bell die)
  const signetStamp = new THREE.Group();
  signetStamp.position.set(0, 1.4, 0.35);

  const dieBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.42, 0.22, 22),
    palette.goldBrassMat
  );
  signetStamp.add(dieBase);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.045, 10, 20),
    palette.amberWaxMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.14;
  signetStamp.add(collar);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.18, 0.44, 16),
    palette.walnutCrateMat
  );
  stem.position.y = 0.36;
  signetStamp.add(stem);

  const pommel = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 16, 16),
    palette.walnutCrateMat
  );
  pommel.position.y = 0.64;
  signetStamp.add(pommel);

  group.add(signetStamp);

  // Glowing crimson TEARDROP memory loader orb hovering beside the vault
  const teardropOrb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 1),
    palette.crimsonHookMat
  );
  teardropOrb.position.set(-0.92, 2.35, 0.72);
  group.add(teardropOrb);

  return { group, vaultDoor, signetStamp, teardropOrb };
}

export interface ForgeryWorkbenchRig {
  group: THREE.Group;
  forgedPass: THREE.Group;
  pressLever: THREE.Group;
}

export function buildForgeryWorkbench(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): ForgeryWorkbenchRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.35, 1.05, track, 0.4));

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.16, 1.45),
    palette.darkChassisMat
  );
  table.position.y = 1.05;
  table.castShadow = true;
  group.add(table);

  for (const lx of [-0.9, 0.9]) {
    for (const lz of [-0.58, 0.58]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.04, 0.12),
        palette.castIronMat
      );
      leg.position.set(lx, 0.52, lz);
      group.add(leg);
    }
  }

  // Mini offline forgery stamp arm
  const post = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 1.15, 0.22),
    palette.slateSteelMat
  );
  post.position.set(0, 1.65, -0.45);
  group.add(post);

  const pressLever = new THREE.Group();
  pressLever.position.set(0, 2.1, -0.35);
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.14, 0.78),
    palette.crimsonHookMat
  );
  arm.position.set(0, 0, 0.36);
  pressLever.add(arm);
  const head = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.24, 0.2, 18),
    palette.goldBrassMat
  );
  head.position.set(0, -0.14, 0.68);
  pressLever.add(head);
  group.add(pressLever);

  // Sculpted Golden SAML Federation Pass Card
  const forgedPass = new THREE.Group();
  forgedPass.position.set(0, 1.32, 0.2);

  const cardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.82, 0.09),
    palette.goldBrassMat
  );
  forgedPass.add(cardFrame);

  const pc = document.createElement('canvas');
  pc.width = 512;
  pc.height = 300;
  const pctx = pc.getContext('2d');
  if (pctx) {
    pctx.fillStyle = '#1c1218';
    pctx.fillRect(0, 0, 512, 300);
    pctx.strokeStyle = '#f59e0b';
    pctx.lineWidth = 10;
    pctx.strokeRect(10, 10, 492, 280);
    pctx.fillStyle = '#fde68a';
    pctx.font = 'bold 34px ui-monospace, monospace';
    pctx.fillText('GOLDEN SAML PASS', 28, 72);
    pctx.fillStyle = '#fda4af';
    pctx.font = 'bold 24px ui-monospace, monospace';
    pctx.fillText('exec.admin@corp.example', 28, 128);
    pctx.fillStyle = '#7dd3fc';
    pctx.font = '600 22px ui-monospace, monospace';
    pctx.fillText('SAML2 · MFA BYPASSED', 28, 182);
    pctx.fillStyle = '#e2e8f0';
    pctx.font = '600 20px ui-monospace, monospace';
    pctx.fillText('Signed Offline · ADFS Key', 28, 240);
  }
  const passTex = new THREE.CanvasTexture(pc);
  passTex.colorSpace = THREE.SRGBColorSpace;
  track.push(passTex);

  const cardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.72),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: passTex,
      roughness: 0.3,
      emissive: 0xffffff,
      emissiveMap: passTex,
      emissiveIntensity: 0.28,
    })
  );
  cardFace.position.z = 0.052;
  forgedPass.add(cardFace);

  const seal = buildGoldWaxCrest(palette, 0.18);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0.42, -0.16, 0.06);
  forgedPass.add(seal);

  return { group, forgedPass, pressLever };
}

export interface CloudGateAndLedgerRig {
  group: THREE.Group;
  alarmBeacon: THREE.Mesh;
  auditorBeam: THREE.Mesh;
}

export function buildCloudReadingRoomGate(
  palette: FoundryPbrPalette,
  track: THREE.Texture[]
): CloudGateAndLedgerRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.85, 1.4, track, 0.44));

  const gateBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.42, 2.05),
    palette.slateSteelMat
  );
  gateBase.position.y = 0.21;
  group.add(gateBase);

  // Cloud Federation Portal Pillars + Luminous Cyan Arch
  for (const px of [-1.1, 1.1]) {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 2.65, 0.38),
      palette.castIronMat
    );
    pillar.position.set(px, 1.72, -0.35);
    pillar.castShadow = true;
    group.add(pillar);
  }

  const archTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 0.36, 0.62),
    palette.cyanBeaconMat
  );
  archTop.position.set(0, 3.12, -0.35);
  group.add(archTop);

  // Translucent cloud reading-room portal membrane
  const portalScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.86, 2.52),
    palette.frostedGlassMat
  );
  portalScreen.position.set(0, 1.7, -0.35);
  group.add(portalScreen);

  // Front-Gate Empty Ledger Podium (AD FS Event ID 1200 = ZERO RECORDS)
  const podium = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.92, 0.72),
    palette.walnutCrateMat
  );
  podium.position.set(0, 0.88, 0.56);
  group.add(podium);

  const lc = document.createElement('canvas');
  lc.width = 512;
  lc.height = 256;
  const lctx = lc.getContext('2d');
  if (lctx) {
    lctx.fillStyle = '#f7f2e4';
    lctx.fillRect(0, 0, 512, 256);
    lctx.strokeStyle = '#92400e';
    lctx.lineWidth = 6;
    lctx.strokeRect(10, 10, 492, 236);
    lctx.fillStyle = '#0f172a';
    lctx.font = 'bold 28px ui-monospace, monospace';
    lctx.fillText('AD FS FRONT-GATE LEDGER', 32, 58);
    lctx.fillStyle = '#475569';
    lctx.font = '600 22px ui-monospace, monospace';
    lctx.fillText('Event ID 1200 Token Stubs:', 32, 108);
    lctx.fillStyle = '#dc2626';
    lctx.font = 'bold 34px ui-monospace, monospace';
    lctx.fillText('ZERO RECORDS FOUND', 32, 174);
    lctx.fillStyle = '#059669';
    lctx.font = 'bold 22px ui-monospace, monospace';
    lctx.fillText('KQL LEFT-ANTI: ORPHAN SAML!', 32, 222);
  }
  const ledgerTex = new THREE.CanvasTexture(lc);
  ledgerTex.colorSpace = THREE.SRGBColorSpace;
  track.push(ledgerTex);

  const openBook = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.08, 0.62),
    palette.parchmentMat
  );
  openBook.position.set(0, 1.38, 0.56);
  openBook.rotation.x = 0.28;
  group.add(openBook);

  const ledgerPage = new THREE.Mesh(
    new THREE.PlaneGeometry(1.22, 0.58),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: ledgerTex,
      roughness: 0.55,
      emissive: 0xffffff,
      emissiveMap: ledgerTex,
      emissiveIntensity: 0.16,
    })
  );
  ledgerPage.rotation.x = -Math.PI / 2 + 0.28;
  ledgerPage.position.set(0, 1.43, 0.57);
  group.add(ledgerPage);

  // Emerald Reconciliation Auditor Beacon + vertical scan curtain
  const alarmBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 18),
    palette.emeraldCaliperMat
  );
  alarmBeacon.position.set(0, 3.58, -0.35);
  group.add(alarmBeacon);

  const auditorBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.55, 2.05, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  auditorBeam.position.set(0, 2.45, 0.42);
  group.add(auditorBeam);

  return { group, alarmBeacon, auditorBeam };
}

export interface EmeraldCaliperGantryRig {
  group: THREE.Group;
  carriage: THREE.Group;
  laserSheet: THREE.Mesh;
}

export function buildEmeraldCaliperGantry(
  palette: FoundryPbrPalette,
  spanWidth = 9.8
): EmeraldCaliperGantryRig {
  const group = new THREE.Group();

  // Rear-cantilevered steel bridge rail + twin rear stanchions
  for (const rx of [-spanWidth / 2 + 0.25, spanWidth / 2 - 0.25]) {
    const stanchion = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 4.45, 0.34),
      palette.castIronMat
    );
    stanchion.position.set(rx, 2.225, -1.22);
    group.add(stanchion);
  }

  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(spanWidth, 0.26, 0.34),
    palette.slateSteelMat
  );
  rail.position.set(0, 4.42, -1.22);
  group.add(rail);

  const guideBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, spanWidth - 0.5, 12),
    palette.goldBrassMat
  );
  guideBar.rotation.z = Math.PI / 2;
  guideBar.position.set(0, 4.24, -1.04);
  group.add(guideBar);

  // Sliding emerald verification caliper carriage
  const carriage = new THREE.Group();
  carriage.position.set(0, 4.24, 0.2);

  const cantileverArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.24, 1.56),
    palette.goldBrassMat
  );
  cantileverArm.position.set(0, 0.14, -0.68);
  carriage.add(cantileverArm);

  const caliperBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.3, 0.54),
    palette.emeraldCaliperMat
  );
  carriage.add(caliperBody);

  for (const jx of [-0.46, 0.46]) {
    const jaw = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.56, 0.34),
      palette.emeraldCaliperMat
    );
    jaw.position.set(jx, -0.32, 0);
    carriage.add(jaw);
  }

  const laserSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 3.1),
    new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  laserSheet.position.set(0, -1.75, 0);
  carriage.add(laserSheet);

  group.add(carriage);
  return { group, carriage, laserSheet };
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
