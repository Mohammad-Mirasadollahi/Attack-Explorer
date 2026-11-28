import * as THREE from 'three';

export interface ArchivePbrPalette {
  terrazzoFloor: THREE.MeshStandardMaterial;
  walnutWood: THREE.MeshStandardMaterial;
  stonePlaster: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  darkIron: THREE.MeshStandardMaterial;
  agedBrass: THREE.MeshStandardMaterial;
  crimsonMetal: THREE.MeshStandardMaterial;
  emeraldMetal: THREE.MeshStandardMaterial;
  paperWhite: THREE.MeshStandardMaterial;
  shredderBladeSteel: THREE.MeshStandardMaterial;
  clearGlass: THREE.MeshPhysicalMaterial;
  frostedGlass: THREE.MeshPhysicalMaterial;
  contactShadowTex: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTex(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  rx = 1,
  ry = 1
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function buildTerrazzoTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#2d333b';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle checkerboard slate terrazzo tiles
  const tile = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#313842' : '#282e37';
      ctx.fillRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
    }
  }
  // Fine mineral quartz aggregate speckles
  let seed = 4131;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 650; i++) {
    const px = rand() * 512;
    const py = rand() * 512;
    const r = 1 + rand() * 2.4;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(180,192,205,0.14)' : 'rgba(15,20,28,0.22)';
    ctx.fillRect(px, py, r, r);
  }
  // Grout seams
  ctx.strokeStyle = '#191e25';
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
  track.push(albedo);

  const [bc, bctx] = makeCanvas(256, 256);
  bctx.fillStyle = '#909090';
  bctx.fillRect(0, 0, 256, 256);
  bctx.strokeStyle = '#383838';
  bctx.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    bctx.beginPath();
    bctx.moveTo(i * 64, 0);
    bctx.lineTo(i * 64, 256);
    bctx.moveTo(0, i * 64);
    bctx.lineTo(256, i * 64);
    bctx.stroke();
  }
  const bump = configureTex(new THREE.CanvasTexture(bc), false, 6, 4);
  track.push(bump);

  return { albedo, bump };
}

function buildWalnutTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(512, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#462c1e');
  g.addColorStop(0.5, '#3b2418');
  g.addColorStop(1, '#311d13');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  for (let y = 0; y < 256; y += 3) {
    const alpha = 0.08 + 0.08 * Math.sin(y * 0.19);
    ctx.fillStyle = y % 6 === 0 ? `rgba(18,9,4,${alpha})` : `rgba(105,68,42,${alpha * 0.7})`;
    ctx.fillRect(0, y, 512, 2);
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 2, 1);
  track.push(albedo);

  const [bc, bctx] = makeCanvas(256, 128);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 2) {
    const shade = 112 + Math.round(18 * Math.sin(y * 0.35));
    bctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bctx.fillRect(0, y, 256, 1);
  }
  const bump = configureTex(new THREE.CanvasTexture(bc), false, 2, 1);
  track.push(bump);

  return { albedo, bump };
}

function buildPlasterTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#9aa1a8';
  ctx.fillRect(0, 0, 512, 512);
  // Subtle recessed architectural limestone blocks
  ctx.strokeStyle = 'rgba(40,48,58,0.22)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const offset = row % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 4, 2);
  track.push(albedo);
  return albedo;
}

function buildBrushedSteelTextures(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#8d99a6';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 132 + Math.round(14 * Math.sin(y * 0.7) + 8 * Math.cos(y * 1.9));
    ctx.fillStyle = `rgb(${v},${v + 4},${v + 10})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const albedo = configureTex(new THREE.CanvasTexture(c), true, 2, 2);
  track.push(albedo);
  const bump = configureTex(new THREE.CanvasTexture(c), false, 2, 2);
  track.push(bump);
  return { albedo, bump };
}

function buildPaperEdgeTexture(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#ece9e1';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(90,98,110,0.24)' : 'rgba(255,255,255,0.4)';
    ctx.fillRect(0, y, 256, 2);
  }
  const tex = configureTex(new THREE.CanvasTexture(c), true, 1, 2);
  track.push(tex);
  return tex;
}

function buildContactShadowTexture(track: THREE.Texture[]) {
  const [c, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0.0, 'rgba(8, 12, 18, 0.78)');
  grad.addColorStop(0.55, 'rgba(8, 12, 18, 0.36)');
  grad.addColorStop(1.0, 'rgba(8, 12, 18, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = configureTex(new THREE.CanvasTexture(c), false, 1, 1);
  track.push(tex);
  return tex;
}

export function createArchivePbrPalette(track: THREE.Texture[]): ArchivePbrPalette {
  const terrazzo = buildTerrazzoTextures(track);
  const walnut = buildWalnutTextures(track);
  const plasterAlbedo = buildPlasterTextures(track);
  const steel = buildBrushedSteelTextures(track);
  const paperTex = buildPaperEdgeTexture(track);
  const contactShadowTex = buildContactShadowTexture(track);

  return {
    terrazzoFloor: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: terrazzo.albedo,
      bumpMap: terrazzo.bump,
      bumpScale: 0.025,
      roughness: 0.42,
      metalness: 0.12,
    }),
    walnutWood: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: walnut.albedo,
      bumpMap: walnut.bump,
      bumpScale: 0.02,
      roughness: 0.56,
      metalness: 0.06,
    }),
    stonePlaster: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plasterAlbedo,
      roughness: 0.84,
      metalness: 0.04,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steel.albedo,
      bumpMap: steel.bump,
      bumpScale: 0.015,
      roughness: 0.34,
      metalness: 0.84,
    }),
    darkIron: new THREE.MeshStandardMaterial({
      color: 0x262d38,
      roughness: 0.48,
      metalness: 0.72,
    }),
    agedBrass: new THREE.MeshStandardMaterial({
      color: 0xc59238,
      roughness: 0.26,
      metalness: 0.88,
    }),
    crimsonMetal: new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      roughness: 0.38,
      metalness: 0.42,
    }),
    emeraldMetal: new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.36,
      metalness: 0.42,
    }),
    paperWhite: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: paperTex,
      roughness: 0.88,
      metalness: 0.02,
    }),
    shredderBladeSteel: new THREE.MeshStandardMaterial({
      color: 0xb8c4d0,
      roughness: 0.22,
      metalness: 0.92,
    }),
    clearGlass: new THREE.MeshPhysicalMaterial({
      color: 0xc5dff5,
      roughness: 0.12,
      metalness: 0.04,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    frostedGlass: new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.6,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    contactShadowTex,
  };
}

export function addArchiveContactShadow(
  parent: THREE.Object3D,
  tex: THREE.CanvasTexture,
  w: number,
  d: number,
  x = 0,
  z = 0,
  y = 0.022
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/** Machined municipal bronze & dark-slate plaque texture with strict maxWidth. */
export function createArchivePlaqueTexture(
  title: string,
  subtitle: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 144);
  const bg = ctx.createLinearGradient(0, 0, 512, 144);
  bg.addColorStop(0, '#161b24');
  bg.addColorStop(0.5, '#202734');
  bg.addColorStop(1, '#121720');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 144);

  ctx.strokeStyle = '#c59238';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 128);
  ctx.strokeStyle = 'rgba(245, 198, 108, 0.38)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 112);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 28px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(title, 256, 54, 464);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(subtitle, 256, 102, 464);

  const tex = configureTex(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

/** High-contrast dark-bezel telemetry screen with strict maxWidth clamping. */
export function createArchiveTelemetryScreenTexture(
  header: string,
  lines: Array<{ text: string; color: string }>,
  tone: 'SKY' | 'AMBER' | 'ROSE' | 'VIOLET' | 'EMERALD',
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(640, 320);
  const p = {
    SKY: { bg: '#081524', border: '#38bdf8', head: '#0369a1' },
    AMBER: { bg: '#1f1506', border: '#f59e0b', head: '#b45309' },
    ROSE: { bg: '#22080e', border: '#f43f5e', head: '#9f1239' },
    VIOLET: { bg: '#1a0c2c', border: '#a855f7', head: '#6d28d9' },
    EMERALD: { bg: '#062016', border: '#10b981', head: '#047857' },
  }[tone];

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, 640, 320);
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  for (let y = 0; y < 320; y += 6) ctx.fillRect(0, y, 640, 2);

  ctx.fillStyle = p.head;
  ctx.fillRect(10, 10, 620, 60);
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 628, 308);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(header, 320, 41, 592);

  ctx.textAlign = 'left';
  lines.forEach((line, idx) => {
    ctx.fillStyle = line.color;
    ctx.font = idx === 0 ? '800 23px ui-monospace, monospace' : '700 20px ui-monospace, monospace';
    ctx.fillText(line.text, 30, 118 + idx * 54, 580);
  });

  const tex = configureTex(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

/** Composite 5-part armored brass pneumatic dispatch capsule. */
export function buildBrassDispatchCapsule(palette: ArchivePbrPalette): THREE.Group {
  const g = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.62, 18), palette.agedBrass);
  barrel.rotation.z = Math.PI / 2;
  g.add(barrel);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), palette.brushedSteel);
  nose.position.x = 0.31;
  g.add(nose);

  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.14, 16), palette.crimsonMetal);
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -0.34;
  g.add(tail);

  for (const ox of [-0.14, 0.14]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.024, 8, 18), palette.darkIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = ox;
    g.add(ring);
  }
  return g;
}

/** Composite 6-part machined silver microfilm archival backup reel. */
export function buildSilverMicrofilmReel(palette: ArchivePbrPalette, radius = 0.42): THREE.Group {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, 0.14, 24),
    palette.darkIron
  );
  core.rotation.x = Math.PI / 2;
  g.add(core);

  for (const oz of [-0.08, 0.08]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.88, 0.045, 10, 26),
      palette.shredderBladeSteel
    );
    flange.position.z = oz;
    g.add(flange);
  }

  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 1.72, 0.065, 0.18),
      palette.brushedSteel
    );
    spoke.rotation.z = (i * Math.PI) / 3;
    g.add(spoke);
  }

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16), palette.agedBrass);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);
  return g;
}

/** Composite 4-part forged crimson cast-iron padlock. */
export function buildCrimsonCastPadlock(palette: ArchivePbrPalette): THREE.Group {
  const g = new THREE.Group();
  const shackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.042, 10, 20, Math.PI),
    palette.shredderBladeSteel
  );
  shackle.position.y = 0.18;
  g.add(shackle);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.2), palette.crimsonMetal);
  body.position.y = -0.02;
  g.add(body);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.23), palette.darkIron);
  collar.position.y = 0.16;
  g.add(collar);

  const keyhole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.22, 12),
    palette.agedBrass
  );
  keyhole.rotation.x = Math.PI / 2;
  keyhole.position.y = -0.04;
  g.add(keyhole);
  return g;
}

/** Composite ledger stack showing 85% untouched crisp white pages + 15% top header band. */
export function buildHeadOnlyLedgerStack(
  palette: ArchivePbrPalette,
  width = 0.72,
  height = 0.92,
  depth = 0.52
): { group: THREE.Group; headerMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();
  const bodyH = height * 0.82;
  const headH = height * 0.18;

  const whiteBody = new THREE.Mesh(
    new THREE.BoxGeometry(width, bodyH, depth),
    palette.paperWhite
  );
  whiteBody.position.y = bodyH * 0.5;
  group.add(whiteBody);

  const headerMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x000000,
    emissiveIntensity: 0.25,
    roughness: 0.48,
    metalness: 0.14,
  });
  const topBand = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.02, headH, depth + 0.02),
    headerMat
  );
  topBand.position.y = bodyH + headH * 0.5;
  group.add(topBand);

  const binderClip = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.34, 0.05, depth + 0.05),
    palette.agedBrass
  );
  binderClip.position.y = height + 0.02;
  group.add(binderClip);

  return { group, headerMat };
}

/** Grounded Municipal Records Vault Room (even pilaster count so x=0 banner is never bisected). */
export function buildArchiveVaultArchitecture(
  root: THREE.Group,
  palette: ArchivePbrPalette,
  width = 20,
  depth = 12.5,
  wallHeight = 6.4
): void {
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.28, depth),
    palette.terrazzoFloor
  );
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // Subtle brass floor divider inlay strip
  const inlay = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.6, 0.025, 0.16),
    palette.agedBrass
  );
  inlay.position.set(0, 0.015, 2.25);
  root.add(inlay);

  const backZ = -depth * 0.5 + 0.34;
  const wainscot = new THREE.Mesh(
    new THREE.BoxGeometry(width, 2.15, 0.36),
    palette.walnutWood
  );
  wainscot.position.set(0, 1.075, backZ);
  wainscot.receiveShadow = true;
  root.add(wainscot);

  const brassRail = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.12, 0.46),
    palette.agedBrass
  );
  brassRail.position.set(0, 2.18, backZ + 0.04);
  root.add(brassRail);

  const upperWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, wallHeight - 2.15, 0.3),
    palette.stonePlaster
  );
  upperWall.position.set(0, 2.15 + (wallHeight - 2.15) * 0.5, backZ - 0.02);
  upperWall.receiveShadow = true;
  root.add(upperWall);

  const cornice = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.2, 0.28, 0.58),
    palette.darkIron
  );
  cornice.position.set(0, wallHeight + 0.08, backZ + 0.08);
  root.add(cornice);

  // Even pilaster count (6 for wide rooms, 4 for focused rooms) keeps x=0 center 100% open!
  const pilasterCount = width > 15 ? 6 : 4;
  const sconceGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xd97706,
    emissiveIntensity: 0.42,
    roughness: 0.25,
  });

  for (let i = 0; i < pilasterCount; i++) {
    const px = -width * 0.43 + (i / (pilasterCount - 1)) * (width * 0.86);
    const pilaster = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, wallHeight, 0.48),
      palette.walnutWood
    );
    pilaster.position.set(px, wallHeight * 0.5, backZ + 0.08);
    root.add(pilaster);

    const capital = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.2, 0.56),
      palette.agedBrass
    );
    capital.position.set(px, wallHeight - 0.18, backZ + 0.1);
    root.add(capital);

    const sconceMount = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.34, 0.12),
      palette.agedBrass
    );
    sconceMount.position.set(px, 3.65, backZ + 0.34);
    root.add(sconceMount);

    const sconceShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 0.28, 12),
      sconceGlowMat
    );
    sconceShade.position.set(px, 3.85, backZ + 0.42);
    root.add(sconceShade);
  }
}
