import * as THREE from 'three';

export interface WorkshopPbrPalette {
  labFloorMat: THREE.MeshStandardMaterial;
  labWallMat: THREE.MeshStandardMaterial;
  anodizedSteelMat: THREE.MeshStandardMaterial;
  conveyorBeltMat: THREE.MeshStandardMaterial;
  cyanXrayMat: THREE.MeshStandardMaterial;
  copperFuseMat: THREE.MeshStandardMaterial;
  brassJumperMat: THREE.MeshStandardMaterial;
  amberRwxMat: THREE.MeshStandardMaterial;
  crimsonThreatMat: THREE.MeshStandardMaterial;
  violetUvMat: THREE.MeshStandardMaterial;
  emeraldSafeMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createWorkshopFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#dce4ee';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#d2dce8' : '#e2e9f2';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.24)';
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

function createBrushedMetal(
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
      const y = (i * 17) % 256;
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

export function createWorkshopPbrPalette(track: THREE.Texture[]): WorkshopPbrPalette {
  const floorMaps = createWorkshopFloorMaps(track);
  const steelTex = createBrushedMetal('#475569', '#cbd5e1', track);
  const brassTex = createBrushedMetal('#ca8a04', '#fef08a', track);
  const copperTex = createBrushedMetal('#b45309', '#fed7aa', track);

  return {
    labFloorMat: new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.015,
      roughness: 0.44,
      metalness: 0.08,
    }),
    labWallMat: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.56,
      metalness: 0.06,
    }),
    anodizedSteelMat: new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.36,
      metalness: 0.78,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.76,
      metalness: 0.12,
    }),
    cyanXrayMat: new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.22,
      metalness: 0.36,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
    }),
    copperFuseMat: new THREE.MeshStandardMaterial({
      map: copperTex,
      color: 0xea580c,
      roughness: 0.28,
      metalness: 0.85,
      emissive: 0x9a3412,
      emissiveIntensity: 0.26,
    }),
    brassJumperMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xeab308,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.32,
    }),
    amberRwxMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.42,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
    }),
    crimsonThreatMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.28,
      metalness: 0.48,
      emissive: 0xbe123c,
      emissiveIntensity: 0.52,
    }),
    violetUvMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.24,
      metalness: 0.44,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.65,
    }),
    emeraldSafeMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.26,
      metalness: 0.62,
      emissive: 0x059669,
      emissiveIntensity: 0.5,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.05,
      transmission: 0.65,
      thickness: 0.32,
      transparent: true,
      opacity: 0.82,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.5,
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

export function createWorkshopPlaque(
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

export function buildWorkshopEnvironment(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  bannerTitle = 'X-RAY INSPECTION & ZERO-FLOOR WORKSHOP',
  bannerSub = 'AMSISCANBUFFER 6-PIN SWAP · REFLECTIVE RAM DRONE'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.labFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.2, 0.28),
    palette.labWallMat
  );
  backWall.position.set(0, 3.1, -depth / 2 + 0.14);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count keeps x=0 clear
  const pilasterXs = [-7.8, -4.8, -1.8, 1.8, 4.8, 7.8].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 6.2, 0.36),
      palette.anodizedSteelMat
    );
    pil.position.set(px, 3.1, -depth / 2 + 0.26);
    env.add(pil);
  }

  const overheadRail = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.26, 0.34),
    palette.anodizedSteelMat
  );
  overheadRail.position.set(0, 5.72, -depth / 2 + 0.55);
  env.add(overheadRail);

  const plaque = createWorkshopPlaque(
    bannerTitle,
    bannerSub,
    '#06b6d4',
    track,
    4.8,
    0.72
  );
  plaque.position.set(0, 5.12, -depth / 2 + 0.34);
  env.add(plaque);

  return env;
}

export function buildSixPinFuseBlock(
  palette: WorkshopPbrPalette,
  patched: boolean
): { group: THREE.Group; fuses: THREE.Mesh[]; jumper: THREE.Group } {
  const group = new THREE.Group();
  const socketBed = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.36, 0.95),
    palette.darkChassisMat
  );
  group.add(socketBed);

  const fuses: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const f = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.62, 14),
      palette.copperFuseMat
    );
    f.position.set(-0.78 + i * 0.312, 0.36, 0);
    f.visible = !patched;
    fuses.push(f);
    group.add(f);
  }

  const jumper = new THREE.Group();
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.22, 0.34),
    palette.brassJumperMat
  );
  bridge.position.y = 0.56;
  jumper.add(bridge);
  for (const px of [-0.74, 0.74]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.42, 12),
      palette.brassJumperMat
    );
    leg.position.set(px, 0.32, 0);
    jumper.add(leg);
  }
  jumper.visible = patched;
  group.add(jumper);

  return { group, fuses, jumper };
}

export function buildReflectiveHoverDrone(palette: WorkshopPbrPalette): THREE.Group {
  const drone = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 0),
    palette.crimsonThreatMat
  );
  drone.add(core);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.78, 0.065, 12, 28),
    palette.violetUvMat
  );
  ring.rotation.x = Math.PI / 2;
  drone.add(ring);

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.08, 0.14),
      palette.brassJumperMat
    );
    fin.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
    fin.rotation.y = -a;
    drone.add(fin);
  }

  return drone;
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
