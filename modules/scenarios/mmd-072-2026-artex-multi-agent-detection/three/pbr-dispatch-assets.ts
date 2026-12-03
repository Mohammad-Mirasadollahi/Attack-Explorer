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

function createDispatchFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#151c2e';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#1b243a' : '#212c46';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        ctx.fillRect(x + 5, y + 5, 5, 5);
      }
    }
    ctx.strokeStyle = 'rgba(9, 13, 24, 0.8)';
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
    ctx.fillStyle = '#151e33';
    ctx.fillRect(0, 0, 512, 340);
    for (let x = 0; x < 512; x += 128) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 14, 24, 100, 290);
    }
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 340, 512, 10);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 350, 512, 4);
    ctx.fillStyle = '#1f293f';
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

export function createDispatchPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): DispatchPbrPalette {
  const floor = createDispatchFloorMaps(track);
  const wall = createDispatchWallMaps(track);
  const metalCap = isSoftwareGl ? 0.24 : 0.78;

  return {
    floorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floor.map,
      bumpMap: floor.bumpMap,
      bumpScale: 0.03,
      roughness: 0.72,
      metalness: 0.14,
    }),
    wallMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wall.map,
      bumpMap: wall.bumpMap,
      bumpScale: 0.025,
      roughness: 0.78,
      metalness: 0.1,
    }),
    brassMat: new THREE.MeshStandardMaterial({
      color: 0xd99b2e,
      roughness: 0.28,
      metalness: metalCap,
    }),
    bronzeMat: new THREE.MeshStandardMaterial({
      color: 0x7c5332,
      roughness: 0.48,
      metalness: isSoftwareGl ? 0.2 : 0.58,
    }),
    steelMat: new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.34,
      metalness: isSoftwareGl ? 0.22 : 0.72,
    }),
    slateChassisMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.68,
      metalness: 0.18,
    }),
    indigoEnamelMat: new THREE.MeshStandardMaterial({
      color: 0x243456,
      roughness: 0.42,
      metalness: 0.22,
    }),
    amberGlowMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
      roughness: 0.28,
      metalness: 0.15,
    }),
    crimsonGlowMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.72,
      roughness: 0.26,
      metalness: 0.15,
    }),
    emeraldGlowMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.68,
      roughness: 0.25,
      metalness: 0.12,
    }),
    skyGlowMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      roughness: 0.26,
      metalness: 0.14,
    }),
    violetGlowMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.65,
      roughness: 0.26,
      metalness: 0.14,
    }),
    glassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.28,
      transmission: isSoftwareGl ? 0 : 0.35,
    }),
    parchmentMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.84,
      metalness: 0.02,
    }),
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.4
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
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0b1222';
    ctx.fillRect(0, 0, 512, 140);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, 502, 130);
    ctx.fillStyle = accentHex;
    ctx.fillRect(5, 5, 12, 130);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText(heading, 30, 56);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 20px ui-monospace, monospace';
    ctx.fillText(subtitle, 30, 102);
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
    new THREE.BoxGeometry(width + 0.16, height + 0.16, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.4 })
  );
  g.add(bezel);

  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 360;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, 768, 360);
    ctx.fillStyle = '#111c33';
    ctx.fillRect(0, 0, 768, 56);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 14, 360);
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(titleText, 28, 38);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 22px ui-monospace, monospace';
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
  face.position.z = 0.068;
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

  // Brass dispatch rail running horizontally across rear hall
  const rail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, width - 2.4, 16),
    palette.brassMat
  );
  rail.rotation.z = Math.PI / 2;
  rail.position.set(0, 5.2, -depth / 2 + 0.85);
  env.add(rail);

  // Architectural side columns framing the exchange floor
  [-width / 2 + 1.2, width / 2 - 1.2].forEach((x) => {
    const col = new THREE.Group();
    col.position.set(x, 0, -depth / 2 + 0.65);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.45, 0.82), palette.bronzeMat);
    base.position.y = 0.225;
    col.add(base);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 6.8, 16), palette.slateChassisMat);
    shaft.position.y = 3.6;
    col.add(shaft);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.34, 0.78), palette.brassMat);
    cap.position.y = 7.1;
    col.add(cap);
    env.add(col);
  });

  // Overhead hall title fascia
  const fascia = createDispatchPlaque(bannerTitle, bannerSub, accentHex, track, 10.6, 1.05);
  fascia.position.set(0, 6.25, -depth / 2 + 0.45);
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
} {
  const group = new THREE.Group();

  // Primary silhouette: riveted brass hull + slate dome
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.28, 16), palette.brassMat);
  group.add(hull);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    palette.indigoEnamelMat
  );
  dome.position.y = 0.12;
  group.add(dome);

  // Secondary read: twin outrigger arms + rotor shrouds + blades
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.08, 0.1), palette.steelMat);
  bar.position.y = 0.06;
  group.add(bar);

  const shroudGeo = new THREE.TorusGeometry(0.24, 0.035, 10, 20);
  const bladeGeo = new THREE.BoxGeometry(0.42, 0.02, 0.06);
  const rotorLeft = new THREE.Mesh(bladeGeo, palette.steelMat);
  const rotorRight = new THREE.Mesh(bladeGeo, palette.steelMat);

  [-0.64, 0.64].forEach((x, idx) => {
    const shroud = new THREE.Mesh(shroudGeo, palette.bronzeMat);
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(x, 0.14, 0);
    group.add(shroud);
    const blade = idx === 0 ? rotorLeft : rotorRight;
    blade.position.set(x, 0.16, 0);
    group.add(blade);
  });

  // Accent detail: glowing optical scanner eye + brass tail vane
  const lensMat = accentMat.clone();
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 14), lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, 0.0, 0.42);
  group.add(lens);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.34), palette.brassMat);
  tail.position.set(0, 0.14, -0.44);
  group.add(tail);

  return { group, rotorLeft, rotorRight, lensMat };
}

export function buildRevolvingGateDialer(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  drum: THREE.Group;
  cutawayDoor: THREE.Mesh;
  alarmMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.6, 1.25, track, 0.44));

  // Primary silhouette: heavy slate housing + brass bezel
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.1, 1.7), palette.slateChassisMat);
  base.position.y = 0.55;
  group.add(base);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 1.8), palette.brassMat);
  trim.position.y = 1.14;
  group.add(trim);

  // Cutaway front service door
  const cutawayDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.72, 0.08),
    palette.indigoEnamelMat
  );
  cutawayDoor.position.set(0, 0.58, 0.87);
  group.add(cutawayDoor);

  // Secondary read: rotating brass keycard wheel with 6 radial cards
  const drum = new THREE.Group();
  drum.position.set(0, 2.05, 0);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.52, 18), palette.brassMat);
  hub.rotation.x = Math.PI / 2;
  drum.add(hub);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.12), palette.steelMat);
    spoke.position.set(Math.cos(angle) * 0.42, Math.sin(angle) * 0.42, 0);
    spoke.rotation.z = angle - Math.PI / 2;
    drum.add(spoke);
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.22, 0.05),
      i % 2 === 0 ? palette.amberGlowMat : palette.parchmentMat
    );
    card.position.set(Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, 0);
    card.rotation.z = angle;
    drum.add(card);
  }
  group.add(drum);

  // Supporting uprights + alarm beacon
  [-0.95, 0.95].forEach((x) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 0.22), palette.bronzeMat);
    post.position.set(x, 1.72, 0);
    group.add(post);
  });

  const alarmMat = palette.crimsonGlowMat.clone();
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), alarmMat);
  beacon.position.set(0, 3.02, 0);
  group.add(beacon);

  const plaque = createDispatchPlaque('KEYCARD DIALER', 'B3 · ~1s SPRAY', '#f43f5e', track, 1.9, 0.44);
  plaque.position.set(0, 0.58, 0.94);
  group.add(plaque);

  return { group, drum, cutawayDoor, alarmMat };
}

export function buildSelfCorrectingVaultArm(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  armShoulder: THREE.Group;
  armElbow: THREE.Group;
  statusMat: THREE.MeshStandardMaterial;
  vaultDoor: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(2.1, 1.35, track, 0.42));

  // Vault housing on right side of assembly
  const vaultBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.25, 1.45), palette.slateChassisMat);
  vaultBody.position.set(1.15, 1.125, 0);
  group.add(vaultBody);
  const vaultCrown = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 1.56), palette.brassMat);
  vaultCrown.position.set(1.15, 2.3, 0);
  group.add(vaultCrown);

  const vaultDoor = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.78, 0.12), palette.indigoEnamelMat);
  vaultDoor.position.set(1.15, 1.12, 0.75);
  group.add(vaultDoor);

  const statusMat = palette.crimsonGlowMat.clone();
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 16), statusMat);
  lamp.position.set(1.15, 2.48, 0);
  group.add(lamp);

  // Robotic brass retry arm on left side
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.6, 0.65, 16), palette.bronzeMat);
  pedestal.position.set(-1.1, 0.325, 0);
  group.add(pedestal);

  const armShoulder = new THREE.Group();
  armShoulder.position.set(-1.1, 0.68, 0);
  const lowerLimb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.28, 0.24), palette.brassMat);
  lowerLimb.position.y = 0.64;
  armShoulder.add(lowerLimb);

  const armElbow = new THREE.Group();
  armElbow.position.set(0, 1.24, 0);
  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), palette.steelMat);
  armElbow.add(joint);
  const upperLimb = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.2, 0.2), palette.brassMat);
  upperLimb.position.set(0.58, 0, 0);
  armElbow.add(upperLimb);
  const claw = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.28, 12), palette.amberGlowMat);
  claw.rotation.z = Math.PI / 2;
  claw.position.set(1.24, 0, 0);
  armElbow.add(claw);

  armShoulder.add(armElbow);
  group.add(armShoulder);

  const plaque = createDispatchPlaque('VAULT RETRY ARM', 'B4 · 28-80s FIX', '#f59e0b', track, 2.0, 0.44);
  plaque.position.set(0.1, 0.36, 0.92);
  group.add(plaque);

  return { group, armShoulder, armElbow, statusMat, vaultDoor };
}

export function buildEightGateSortingTower(
  palette: DispatchPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  gateLamps: THREE.MeshStandardMaterial[];
  shutterBar: THREE.Mesh;
  crownLensMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(2.4, 1.4, track, 0.45));

  // Stepped plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.52, 1.85), palette.slateChassisMat);
  plinth.position.y = 0.26;
  group.add(plinth);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.32, 0.1, 1.96), palette.brassMat);
  deck.position.y = 0.56;
  group.add(deck);

  // 8 illuminated vertical gate arches (G1..G8)
  const gateLamps: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 8; i++) {
    const x = -1.68 + i * 0.48;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.85, 0.42), palette.indigoEnamelMat);
    arch.position.set(x, 1.52, 0);
    group.add(arch);
    const lampMat = (i < 4 ? palette.amberGlowMat : i < 6 ? palette.skyGlowMat : palette.emeraldGlowMat).clone();
    gateLamps.push(lampMat);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.46), lampMat);
    bulb.position.set(x, 2.52, 0);
    group.add(bulb);
  }

  // Overhead gantry cap + emerald inspection crown lens
  const gantry = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.26, 0.72), palette.brassMat);
  gantry.position.set(0, 2.84, 0);
  group.add(gantry);

  const crownLensMat = palette.emeraldGlowMat.clone();
  const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), crownLensMat);
  crown.position.set(0, 3.45, 0);
  group.add(crown);

  // Crimson T1 lockdown shutter bar
  const shutterBar = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.22, 0.16), palette.crimsonGlowMat);
  shutterBar.position.set(0, 2.55, 0.34);
  group.add(shutterBar);

  const plaque = createDispatchPlaque('8-GATE TOWER', 'G1-G8 · T1-T4', '#10b981', track, 2.4, 0.46);
  plaque.position.set(0, 0.28, 0.98);
  group.add(plaque);

  return { group, gateLamps, shutterBar, crownLensMat };
}

export function buildSignalDisplayChamber(
  palette: DispatchPbrPalette,
  track: THREE.Texture[],
  heading: string,
  subtitle: string,
  accentHex: string,
  coreMat: THREE.MeshStandardMaterial
): {
  group: THREE.Group;
  core: THREE.Mesh;
  halo: THREE.Mesh;
  coreMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.45, 1.2, track, 0.4));

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.88, 1.7), palette.slateChassisMat);
  pedestal.position.y = 0.44;
  group.add(pedestal);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 1.8), palette.brassMat);
  rim.position.y = 0.92;
  group.add(rim);

  // Glass enclosure walls + corner brass posts
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.15, 1.42), palette.glassMat);
  glassBox.position.y = 2.04;
  group.add(glassBox);

  [
    [-1.02, -0.68],
    [1.02, -0.68],
    [-1.02, 0.68],
    [1.02, 0.68],
  ].forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 10), palette.brassMat);
    pillar.position.set(px, 2.04, pz);
    group.add(pillar);
  });

  const cap = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 1.62), palette.bronzeMat);
  cap.position.y = 3.18;
  group.add(cap);

  const instMat = coreMat.clone();
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 1), instMat);
  core.position.y = 2.02;
  group.add(core);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 10, 24), palette.brassMat);
  halo.position.y = 2.02;
  group.add(halo);

  const plaque = createDispatchPlaque(heading, subtitle, accentHex, track, 2.15, 0.48);
  plaque.position.set(0, 0.46, 0.89);
  group.add(plaque);

  return { group, core, halo, coreMat: instMat };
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
