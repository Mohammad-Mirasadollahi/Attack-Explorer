import * as THREE from 'three';

export interface DispatchPbrPalette {
  floorMat: THREE.MeshStandardMaterial;
  wallMat: THREE.MeshStandardMaterial;
  brassMat: THREE.MeshStandardMaterial;
  bronzeMat: THREE.MeshStandardMaterial;
  steelMat: THREE.MeshStandardMaterial;
  slateChassisMat: THREE.MeshStandardMaterial;
  indigoEnamelMat: THREE.MeshStandardMaterial;
  amberGlowMat: THREE.MeshStandardMaterial;
  crimsonGlowMat: THREE.MeshStandardMaterial;
  emeraldGlowMat: THREE.MeshStandardMaterial;
  skyGlowMat: THREE.MeshStandardMaterial;
  violetGlowMat: THREE.MeshStandardMaterial;
  glassMat: THREE.MeshPhysicalMaterial;
  parchmentMat: THREE.MeshStandardMaterial;
}

export interface DirectionalBeamRig {
  group: THREE.Group;
  beamMat: THREE.MeshStandardMaterial;
  headMat: THREE.MeshStandardMaterial;
  orbMat: THREE.MeshStandardMaterial;
  update: (timeSec: number, intensity: number, speed?: number) => void;
}

function createDispatchFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#182135';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#1f2a42' : '#25324e';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        // Subtle brass corner inlay rivet
        ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
        ctx.fillRect(x + 5, y + 5, 5, 5);
        ctx.fillRect(x + 54, y + 54, 4, 4);
      }
    }
    ctx.strokeStyle = 'rgba(10, 15, 28, 0.85)';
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
    bctx.fillStyle = '#d4d4d4';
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

function createDispatchWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#172138';
    ctx.fillRect(0, 0, 512, 340);
    for (let x = 0; x < 512; x += 128) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 14, 24, 100, 290);
      // Recessed telegraph bay rib
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 22, 34, 84, 270);
    }
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 340, 512, 10);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 350, 512, 4);
    ctx.fillStyle = '#1f2b42';
    ctx.fillRect(0, 354, 512, 158);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    for (let x = 16; x < 512; x += 128) {
      ctx.strokeRect(x, 372, 96, 120);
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
    for (let y = 0; y < 256; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? streakHex : 'rgba(255,255,255,0.06)';
      ctx.fillRect(0, y, 256, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

export function createBlueprintScrollTexture(
  title: string,
  lines: string[],
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0e294b';
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.2)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 384);
      ctx.stroke();
    }
    for (let y = 0; y <= 384; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, 492, 364);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(title, 26, 52);
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '600 20px ui-monospace, monospace';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 26, 104 + idx * 46);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createEnvelopeTexture(
  labelTop: string,
  labelBottom: string,
  accentHex: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 160;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, 248, 152);
    // Envelope flap triangle
    ctx.beginPath();
    ctx.moveTo(6, 6);
    ctx.lineTo(128, 72);
    ctx.lineTo(250, 6);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Stamp badge
    ctx.fillStyle = accentHex;
    ctx.fillRect(16, 86, 224, 54);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText(labelTop, 28, 110);
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText(labelBottom, 28, 132);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createGearGeometry(
  outerRadius: number,
  innerRadius: number,
  teeth: number,
  depth: number,
  holeRadius: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.68;
    const p0x = Math.cos(a0) * innerRadius;
    const p0y = Math.sin(a0) * innerRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * outerRadius, Math.sin(a1) * outerRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * innerRadius, Math.sin(a3) * innerRadius);
  }
  shape.closePath();

  if (holeRadius > 0.01) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function buildDirectionalBeamRig(
  start: THREE.Vector3,
  end: THREE.Vector3,
  colorHex: number,
  orbCount = 3,
  radius = 0.042
): DirectionalBeamRig {
  const group = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(end, start);
  const totalLen = Math.max(0.2, dir.length());
  const unit = dir.clone().normalize();
  const headLen = Math.min(0.42, totalLen * 0.22);
  const shaftLen = Math.max(0.08, totalLen - headLen);

  const up = new THREE.Vector3(0, 1, 0);
  const quat = new THREE.Quaternion().setFromUnitVectors(up, unit);

  const beamMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.1,
    transparent: true,
    opacity: 0.78,
  });

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, shaftLen, 10),
    beamMat
  );
  shaft.quaternion.copy(quat);
  shaft.position.copy(start).addScaledVector(unit, shaftLen * 0.5);
  group.add(shaft);

  const headMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 1.05,
    roughness: 0.2,
    metalness: 0.15,
    transparent: true,
    opacity: 0.92,
  });
  const head = new THREE.Mesh(
    new THREE.ConeGeometry(radius * 3.1, headLen, 12),
    headMat
  );
  head.quaternion.copy(quat);
  head.position.copy(start).addScaledVector(unit, shaftLen + headLen * 0.45);
  group.add(head);

  const orbMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: colorHex,
    emissiveIntensity: 1.5,
    roughness: 0.12,
    metalness: 0.05,
    transparent: true,
    opacity: 0.95,
  });
  const orbs: THREE.Mesh[] = [];
  const orbGeo = new THREE.SphereGeometry(radius * 2.25, 12, 10);
  for (let i = 0; i < orbCount; i++) {
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);
    orbs.push(orb);
  }

  return {
    group,
    beamMat,
    headMat,
    orbMat,
    update(timeSec, intensity, speed = 0.58) {
      const clamped = Math.max(0, Math.min(1, intensity));
      group.visible = clamped > 0.03;
      if (!group.visible) return;
      beamMat.opacity = 0.24 + clamped * 0.62;
      beamMat.emissiveIntensity = 0.35 + clamped * 0.95;
      headMat.opacity = 0.35 + clamped * 0.65;
      headMat.emissiveIntensity = 0.45 + clamped * 1.1;
      orbMat.opacity = 0.35 + clamped * 0.65;
      // Move orbs strictly forward from start -> end along unit vector
      for (let i = 0; i < orbs.length; i++) {
        const frac = (timeSec * speed + i / orbs.length) % 1;
        orbs[i].position.copy(start).addScaledVector(unit, frac * shaftLen);
        const pulse = 0.85 + Math.sin(frac * Math.PI) * 0.35;
        orbs[i].scale.setScalar(pulse);
      }
    },
  };
}

export function createDispatchPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): DispatchPbrPalette {
  const floor = createDispatchFloorMaps(track);
  const wall = createDispatchWallMaps(track);
  const brassTex = createBrushedMetalTexture('#e2a63b', 'rgba(255,243,199,0.22)', track);
  const steelTex = createBrushedMetalTexture('#a6b6c9', 'rgba(255,255,255,0.18)', track);
  const metalCap = isSoftwareGl ? 0.26 : 0.78;

  return {
    floorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floor.map,
      bumpMap: floor.bumpMap,
      bumpScale: 0.03,
      roughness: 0.7,
      metalness: 0.14,
    }),
    wallMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wall.map,
      bumpMap: wall.bumpMap,
      bumpScale: 0.025,
      roughness: 0.76,
      metalness: 0.1,
    }),
    brassMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.28,
      metalness: metalCap,
    }),
    bronzeMat: new THREE.MeshStandardMaterial({
      color: 0x8a5d3b,
      roughness: 0.46,
      metalness: isSoftwareGl ? 0.22 : 0.58,
    }),
    steelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.34,
      metalness: isSoftwareGl ? 0.22 : 0.72,
    }),
    slateChassisMat: new THREE.MeshStandardMaterial({
      color: 0x202d42,
      roughness: 0.62,
      metalness: 0.2,
    }),
    indigoEnamelMat: new THREE.MeshStandardMaterial({
      color: 0x273a60,
      roughness: 0.38,
      metalness: 0.24,
    }),
    amberGlowMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.68,
      roughness: 0.26,
      metalness: 0.15,
    }),
    crimsonGlowMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.74,
      roughness: 0.24,
      metalness: 0.15,
    }),
    emeraldGlowMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.7,
      roughness: 0.24,
      metalness: 0.12,
    }),
    skyGlowMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.68,
      roughness: 0.24,
      metalness: 0.14,
    }),
    violetGlowMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.68,
      roughness: 0.24,
      metalness: 0.14,
    }),
    glassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.1,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.3 : 0.24,
      transmission: isSoftwareGl ? 0 : 0.38,
    }),
    parchmentMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.82,
      metalness: 0.02,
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
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, 'rgba(3, 7, 18, 0.85)');
    grad.addColorStop(0.55, 'rgba(3, 7, 18, 0.36)');
    grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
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
      opacity,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.015;
  return mesh;
}

export function createDispatchPlaque(
  heading: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.2,
  height = 0.56
): THREE.Mesh {
  const aspect = width / Math.max(height, 0.2);
  const c = document.createElement('canvas');
  c.width = Math.min(1408, Math.max(512, Math.round(aspect * 140)));
  c.height = 140;
  const ctx = c.getContext('2d');
  if (ctx) {
    const w = c.width;
    ctx.fillStyle = '#0b1222';
    ctx.fillRect(0, 0, w, 140);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, 130);
    ctx.fillStyle = accentHex;
    ctx.fillRect(5, 5, 16, 130);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText(heading, 34, 58, w - 58);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 22px ui-monospace, monospace';
    ctx.fillText(subtitle, 34, 104, w - 58);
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

export function createDispatchTelemetryScreen(
  titleText: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 4.2,
  height = 1.9
): THREE.Group {
  const g = new THREE.Group();
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.22, height + 0.22, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x111c30, roughness: 0.42, metalness: 0.45 })
  );
  g.add(bezel);

  // Brass corner brackets
  const cornerGeo = new THREE.BoxGeometry(0.18, 0.18, 0.17);
  const cornerMat = new THREE.MeshStandardMaterial({ color: 0xd99b2e, roughness: 0.3, metalness: 0.5 });
  [
    [-width / 2 - 0.04, height / 2 + 0.04],
    [width / 2 + 0.04, height / 2 + 0.04],
    [-width / 2 - 0.04, -height / 2 - 0.04],
    [width / 2 + 0.04, -height / 2 - 0.04],
  ].forEach(([cx, cy]) => {
    const br = new THREE.Mesh(cornerGeo, cornerMat);
    br.position.set(cx, cy, 0);
    g.add(br);
  });

  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 360;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, 768, 360);
    ctx.fillStyle = '#111c33';
    ctx.fillRect(0, 0, 768, 58);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 14, 360);
    ctx.font = 'bold 25px ui-monospace, monospace';
    ctx.fillText(titleText, 28, 38);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 21px ui-monospace, monospace';
    lines.slice(0, 5).forEach((ln, idx) => {
      ctx.fillText(ln, 28, 108 + idx * 54);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  face.position.z = 0.078;
  g.add(face);
  return g;
}

export function buildDispatchHubEnvironment(
  palette: DispatchPbrPalette,
  track: THREE.Texture[],
  width: number,
  depth: number,
  bannerTitle: string,
  bannerSub: string,
  accentHex: string
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    palette.floorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  env.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 7.6, 0.36),
    palette.wallMat
  );
  backWall.position.set(0, 3.8, -depth / 2 + 0.18);
  env.add(backWall);

  // Overhead dual-rail brass dispatch gantry
  [-0.18, 0.18].forEach((dz) => {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, width - 2.4, 14),
      palette.brassMat
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 5.25, -depth / 2 + 0.95 + dz);
    env.add(rail);
  });

  // Architectural fluted side columns + brass capitals
  [-width / 2 + 1.2, width / 2 - 1.2].forEach((x) => {
    const col = new THREE.Group();
    col.position.set(x, 0, -depth / 2 + 0.68);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.92), palette.bronzeMat);
    base.position.y = 0.24;
    col.add(base);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 6.8, 16), palette.slateChassisMat);
    shaft.position.y = 3.6;
    col.add(shaft);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 18), palette.brassMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 5.25;
    col.add(collar);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.36, 0.86), palette.brassMat);
    cap.position.y = 7.12;
    col.add(cap);
    env.add(col);
  });

  // Overhead hall title fascia
  const fascia = createDispatchPlaque(bannerTitle, bannerSub, accentHex, track, 11.2, 1.05);
  fascia.position.set(0, 6.32, -depth / 2 + 0.44);
  env.add(fascia);

  return env;
}

export function buildClockworkScoutDrone(
  palette: DispatchPbrPalette,
  accentMat: THREE.MeshStandardMaterial
): {
  group: THREE.Group;
  rotorLeft: THREE.Mesh;
  rotorRight: THREE.Mesh;
  lensMat: THREE.MeshStandardMaterial;
  scanCone: THREE.Mesh;
} {
  const group = new THREE.Group();

  // Riveted brass cylindrical hull + upper slate sensor dome
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.35, 0.28, 18), palette.brassMat);
  group.add(hull);
  const waistRing = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.032, 8, 22), palette.bronzeMat);
  waistRing.rotation.x = Math.PI / 2;
  group.add(waistRing);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    palette.indigoEnamelMat
  );
  dome.position.y = 0.12;
  group.add(dome);

  // Twin outrigger arms + rotor shrouds + cross blades
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 0.11), palette.steelMat);
  bar.position.y = 0.06;
  group.add(bar);

  const shroudGeo = new THREE.TorusGeometry(0.26, 0.036, 10, 22);
  const rotorLeft = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.02, 0.06), palette.steelMat);
  const rotorRight = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.02, 0.06), palette.steelMat);

  [-0.68, 0.68].forEach((x, idx) => {
    const shroud = new THREE.Mesh(shroudGeo, palette.bronzeMat);
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(x, 0.14, 0);
    group.add(shroud);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 10), palette.brassMat);
    hub.position.set(x, 0.12, 0);
    group.add(hub);
    const blade = idx === 0 ? rotorLeft : rotorRight;
    blade.position.set(x, 0.17, 0);
    group.add(blade);
  });

  // Forward optical gimbal turret + downward scanning light cone
  const lensMat = accentMat.clone();
  const turret = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), palette.slateChassisMat);
  turret.position.set(0, -0.14, 0.2);
  group.add(turret);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.15, 14), lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, -0.04, 0.42);
  group.add(lens);

  const coneMat = new THREE.MeshBasicMaterial({
    color: accentMat.color.getHex(),
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const scanCone = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.35, 16, 1, true), coneMat);
  scanCone.position.set(0, -0.82, 0.22);
  group.add(scanCone);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.36), palette.brassMat);
  tail.position.set(0, 0.14, -0.44);
  group.add(tail);

  return { group, rotorLeft, rotorRight, lensMat, scanCone };
}

export function buildBlueprintScrollRack(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  activeScroll: THREE.Mesh;
  unrolledSheet: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.5, 1.05, track, 0.42));

  // Slatted slate-and-brass architectural archive cabinet
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.45, 1.15), palette.slateChassisMat);
  base.position.y = 0.225;
  group.add(base);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.09, 1.22), palette.brassMat);
  trim.position.y = 0.48;
  group.add(trim);

  // Side uprights + shelf dividers
  [-1.06, 1.06].forEach((x) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.05, 1.05), palette.bronzeMat);
    side.position.set(x, 1.52, 0);
    group.add(side);
  });
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 1.18), palette.brassMat);
  topCap.position.y = 2.58;
  group.add(topCap);

  const backBoard = new THREE.Mesh(new THREE.BoxGeometry(2.05, 2.0, 0.1), palette.indigoEnamelMat);
  backBoard.position.set(0, 1.5, -0.44);
  group.add(backBoard);

  // Rolled blueprint parchment tubes with brass end-caps
  let activeScroll!: THREE.Mesh;
  const tubeGeo = new THREE.CylinderGeometry(0.14, 0.14, 1.82, 16);
  const capGeo = new THREE.CylinderGeometry(0.155, 0.155, 0.09, 14);
  for (let i = 0; i < 3; i++) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.06, 0.92), palette.slateChassisMat);
    shelf.position.set(0, 0.62 + i * 0.62, 0);
    group.add(shelf);

    const scroll = new THREE.Mesh(
      tubeGeo,
      i === 1 ? palette.amberGlowMat : palette.parchmentMat
    );
    scroll.rotation.z = Math.PI / 2;
    scroll.position.set(0, 0.8 + i * 0.62, 0.14);
    group.add(scroll);
    if (i === 1) activeScroll = scroll;

    [-0.92, 0.92].forEach((cx) => {
      const cap = new THREE.Mesh(capGeo, palette.brassMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(cx, 0.8 + i * 0.62, 0.14);
      group.add(cap);
    });
  }

  // Unrolled blueprint sheet pulled forward on the front easel lip
  const bpTex = createBlueprintScrollTexture(
    'app.bundle.js.map -> OpenAPI',
    ['GET /assets/app.bundle.js.map', 'GET /openapi.json + /env.js', '-> /api/v2/admin/export', 'X-ARTX-KEY · ArtExVerify/1.0'],
    track
  );
  const unrolledSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 1.02),
    new THREE.MeshBasicMaterial({ map: bpTex, side: THREE.DoubleSide })
  );
  unrolledSheet.position.set(0, 1.52, 0.64);
  unrolledSheet.rotation.x = -0.18;
  group.add(unrolledSheet);

  const rackPlaque = createDispatchPlaque('BLUEPRINT RACK', 'B1 · .js.map/OpenAPI', '#f59e0b', track, 2.05, 0.42);
  rackPlaque.position.set(0, 0.25, 0.6);
  group.add(rackPlaque);

  return { group, activeScroll, unrolledSheet };
}

export function buildRevolvingGateDialer(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  drum: THREE.Group;
  innerGearA: THREE.Mesh;
  innerGearB: THREE.Mesh;
  cutawayDoorPivot: THREE.Group;
  alarmMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.65, 1.25, track, 0.44));

  // Heavy slate chassis with recessed service bay for cutaway gears
  const backBody = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.15, 1.05), palette.slateChassisMat);
  backBody.position.set(0, 0.575, -0.32);
  group.add(backBody);

  [-1.08, 1.08].forEach((x) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.15, 0.65), palette.slateChassisMat);
    wall.position.set(x, 0.575, 0.52);
    group.add(wall);
  });

  const baseLip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 1.72), palette.slateChassisMat);
  baseLip.position.y = 0.08;
  group.add(baseLip);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.12, 1.82), palette.brassMat);
  trim.position.y = 1.2;
  group.add(trim);

  // Internal meshed brass clockwork gears visible when cutaway door opens!
  const innerGearA = new THREE.Mesh(createGearGeometry(0.34, 0.27, 12, 0.1, 0.08), palette.brassMat);
  innerGearA.position.set(-0.34, 0.66, 0.36);
  group.add(innerGearA);

  const innerGearB = new THREE.Mesh(createGearGeometry(0.28, 0.22, 10, 0.1, 0.07), palette.amberGlowMat);
  innerGearB.position.set(0.26, 0.62, 0.36);
  group.add(innerGearB);

  // Properly left-hinged glass-and-enamel cutaway service door
  const cutawayDoorPivot = new THREE.Group();
  cutawayDoorPivot.position.set(-0.88, 0.64, 0.84);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.9, 0.07), palette.indigoEnamelMat);
  doorFrame.position.set(0.88, 0, 0);
  cutawayDoorPivot.add(doorFrame);
  const doorPlaque = createDispatchPlaque('KEYCARD DIALER', 'B3 · ~1s SPRAY', '#f43f5e', track, 1.56, 0.42);
  doorPlaque.position.set(0.88, 0, 0.044);
  cutawayDoorPivot.add(doorPlaque);
  group.add(cutawayDoorPivot);

  // Rotating brass keycard carousel wheel with 8 radial cards + outer brass rim
  const drum = new THREE.Group();
  drum.position.set(0, 2.15, 0);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.52, 18), palette.brassMat);
  hub.rotation.x = Math.PI / 2;
  drum.add(hub);
  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 10, 28), palette.brassMat);
  drum.add(outerRim);

  const cardTex = createEnvelopeTexture('KEYCARD', 'ROTATE UA', '#f59e0b', track);
  const cardMat = new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.45, metalness: 0.12 });
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.08), palette.steelMat);
    spoke.position.set(Math.cos(angle) * 0.38, Math.sin(angle) * 0.38, 0);
    spoke.rotation.z = angle - Math.PI / 2;
    drum.add(spoke);

    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.21, 0.045),
      i % 2 === 0 ? cardMat : palette.amberGlowMat
    );
    card.position.set(Math.cos(angle) * 0.82, Math.sin(angle) * 0.82, 0);
    card.rotation.z = angle;
    drum.add(card);
  }
  group.add(drum);

  // Twin bronze pillow-block axle uprights + top alarm beacon
  [-0.98, 0.98].forEach((x) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.2, 0.28), palette.bronzeMat);
    post.position.set(x, 1.82, 0);
    group.add(post);
    const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.32, 14), palette.brassMat);
    bearing.rotation.x = Math.PI / 2;
    bearing.position.set(x, 2.15, 0);
    group.add(bearing);
  });

  const alarmMat = palette.crimsonGlowMat.clone();
  const beaconBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.14, 14), palette.bronzeMat);
  beaconBase.position.set(0, 3.06, 0);
  group.add(beaconBase);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), alarmMat);
  beacon.position.set(0, 3.24, 0);
  group.add(beacon);

  return { group, drum, innerGearA, innerGearB, cutawayDoorPivot, alarmMat };
}

export function buildSelfCorrectingVaultArm(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  armShoulder: THREE.Group;
  armElbow: THREE.Group;
  dialWheel: THREE.Group;
  statusMat: THREE.MeshStandardMaterial;
  vaultDoorPivot: THREE.Group;
  secretCoreMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(2.2, 1.4, track, 0.44));

  // Hollow armored vault body so opening the hinged door reveals glowing Key Vault secrets inside!
  const vX = 1.15;
  const vaultBack = new THREE.Mesh(new THREE.BoxGeometry(1.82, 2.28, 0.32), palette.slateChassisMat);
  vaultBack.position.set(vX, 1.14, -0.58);
  group.add(vaultBack);
  [-0.79, 0.79].forEach((dx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.28, 1.48), palette.slateChassisMat);
    side.position.set(vX + dx, 1.14, 0);
    group.add(side);
  });
  const vaultFloor = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.28, 1.48), palette.slateChassisMat);
  vaultFloor.position.set(vX, 0.14, 0);
  group.add(vaultFloor);
  const vaultTop = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.28, 1.48), palette.slateChassisMat);
  vaultTop.position.set(vX, 2.14, 0);
  group.add(vaultTop);

  const vaultCrown = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.14, 1.6), palette.brassMat);
  vaultCrown.position.set(vX, 2.34, 0);
  group.add(vaultCrown);

  // Glowing Key Vault secret cylinders inside the safe!
  const secretCoreMat = palette.emeraldGlowMat.clone();
  for (let i = 0; i < 3; i++) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.56, 14), secretCoreMat);
    cyl.position.set(vX - 0.36 + i * 0.36, 1.05, -0.05);
    group.add(cyl);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 14), palette.brassMat);
    cap.position.set(vX - 0.36 + i * 0.36, 1.35, -0.05);
    group.add(cap);
  }

  // Properly right-hinged heavy safe door + spoked brass combination dial wheel
  const vaultDoorPivot = new THREE.Group();
  vaultDoorPivot.position.set(vX + 0.72, 1.14, 0.74);

  const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.78, 0.14), palette.indigoEnamelMat);
  doorSlab.position.set(-0.71, 0, 0);
  vaultDoorPivot.add(doorSlab);

  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.84, 0.06), palette.brassMat);
  doorTrim.position.set(-0.71, 0, -0.04);
  vaultDoorPivot.add(doorTrim);

  // Spoked brass vault wheel mounted on door face
  const dialWheel = new THREE.Group();
  dialWheel.position.set(-0.71, 0.04, 0.12);
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.042, 10, 22), palette.brassMat);
  dialWheel.add(wheelRim);
  for (let s = 0; s < 3; s++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 8), palette.steelMat);
    spoke.rotation.z = (s * Math.PI) / 3;
    dialWheel.add(spoke);
  }
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), palette.brassMat);
  wheelHub.rotation.x = Math.PI / 2;
  dialWheel.add(wheelHub);
  vaultDoorPivot.add(dialWheel);

  group.add(vaultDoorPivot);

  // Status beacon lamp on top of safe (red 400 -> amber recalibrate -> emerald 200 OK)
  const statusMat = palette.crimsonGlowMat.clone();
  const lampCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 14), palette.bronzeMat);
  lampCollar.position.set(vX, 2.46, 0);
  group.add(lampCollar);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.28, 16), statusMat);
  lamp.position.set(vX, 2.64, 0);
  group.add(lamp);

  // Articulated brass robotic retry arm on left side
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 0.66, 16), palette.bronzeMat);
  pedestal.position.set(-1.15, 0.33, 0);
  group.add(pedestal);
  const turretCollar = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 8, 18), palette.brassMat);
  turretCollar.rotation.x = Math.PI / 2;
  turretCollar.position.set(-1.15, 0.66, 0);
  group.add(turretCollar);

  const armShoulder = new THREE.Group();
  armShoulder.position.set(-1.15, 0.72, 0);
  const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), palette.steelMat);
  armShoulder.add(shoulderJoint);
  const lowerLimb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.24, 0.24), palette.brassMat);
  lowerLimb.position.y = 0.62;
  armShoulder.add(lowerLimb);

  const armElbow = new THREE.Group();
  armElbow.position.set(0, 1.24, 0);
  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), palette.steelMat);
  armElbow.add(joint);
  const upperLimb = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.2, 0.2), palette.brassMat);
  upperLimb.position.set(0.58, 0, 0);
  armElbow.add(upperLimb);
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.22, 12), palette.amberGlowMat);
  wrist.rotation.z = Math.PI / 2;
  wrist.position.set(1.22, 0, 0);
  armElbow.add(wrist);
  // Twin brass gripper fingers
  [-0.1, 0.1].forEach((dy) => {
    const finger = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.08), palette.steelMat);
    finger.position.set(1.38, dy, 0);
    armElbow.add(finger);
  });

  armShoulder.add(armElbow);
  group.add(armShoulder);

  const plaque = createDispatchPlaque('VAULT RETRY ARM', 'B4 · 28-80s FIX', '#f59e0b', track, 2.05, 0.44);
  plaque.position.set(-0.05, 0.34, 0.94);
  group.add(plaque);

  return { group, armShoulder, armElbow, dialWheel, statusMat, vaultDoorPivot, secretCoreMat };
}

export function buildMoldedVaultKey(
  palette: DispatchPbrPalette,
  accentMat: THREE.MeshStandardMaterial
): THREE.Group {
  const key = new THREE.Group();
  // Ring bow
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.036, 8, 18), accentMat);
  bow.position.set(-0.22, 0, 0);
  key.add(bow);
  // Shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.44, 10), palette.brassMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0.1, 0, 0);
  key.add(shaft);
  // Two cut bitting teeth
  [0.18, 0.28].forEach((tx, i) => {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.055, i === 0 ? 0.11 : 0.085, 0.04), accentMat);
    tooth.position.set(tx, -0.06, 0);
    key.add(tooth);
  });
  return key;
}

export function buildMasterBadgeCorridor(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  badgeGroup: THREE.Group;
  badgeMat: THREE.MeshStandardMaterial;
  directorCrown: THREE.Mesh;
  spareKeys: THREE.Group[];
} {
  const group = new THREE.Group();
  group.add(createContactShadow(2.25, 1.38, track, 0.42));

  const base = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.84, 1.78), palette.slateChassisMat);
  base.position.y = 0.42;
  group.add(base);
  const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(3.72, 0.08, 1.84), palette.brassMat);
  floorDeck.position.y = 0.86;
  group.add(floorDeck);

  // Inner glass corridor with 3 brass arched structural ribs (representing internal private IPv6 corridor)
  const glassTunnel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 1.36), palette.glassMat);
  glassTunnel.position.y = 2.0;
  group.add(glassTunnel);

  [-1.58, 0, 1.58].forEach((x) => {
    [-0.68, 0.68].forEach((z) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.28, 0.11), palette.brassMat);
      post.position.set(x, 2.02, z);
      group.add(post);
    });
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.12, 1.48), palette.brassMat);
    lintel.position.set(x, 3.16, 0);
    group.add(lintel);
  });

  // Elevated contractor-to-Director engraved medallion
  const badgeGroup = new THREE.Group();
  badgeGroup.position.set(-0.68, 1.65, 0);
  const badgeMat = palette.amberGlowMat.clone();
  const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.1, 20), badgeMat);
  medallion.rotation.x = Math.PI / 2;
  badgeGroup.add(medallion);
  const badgeRim = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 10, 24), palette.brassMat);
  badgeGroup.add(badgeRim);
  const directorCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), palette.crimsonGlowMat);
  directorCrown.position.y = 0.68;
  badgeGroup.add(directorCrown);
  group.add(badgeGroup);

  // Mechanical key dispenser chute + 3 molded 2028 crimson spare keys
  const chute = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.55, 0.56), palette.indigoEnamelMat);
  chute.position.set(0.55, 1.68, 0);
  group.add(chute);

  const spareKeys: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const key = buildMoldedVaultKey(palette, palette.crimsonGlowMat);
    key.position.set(0.85, 1.24 + i * 0.44, 0.16);
    group.add(key);
    spareKeys.push(key);
  }

  const corrPlaque = createDispatchPlaque('MASTER BADGE HUB', 'B6 · INTERNAL IPv6', '#f43f5e', track, 2.4, 0.46);
  corrPlaque.position.set(0, 0.44, 0.94);
  group.add(corrPlaque);

  return { group, badgeGroup, badgeMat, directorCrown, spareKeys };
}

export function buildBasementRelayHatch(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  lidPivot: THREE.Group;
  relayCore: THREE.Group;
  ledMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.65, 1.25, track, 0.42));

  // Recessed floor pit with brass bevel frame
  const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.34, 1.88), palette.slateChassisMat);
  outerFrame.position.y = 0.17;
  group.add(outerFrame);
  const pitInterior = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.06, 1.44),
    new THREE.MeshStandardMaterial({ color: 0x090d18, roughness: 0.9 })
  );
  pitInterior.position.y = 0.33;
  group.add(pitInterior);

  // Rear-hinged brass lid (pivots cleanly around back edge without intersecting floor!)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.37, -0.82);
  const hingeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.25, 12), palette.bronzeMat);
  hingeRod.rotation.z = Math.PI / 2;
  lidPivot.add(hingeRod);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 1.62), palette.brassMat);
  lid.position.set(0, 0.02, 0.81);
  lidPivot.add(lid);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.028, 8, 16, Math.PI), palette.steelMat);
  handle.position.set(0, 0.07, 1.44);
  lidPivot.add(handle);
  group.add(lidPivot);

  // Detailed marked crimson relay transceiver box (### ARTX-AGENT / zzartx01.php)
  const relayCore = new THREE.Group();
  relayCore.position.set(0, 0.42, 0.04);
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.76, 0.82), palette.slateChassisMat);
  relayCore.add(chassis);
  const crimsonBezel = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.88), palette.crimsonGlowMat);
  crimsonBezel.position.y = 0.35;
  relayCore.add(crimsonBezel);

  const ledMat = palette.crimsonGlowMat.clone();
  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), ledMat);
    led.position.set(-0.3 + i * 0.2, 0.12, 0.43);
    relayCore.add(led);
  }
  const relayFace = createDispatchPlaque('### ARTX-AGENT', 'zzartx01.php', '#f43f5e', track, 0.94, 0.3);
  relayFace.position.set(0, -0.14, 0.42);
  relayCore.add(relayFace);

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.042, 0.82, 10), palette.brassMat);
  antenna.position.set(0.32, 0.78, -0.18);
  relayCore.add(antenna);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), ledMat);
  tip.position.set(0.32, 1.2, -0.18);
  relayCore.add(tip);

  group.add(relayCore);

  const hatchPlaque = createDispatchPlaque('BASEMENT RELAY', 'B5 · zzartx01.php', '#f43f5e', track, 2.05, 0.42);
  hatchPlaque.position.set(0, 0.18, 0.98);
  group.add(hatchPlaque);

  return { group, lidPivot, relayCore, ledMat };
}

export function buildRooftopCourierMast(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  dishHead: THREE.Group;
  emitterMat: THREE.MeshStandardMaterial;
  waveRings: THREE.Mesh[];
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.3, 1.05, track, 0.4));

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.86, 0.84, 16), palette.bronzeMat);
  base.position.y = 0.42;
  group.add(base);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.1, 16), palette.brassMat);
  collar.position.y = 0.86;
  group.add(collar);

  // Lattice tripod mast legs + center shaft
  const centerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.35, 12), palette.steelMat);
  centerPole.position.y = 2.02;
  group.add(centerPole);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.35, 8), palette.brassMat);
    strut.position.set(Math.cos(ang) * 0.24, 1.98, Math.sin(ang) * 0.24);
    strut.rotation.z = Math.cos(ang) * 0.14;
    strut.rotation.x = -Math.sin(ang) * 0.14;
    group.add(strut);
  }

  // Rotating parabolic courier dish + feed horn + expanding cyan RF wave rings
  const dishHead = new THREE.Group();
  dishHead.position.set(0, 3.24, 0);

  const bowl = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
    palette.steelMat
  );
  bowl.rotation.z = Math.PI / 2;
  bowl.position.x = 0.18;
  dishHead.add(bowl);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 10, 24), palette.brassMat);
  rim.rotation.y = Math.PI / 2;
  rim.position.x = -0.02;
  dishHead.add(rim);

  const emitterMat = palette.skyGlowMat.clone();
  const feed = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), emitterMat);
  feed.position.x = -0.34;
  dishHead.add(feed);

  const waveRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32 + i * 0.2, 0.028, 8, 24), rMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = -0.45 - i * 0.25;
    dishHead.add(ring);
    waveRings.push(ring);
  }
  group.add(dishHead);

  const mastPlaque = createDispatchPlaque('T3 EGRESS MAST', 'xcai.pro · oast.me', '#38bdf8', track, 2.0, 0.44);
  mastPlaque.position.set(0, 0.44, 0.86);
  group.add(mastPlaque);

  return { group, dishHead, emitterMat, waveRings };
}

export function buildEightGateSortingTower(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  gateLamps: THREE.MeshStandardMaterial[];
  shutterBar: THREE.Group;
  crownLensMat: THREE.MeshStandardMaterial;
  crownCrystal: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(2.5, 1.45, track, 0.45));

  // Stepped plinth + brass deck
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.56, 1.9), palette.slateChassisMat);
  plinth.position.y = 0.28;
  group.add(plinth);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.1, 2.02), palette.brassMat);
  deck.position.y = 0.6;
  group.add(deck);

  // 8 true hollow brass-framed inspection arches (G1..G8)
  const gateLamps: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 8; i++) {
    const x = -1.78 + i * 0.51;
    // Left & right arch mullions (leaving open sorting passage through center!)
    [-0.14, 0.14].forEach((dx) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.85, 0.46), palette.indigoEnamelMat);
      mullion.position.set(x + dx, 1.56, 0);
      group.add(mullion);
    });
    // Arch bridge lintel
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.5), palette.brassMat);
    lintel.position.set(x, 2.48, 0);
    group.add(lintel);

    const lampMat = (i < 4 ? palette.amberGlowMat : i < 6 ? palette.skyGlowMat : palette.emeraldGlowMat).clone();
    gateLamps.push(lampMat);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.52), lampMat);
    bulb.position.set(x, 2.66, 0);
    group.add(bulb);
  }

  // Side vertical shutter guide rails
  [-2.14, 2.14].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 0.18), palette.bronzeMat);
    rail.position.set(x, 1.8, 0.36);
    group.add(rail);
  });

  // Overhead gantry cap + observatory emerald crown crystal
  const gantry = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.24, 0.76), palette.brassMat);
  gantry.position.set(0, 2.94, 0);
  group.add(gantry);

  const crownMount = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.2, 16), palette.bronzeMat);
  crownMount.position.set(0, 3.16, 0);
  group.add(crownMount);

  const crownLensMat = palette.emeraldGlowMat.clone();
  const crownCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), crownLensMat);
  crownCrystal.position.set(0, 3.64, 0);
  group.add(crownCrystal);

  // Guided crimson T1 lockdown shutter assembly
  const shutterBar = new THREE.Group();
  shutterBar.position.set(0, 2.62, 0.36);
  const shutterBlade = new THREE.Mesh(new THREE.BoxGeometry(4.12, 0.24, 0.14), palette.crimsonGlowMat);
  shutterBar.add(shutterBlade);
  const shutterRib = new THREE.Mesh(new THREE.BoxGeometry(4.18, 0.06, 0.18), palette.brassMat);
  shutterRib.position.y = -0.12;
  shutterBar.add(shutterRib);
  group.add(shutterBar);

  const plaque = createDispatchPlaque('8-GATE TOWER', 'G1-G8 · T3+T2->T1', '#10b981', track, 2.55, 0.46);
  plaque.position.set(0, 0.3, 1.0);
  group.add(plaque);

  return { group, gateLamps, shutterBar, crownLensMat, crownCrystal };
}

export function buildSignalDisplayChamber(
  palette: DispatchPbrPalette,
  track: THREE.Texture[],
  heading: string,
  subtitle: string,
  accentHex: string
): {
  group: THREE.Group;
  interior: THREE.Group;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.5, 1.25, track, 0.42));

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.88, 1.74), palette.slateChassisMat);
  pedestal.position.y = 0.44;
  group.add(pedestal);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.1, 1.84), palette.brassMat);
  rim.position.y = 0.92;
  group.add(rim);

  // Glass vitrine enclosure walls + corner brass pillars
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(2.14, 2.18, 1.46), palette.glassMat);
  glassBox.position.y = 2.06;
  group.add(glassBox);

  [
    [-1.06, -0.72],
    [1.06, -0.72],
    [-1.06, 0.72],
    [1.06, 0.72],
  ].forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 2.24, 10), palette.brassMat);
    pillar.position.set(px, 2.06, pz);
    group.add(pillar);
  });

  const cap = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.15, 1.68), palette.bronzeMat);
  cap.position.y = 3.22;
  group.add(cap);

  const interior = new THREE.Group();
  interior.position.set(0, 2.04, 0);
  group.add(interior);

  const plaque = createDispatchPlaque(heading, subtitle, accentHex, track, 2.18, 0.48);
  plaque.position.set(0, 0.46, 0.91);
  group.add(plaque);

  return { group, interior };
}

export function disposeStepScene(
  root: THREE.Object3D,
  textures: THREE.Texture[]
): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) geometries.add(mesh.geometry);
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => materials.add(m));
      } else {
        materials.add(mesh.material);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}
