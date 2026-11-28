import * as THREE from 'three';

export interface VaultPbrPalette {
  marbleFloorMat: THREE.MeshStandardMaterial;
  marbleWallMat: THREE.MeshStandardMaterial;
  vaultSteelMat: THREE.MeshStandardMaterial;
  brushedBrassMat: THREE.MeshStandardMaterial;
  mahoganyWoodMat: THREE.MeshStandardMaterial;
  crimsonXrayMat: THREE.MeshStandardMaterial;
  cyanPplMat: THREE.MeshStandardMaterial;
  violetBoothMat: THREE.MeshStandardMaterial;
  emeraldSecureMat: THREE.MeshStandardMaterial;
  paperNegativeMat: THREE.MeshStandardMaterial;
  kraftSleeveMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createMarbleFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const even = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = even ? '#e2e8f0' : '#cbd5e1';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.moveTo((i * 47) % 512, 0);
      ctx.bezierCurveTo(
        (i * 67 + 90) % 512,
        170,
        (i * 31 + 210) % 512,
        340,
        (i * 89) % 512,
        512
      );
      ctx.stroke();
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
    bctx.strokeStyle = '#686868';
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
  bumpMap.repeat.set(4, 3);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createBrushedMetalMap(
  baseHex: string,
  highlightHex: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = highlightHex;
    for (let i = 0; i < 140; i++) {
      ctx.globalAlpha = 0.09 + (i % 4) * 0.025;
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

export function createVaultPbrPalette(track: THREE.Texture[]): VaultPbrPalette {
  const floorMaps = createMarbleFloorMaps(track);
  const steelTex = createBrushedMetalMap('#475569', '#e2e8f0', track);
  const brassTex = createBrushedMetalMap('#ca8a04', '#fef08a', track);
  const woodTex = createBrushedMetalMap('#7c2d12', '#c2410c', track);

  return {
    marbleFloorMat: new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.015,
      roughness: 0.34,
      metalness: 0.06,
    }),
    marbleWallMat: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.54,
      metalness: 0.05,
    }),
    vaultSteelMat: new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.34,
      metalness: 0.82,
    }),
    brushedBrassMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xeab308,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.25,
    }),
    mahoganyWoodMat: new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.52,
      metalness: 0.08,
    }),
    crimsonXrayMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.26,
      metalness: 0.42,
      emissive: 0xbe123c,
      emissiveIntensity: 0.62,
    }),
    cyanPplMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.46,
      emissive: 0x0284c7,
      emissiveIntensity: 0.62,
    }),
    violetBoothMat: new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.24,
      metalness: 0.48,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.65,
    }),
    emeraldSecureMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.26,
      metalness: 0.52,
      emissive: 0x059669,
      emissiveIntensity: 0.5,
    }),
    paperNegativeMat: new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.58,
      metalness: 0.04,
    }),
    kraftSleeveMat: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.78,
      metalness: 0.05,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.14,
      metalness: 0.05,
      transmission: 0.66,
      thickness: 0.3,
      transparent: true,
      opacity: 0.84,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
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

export function createVaultPlaque(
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

export function buildVaultHallEnvironment(
  palette: VaultPbrPalette,
  track: THREE.Texture[],
  width = 18.5,
  depth = 11.5,
  bannerTitle = 'ARMORED MARBLE SAFE-DEPOSIT VAULT HALL',
  bannerSub = 'LSASS PID 684 · COMSVCS X-RAY CAMERA · SYSMON BOOTH'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.marbleFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.4, 0.3),
    palette.marbleWallMat
  );
  backWall.position.set(0, 3.2, -depth / 2 + 0.15);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count leaves x=0 clear
  const pilXs = [-8.2, -5.0, -1.9, 1.9, 5.0, 8.2].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilXs) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 6.4, 0.42),
      palette.vaultSteelMat
    );
    col.position.set(px, 3.2, -depth / 2 + 0.3);
    env.add(col);
  }

  const cornice = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, 0.3, 0.45),
    palette.brushedBrassMat
  );
  cornice.position.set(0, 6.05, -depth / 2 + 0.42);
  env.add(cornice);

  const banner = createVaultPlaque(
    bannerTitle,
    bannerSub,
    '#eab308',
    track,
    5.2,
    0.76
  );
  banner.position.set(0, 5.25, -depth / 2 + 0.38);
  env.add(banner);

  return env;
}

export function buildSafeDepositVault(palette: VaultPbrPalette): {
  group: THREE.Group;
  cutawayCover: THREE.Group;
  wheel: THREE.Group;
  drawerMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 3.6, 2.2),
    palette.vaultSteelMat
  );
  frame.position.y = 1.8;
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  // 6 golden credential safe-deposit drawers inside cutaway bay
  const drawerMat = palette.brushedBrassMat.clone();
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.68, 0.45),
        drawerMat
      );
      box.position.set(col === 0 ? -0.68 : 0.68, 0.9 + row * 0.9, 1.04);
      group.add(box);
    }
  }

  // Circular steel vault door & brass locking wheel mounted on hinged cutaway cover
  const cutawayCover = new THREE.Group();
  cutawayCover.position.set(0, 3.55, 1.18);

  const doorRim = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.38, 0.24, 28),
    palette.vaultSteelMat
  );
  doorRim.rotation.x = Math.PI / 2;
  doorRim.position.set(0, -1.75, 0.08);
  cutawayCover.add(doorRim);

  const wheel = new THREE.Group();
  wheel.position.set(0, -1.75, 0.26);
  const wheelRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.66, 0.08, 10, 24),
    palette.brushedBrassMat
  );
  wheel.add(wheelRing);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.3, 8),
      palette.brushedBrassMat
    );
    spoke.rotation.z = (i * Math.PI) / 4;
    wheel.add(spoke);
  }
  cutawayCover.add(wheel);
  group.add(cutawayCover);

  return { group, cutawayCover, wheel, drawerMat };
}

export function buildPhotographerCart(palette: VaultPbrPalette): {
  group: THREE.Group;
  irisRing: THREE.Mesh;
  xrayCone: THREE.Mesh;
  xrayConeMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  // Wheeled rolling base
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.24, 1.15),
    palette.mahoganyWoodMat
  );
  chassis.position.y = 0.34;
  chassis.castShadow = true;
  group.add(chassis);

  for (const [wx, wz] of [
    [-0.58, -0.42],
    [0.58, -0.42],
    [-0.58, 0.42],
    [0.58, 0.42],
  ]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.12, 14),
      palette.darkChassisMat
    );
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.18, wz);
    group.add(wheel);
  }

  // Brass tripod column
  const stand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.16, 1.65, 14),
    palette.brushedBrassMat
  );
  stand.position.y = 1.24;
  group.add(stand);

  // Camera housing
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.92, 0.95),
    palette.darkChassisMat
  );
  body.position.set(0, 2.25, 0);
  body.castShadow = true;
  group.add(body);

  // Brass barrel & adjustable 0x1010 aperture iris pointing +X toward vault
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.62, 18),
    palette.brushedBrassMat
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.84, 2.25, 0);
  group.add(barrel);

  const irisRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.06, 10, 24),
    palette.crimsonXrayMat
  );
  irisRing.rotation.y = Math.PI / 2;
  irisRing.position.set(1.16, 2.25, 0);
  group.add(irisRing);

  const xrayConeMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xe11d48,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.0,
    roughness: 0.2,
  });
  const xrayCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.15, 2.8, 22, 1, true),
    xrayConeMat
  );
  xrayCone.rotation.z = Math.PI / 2;
  xrayCone.position.set(2.55, 2.25, 0);
  group.add(xrayCone);

  return { group, irisRing, xrayCone, xrayConeMat };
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
