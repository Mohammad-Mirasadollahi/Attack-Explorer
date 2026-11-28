import * as THREE from 'three';

export interface ConciergePbrPalette {
  lobbyMarble: THREE.MeshStandardMaterial;
  travertineWall: THREE.MeshStandardMaterial;
  walnutWood: THREE.MeshStandardMaterial;
  anodizedBronze: THREE.MeshStandardMaterial;
  brushedBrass: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  crimsonLacquer: THREE.MeshPhysicalMaterial;
  emeraldAnodized: THREE.MeshStandardMaterial;
  smokedGlass: THREE.MeshPhysicalMaterial;
  emeraldGlass: THREE.MeshPhysicalMaterial;
  amberGlass: THREE.MeshPhysicalMaterial;
  contactShadowTex: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function configureTex(tex: THREE.CanvasTexture, isColor: boolean, rx = 1, ry = 1): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function buildMarbleFloorTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#263240';
  ctx.fillRect(0, 0, 512, 512);
  const tile = 128;
  let seed = 4127;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const dark = (x + y) % 2 === 0;
      ctx.fillStyle = dark ? '#2d3b4b' : '#394858';
      ctx.fillRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
      ctx.strokeStyle = dark ? 'rgba(205,190,158,0.14)' : 'rgba(18,26,38,0.22)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x * tile + 10, y * tile + rand() * 90 + 18);
      ctx.bezierCurveTo(
        x * tile + 48,
        y * tile + rand() * 100 + 10,
        x * tile + 86,
        y * tile + rand() * 100 + 10,
        x * tile + tile - 8,
        y * tile + rand() * 90 + 18
      );
      ctx.stroke();
    }
  }
  ctx.strokeStyle = '#18222e';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * tile, 0);
    ctx.lineTo(i * tile, 512);
    ctx.moveTo(0, i * tile);
    ctx.lineTo(512, i * tile);
    ctx.stroke();
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 6, 4);
  const bump = configureTex(new THREE.CanvasTexture(c), false, 6, 4);
  track.push(albedo, bump);
  return { albedo, bump };
}

function buildTravertineWallTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#8b8579';
  ctx.fillRect(0, 0, 512, 256);
  let seed = 9311;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    const off = row % 2 === 0 ? 0 : 64;
    for (let x = -64; x < 512; x += 128) {
      const s = 128 + Math.round(rand() * 24);
      ctx.fillStyle = `rgb(${s + 8}, ${s + 3}, ${s - 6})`;
      ctx.fillRect(x + off + 2, y + 2, 124, 60);
    }
  }
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,248,232,0.08)' : 'rgba(28,24,20,0.12)';
    ctx.fillRect(rand() * 512, rand() * 256, 18, 2);
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 4, 2);
  const bump = configureTex(new THREE.CanvasTexture(c), false, 4, 2);
  track.push(albedo, bump);
  return { albedo, bump };
}

function buildWalnutWoodTexture(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#472c1c';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const w = Math.sin(y * 0.19) * 10 + Math.cos(y * 0.53) * 6;
    ctx.fillStyle = `rgb(${Math.round(68 + w)}, ${Math.round(42 + w * 0.65)}, ${Math.round(26 + w * 0.45)})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = configureTex(new THREE.CanvasTexture(c), true, 2, 2);
  track.push(tex);
  return tex;
}

function buildBrushedMetalTex(track: THREE.Texture[], r: number, g: number, b: number) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const d = Math.round(12 * Math.sin(y * 0.7) + 6 * Math.cos(y * 1.9));
    ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, r + d))},${Math.min(255, Math.max(0, g + d))},${Math.min(255, Math.max(0, b + d))})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 2, 2);
  const bump = configureTex(new THREE.CanvasTexture(c), false, 2, 2);
  track.push(albedo, bump);
  return { albedo, bump };
}

function buildContactShadowTex(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
  g.addColorStop(0, 'rgba(6, 10, 18, 0.76)');
  g.addColorStop(0.55, 'rgba(6, 10, 18, 0.34)');
  g.addColorStop(1, 'rgba(6, 10, 18, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = configureTex(new THREE.CanvasTexture(c), false, 1, 1);
  track.push(tex);
  return tex;
}

export function createConciergePbrPalette(track: THREE.Texture[]): ConciergePbrPalette {
  const marble = buildMarbleFloorTextures(track);
  const travertine = buildTravertineWallTextures(track);
  const walnut = buildWalnutWoodTexture(track);
  const brass = buildBrushedMetalTex(track, 204, 158, 66);
  const steel = buildBrushedMetalTex(track, 142, 156, 172);
  const contactShadowTex = buildContactShadowTex(track);

  return {
    lobbyMarble: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: marble.albedo,
      bumpMap: marble.bump,
      bumpScale: 0.02,
      roughness: 0.34,
      metalness: 0.12,
    }),
    travertineWall: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: travertine.albedo,
      bumpMap: travertine.bump,
      bumpScale: 0.04,
      roughness: 0.84,
      metalness: 0.04,
    }),
    walnutWood: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: walnut,
      roughness: 0.54,
      metalness: 0.06,
    }),
    anodizedBronze: new THREE.MeshStandardMaterial({
      color: 0x242a34,
      roughness: 0.48,
      metalness: 0.72,
    }),
    brushedBrass: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brass.albedo,
      bumpMap: brass.bump,
      bumpScale: 0.015,
      roughness: 0.26,
      metalness: 0.88,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steel.albedo,
      bumpMap: steel.bump,
      bumpScale: 0.014,
      roughness: 0.32,
      metalness: 0.82,
    }),
    crimsonLacquer: new THREE.MeshPhysicalMaterial({
      color: 0xc21d38,
      roughness: 0.28,
      metalness: 0.32,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
    }),
    emeraldAnodized: new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.32,
      metalness: 0.52,
    }),
    smokedGlass: new THREE.MeshPhysicalMaterial({
      color: 0xb9dcf4,
      roughness: 0.1,
      metalness: 0.06,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    emeraldGlass: new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      emissive: 0x047857,
      emissiveIntensity: 0.32,
      roughness: 0.12,
      clearcoat: 0.88,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    amberGlass: new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.26,
      roughness: 0.14,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    contactShadowTex,
  };
}

export function addConciergeContactShadow(
  parent: THREE.Object3D,
  tex: THREE.CanvasTexture,
  w: number,
  d: number,
  x = 0,
  z = 0,
  y = 0.024
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.8, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

export function createConciergePlaqueTexture(
  title: string,
  subtitle: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 144);
  const bg = ctx.createLinearGradient(0, 0, 512, 144);
  bg.addColorStop(0, '#131d2b');
  bg.addColorStop(0.5, '#1d2d40');
  bg.addColorStop(1, '#0f1722');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 144);

  ctx.strokeStyle = '#cca045';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 128);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 112);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 26px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(title, 256, 54, 464);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(subtitle, 256, 102, 464);

  const tex = configureTex(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

export function createConciergeTelemetryTexture(
  header: string,
  lines: Array<{ text: string; color: string }>,
  tone: 'SKY' | 'AMBER' | 'ROSE' | 'EMERALD',
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(640, 320);
  const p = {
    SKY: { bg: '#071726', border: '#38bdf8', head: '#0369a1' },
    AMBER: { bg: '#1e1406', border: '#f59e0b', head: '#b45309' },
    ROSE: { bg: '#210710', border: '#f43f5e', head: '#9f1239' },
    EMERALD: { bg: '#051f16', border: '#10b981', head: '#047857' },
  }[tone];

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, 640, 320);
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  for (let y = 0; y < 320; y += 6) ctx.fillRect(0, y, 640, 2);
  ctx.fillStyle = p.head;
  ctx.fillRect(10, 10, 620, 58);
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 7;
  ctx.strokeRect(6, 6, 628, 308);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 23px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(header, 320, 40, 592);

  ctx.textAlign = 'left';
  lines.forEach((line, idx) => {
    ctx.fillStyle = line.color;
    ctx.font = idx === 0 ? '800 22px ui-monospace, monospace' : '700 19px ui-monospace, monospace';
    ctx.fillText(line.text, 28, 114 + idx * 54, 584);
  });

  const tex = configureTex(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

/** Grounded Grand Cloud Hotel Lobby Architecture (even pilaster count keeps x=0 open). */
export function buildConciergeLobbyArchitecture(
  root: THREE.Group,
  palette: ConciergePbrPalette,
  width = 20,
  depth = 12.2,
  wallHeight = 6.4
): void {
  const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.28, depth), palette.lobbyMarble);
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // Brass inlay floor runner (y = 0.016, disjoint from contact shadows at 0.024)
  const runner = new THREE.Mesh(new THREE.BoxGeometry(width - 2.2, 0.02, 0.22), palette.brushedBrass);
  runner.position.set(0, 0.012, 2.35);
  root.add(runner);

  const backZ = -depth * 0.5 + 0.34;
  const dado = new THREE.Mesh(new THREE.BoxGeometry(width, 2.0, 0.38), palette.walnutWood);
  dado.position.set(0, 1.0, backZ);
  dado.receiveShadow = true;
  root.add(dado);

  const chairRail = new THREE.Mesh(new THREE.BoxGeometry(width, 0.14, 0.48), palette.brushedBrass);
  chairRail.position.set(0, 2.04, backZ + 0.05);
  root.add(chairRail);

  const upperWall = new THREE.Mesh(new THREE.BoxGeometry(width, wallHeight - 2.0, 0.32), palette.travertineWall);
  upperWall.position.set(0, 2.0 + (wallHeight - 2.0) * 0.5, backZ - 0.02);
  upperWall.receiveShadow = true;
  root.add(upperWall);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 0.2, 0.3, 0.58), palette.anodizedBronze);
  cornice.position.set(0, wallHeight + 0.1, backZ + 0.08);
  root.add(cornice);

  const pilasterCount = width > 16 ? 6 : 4;
  const sconceMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.4,
    roughness: 0.24,
  });
  for (let i = 0; i < pilasterCount; i++) {
    const px = -width * 0.43 + (i / (pilasterCount - 1)) * (width * 0.86);
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.44, wallHeight, 0.5), palette.anodizedBronze);
    pilaster.position.set(px, wallHeight * 0.5, backZ + 0.08);
    root.add(pilaster);
    const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.09), sconceMat);
    sconce.position.set(px, 3.85, backZ + 0.37);
    root.add(sconce);
  }
}

/** Composite 6-part Walnut & Brass Hotel Concierge Reception Desk. */
export function buildPbrConciergeDesk(
  palette: ConciergePbrPalette,
  isSoftwareGl: boolean
): { group: THREE.Group; forgedSlip: THREE.Group } {
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 1.72), palette.anodizedBronze);
  base.position.y = 0.09;
  group.add(base);

  const body = new THREE.Mesh(new THREE.BoxGeometry(3.26, 1.18, 1.56), palette.walnutWood);
  body.position.y = 0.77;
  body.castShadow = !isSoftwareGl;
  group.add(body);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.12, 1.76), palette.brushedBrass);
  counterTop.position.y = 1.42;
  group.add(counterTop);

  // Brass stanchions framing smoked reception glass shield
  for (const sx of [-1.42, 1.42]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.05, 14), palette.brushedBrass);
    post.position.set(sx, 2.0, 0.42);
    group.add(post);
  }
  const shield = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.96, 0.08), palette.smokedGlass);
  shield.position.set(0, 2.0, 0.42);
  group.add(shield);

  // Forged Crimson Room-Service Slip (Host: 169.254.169.254)
  const forgedSlip = new THREE.Group();
  const slipCard = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.56), palette.crimsonLacquer);
  forgedSlip.add(slipCard);
  const slipBand = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.072, 0.14), palette.brushedBrass);
  forgedSlip.add(slipBand);
  forgedSlip.position.set(-1.15, 1.52, 0.25);
  group.add(forgedSlip);

  return { group, forgedSlip };
}

/** Composite 7-part Link-Local Brass Keycard Dispenser Kiosk with Cutaway Glass Dome. */
export function buildPbrKeycardKiosk(
  palette: ConciergePbrPalette,
  isSoftwareGl: boolean
): {
  group: THREE.Group;
  cutawayHoodPivot: THREE.Group;
  brassKeycard: THREE.Group;
  radarLampMat: THREE.MeshStandardMaterial;
  turnstileGate: THREE.Group;
} {
  const group = new THREE.Group();
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.26, 1.95), palette.anodizedBronze);
  plinth.position.y = 0.13;
  group.add(plinth);

  const housing = new THREE.Mesh(new THREE.BoxGeometry(2.38, 2.25, 1.52), palette.brushedSteel);
  housing.position.y = 1.38;
  housing.castShadow = !isSoftwareGl;
  group.add(housing);

  for (const fx of [-1.14, 1.14]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.28, 1.58), palette.brushedBrass);
    trim.position.set(fx, 1.38, 0);
    group.add(trim);
  }

  const slotRecess = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.34, 0.14), palette.anodizedBronze);
  slotRecess.position.set(0, 1.72, 0.74);
  group.add(slotRecess);

  const cutawayHoodPivot = new THREE.Group();
  cutawayHoodPivot.position.set(0, 2.52, -0.76);
  const hoodFrame = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.14, 1.52), palette.brushedBrass);
  hoodFrame.position.set(0, 0.06, 0.76);
  cutawayHoodPivot.add(hoodFrame);
  const hoodPane = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.15, 1.4), palette.amberGlass);
  hoodPane.position.set(0, -0.56, 0.76);
  cutawayHoodPivot.add(hoodPane);
  group.add(cutawayHoodPivot);

  // Stamped Golden Master Keycard Envelope (STS Credentials)
  const brassKeycard = new THREE.Group();
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.09, 0.62), palette.brushedBrass);
  brassKeycard.add(cardPlate);
  const cardChip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.24), palette.crimsonLacquer);
  cardChip.position.set(-0.24, 0, 0);
  brassKeycard.add(cardChip);
  brassKeycard.position.set(0, 1.74, 0.62);
  group.add(brassKeycard);

  // GuardDuty Beacon Dome
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.22, 18), palette.anodizedBronze);
  lampBase.position.y = 2.68;
  group.add(lampBase);
  const radarLampMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.48,
    roughness: 0.2,
    metalness: 0.25,
  });
  const radarLamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), radarLampMat);
  radarLamp.position.y = 2.98;
  group.add(radarLamp);

  // Emerald Two-Step Challenge Turnstile Barrier (IMDSv2)
  const turnstileGate = new THREE.Group();
  const barTop = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.22, 1.84), palette.emeraldAnodized);
  turnstileGate.add(barTop);
  const glassBarrier = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.56, 0.12), palette.emeraldGlass);
  glassBarrier.position.set(0, -0.84, 0.88);
  turnstileGate.add(glassBarrier);
  for (const gx of [-1.24, 1.24]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.65, 12), palette.brushedBrass);
    rail.position.set(gx, -0.82, 0.88);
    turnstileGate.add(rail);
  }
  turnstileGate.position.set(0, 4.9, 0);
  turnstileGate.visible = false;
  group.add(turnstileGate);

  return { group, cutawayHoodPivot, brassKeycard, radarLampMat, turnstileGate };
}

/** Composite 7-part Rooftop Safe-Deposit Locker Gallery (S3 Bucket). */
export function buildPbrRooftopVault(
  palette: ConciergePbrPalette,
  isSoftwareGl: boolean
): { group: THREE.Group; drawers: THREE.Group[] } {
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.24, 1.86), palette.anodizedBronze);
  base.position.y = 0.12;
  group.add(base);

  const shell = new THREE.Mesh(new THREE.BoxGeometry(3.08, 3.16, 1.66), palette.brushedSteel);
  shell.position.y = 1.82;
  shell.castShadow = !isSoftwareGl;
  group.add(shell);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.18, 1.82), palette.brushedBrass);
  crown.position.y = 3.46;
  group.add(crown);

  const drawers: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const dGroup = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.62, 0.96), palette.crimsonLacquer);
    dGroup.add(box);
    const face = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.66, 0.08), palette.anodizedBronze);
    face.position.z = 0.48;
    dGroup.add(face);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.14), palette.brushedBrass);
    handle.position.z = 0.56;
    dGroup.add(handle);
    dGroup.position.set(0, 0.86 + i * 0.88, 0.44);
    group.add(dGroup);
    drawers.push(dGroup);
  }
  return { group, drawers };
}
