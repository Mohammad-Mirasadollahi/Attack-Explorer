import * as THREE from 'three';

export interface ReactorPbrPalette {
  concreteFloorMat: THREE.MeshStandardMaterial;
  turbineWallMat: THREE.MeshStandardMaterial;
  gunmetalMat: THREE.MeshStandardMaterial;
  hazardStripeMat: THREE.MeshStandardMaterial;
  brassWrenchMat: THREE.MeshStandardMaterial;
  sapphireBeaconMat: THREE.MeshStandardMaterial;
  darkBeaconMat: THREE.MeshStandardMaterial;
  crimsonSurgeMat: THREE.MeshStandardMaterial;
  emeraldShutterMat: THREE.MeshStandardMaterial;
  amberIndicatorMat: THREE.MeshStandardMaterial;
  steelConsoleMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
}

function createReactorFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#c0cad8' : '#d2dbe7';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.28)';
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
    bctx.strokeStyle = '#585858';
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

function createHazardStripeTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#1e293b';
    for (let x = -64; x < 320; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 64);
      ctx.lineTo(x + 22, 64);
      ctx.lineTo(x + 54, 0);
      ctx.lineTo(x + 32, 0);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  track.push(tex);
  return tex;
}

function createBrushedAlloy(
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
    for (let i = 0; i < 140; i++) {
      ctx.globalAlpha = 0.08 + (i % 4) * 0.025;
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

export function createReactorPbrPalette(track: THREE.Texture[]): ReactorPbrPalette {
  const floorMaps = createReactorFloorMaps(track);
  const hazardTex = createHazardStripeTexture(track);
  const gunmetalTex = createBrushedAlloy('#334155', '#94a3b8', track);
  const brassTex = createBrushedAlloy('#ca8a04', '#fef08a', track);

  return {
    concreteFloorMat: new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.016,
      roughness: 0.56,
      metalness: 0.08,
    }),
    turbineWallMat: new THREE.MeshStandardMaterial({
      color: 0xd8e0ea,
      roughness: 0.62,
      metalness: 0.06,
    }),
    gunmetalMat: new THREE.MeshStandardMaterial({
      map: gunmetalTex,
      roughness: 0.4,
      metalness: 0.78,
    }),
    hazardStripeMat: new THREE.MeshStandardMaterial({
      map: hazardTex,
      roughness: 0.48,
      metalness: 0.22,
    }),
    brassWrenchMat: new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.26,
    }),
    sapphireBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.35,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
    }),
    darkBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.3,
    }),
    crimsonSurgeMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.28,
      metalness: 0.48,
      emissive: 0xbe123c,
      emissiveIntensity: 0.55,
    }),
    emeraldShutterMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.28,
      metalness: 0.62,
      emissive: 0x059669,
      emissiveIntensity: 0.52,
    }),
    amberIndicatorMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.4,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
    }),
    steelConsoleMat: new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.44,
      metalness: 0.72,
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

export function createReactorPlaque(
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

export function buildReactorEnvironment(
  palette: ReactorPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  bannerTitle = 'POWER-PLANT RING 0 REACTOR PIT',
  bannerSub = 'PROCEXP152.SYS · IOCTL KILL LOOP · HVCI SHUTTER'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.concreteFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.2, 0.28),
    palette.turbineWallMat
  );
  backWall.position.set(0, 3.1, -depth / 2 + 0.14);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Even pilaster count keeping x=0 clear
  const pilasterXs = [-7.8, -4.8, -1.8, 1.8, 4.8, 7.8].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 6.2, 0.36),
      palette.gunmetalMat
    );
    pil.position.set(px, 3.1, -depth / 2 + 0.26);
    env.add(pil);
  }

  const hazardBand = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.0, 0.03, 0.46),
    palette.hazardStripeMat
  );
  hazardBand.position.set(0, 0.02, 2.35);
  env.add(hazardBand);

  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.28, 0.34),
    palette.gunmetalMat
  );
  beam.position.set(0, 5.72, -depth / 2 + 0.55);
  env.add(beam);

  const plaque = createReactorPlaque(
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

export function buildBrassEmergencyWrench(palette: ReactorPbrPalette): THREE.Group {
  const wrench = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.18, 0.22),
    palette.brassWrenchMat
  );
  shaft.castShadow = true;
  wrench.add(shaft);

  // C-jaw head
  const head = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.09, 10, 18, Math.PI * 1.45),
    palette.brassWrenchMat
  );
  head.rotation.z = Math.PI * 0.25;
  head.position.set(0.84, 0, 0);
  wrench.add(head);

  // Authentic old Microsoft factory stamp crest on handle
  const crest = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16),
    palette.emeraldShutterMat
  );
  crest.rotation.x = Math.PI / 2;
  crest.position.set(-0.46, 0, 0);
  wrench.add(crest);

  return wrench;
}

export interface WatchtowerRig {
  group: THREE.Group;
  beaconOrb: THREE.Mesh;
  breakerLever: THREE.Group;
  orbMat: THREE.MeshStandardMaterial;
}

export function buildSapphireWatchtower(
  palette: ReactorPbrPalette,
  track: THREE.Texture[]
): WatchtowerRig {
  const group = new THREE.Group();
  group.add(createContactShadow(0.95, 0.95, track, 0.38));

  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 2.5, 1.18),
    palette.steelConsoleMat
  );
  tower.position.y = 1.25;
  tower.castShadow = true;
  group.add(tower);

  const armorBelt = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.36, 1.32),
    palette.gunmetalMat
  );
  armorBelt.position.y = 1.65;
  group.add(armorBelt);

  const orbMat = palette.sapphireBeaconMat.clone();
  const beaconOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 16),
    orbMat
  );
  beaconOrb.position.set(0, 2.86, 0);
  group.add(beaconOrb);

  const breakerLever = new THREE.Group();
  breakerLever.position.set(0, 1.05, 0.62);
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.56, 0.14),
    palette.amberIndicatorMat
  );
  arm.position.y = 0.24;
  breakerLever.add(arm);
  group.add(breakerLever);

  return { group, beaconOrb, breakerLever, orbMat };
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
