import * as THREE from 'three';

export interface HotelPbrPalette {
  marbleFloor: THREE.MeshStandardMaterial;
  mahogany: THREE.MeshStandardMaterial;
  greenMarble: THREE.MeshStandardMaterial;
  creamPlaster: THREE.MeshStandardMaterial;
  basementConcrete: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  darkBronze: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  charcoalIron: THREE.MeshStandardMaterial;
  burgundyVelvet: THREE.MeshStandardMaterial;
  clearGlass: THREE.MeshPhysicalMaterial;
  emeraldShieldGlass: THREE.MeshPhysicalMaterial;
  contactShadowTex: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = repeatX > 1 || repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatX > 1 || repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/** Veined Grand Hotel lobby marble tile floor with subtle brass inlays (anti-washout mid-dark values). */
function createPolishedMarbleTextures(
  repeatX: number,
  repeatY: number,
  track: THREE.Texture[]
): { albedo: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 512;
  const [aCan, aCtx] = makeCanvas(size, size);
  const [bCan, bCtx] = makeCanvas(size, size);

  aCtx.fillStyle = '#5c554c';
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const darkTile = (r + c) % 2 === 1;
      const n = hash2d(c + 3, r + 9);
      const baseR = darkTile ? Math.round(52 + n * 14) : Math.round(138 + n * 16);
      const baseG = darkTile ? Math.round(49 + n * 12) : Math.round(128 + n * 14);
      const baseB = darkTile ? Math.round(47 + n * 12) : Math.round(114 + n * 14);
      aCtx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
      aCtx.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

      // Natural marble veining
      aCtx.strokeStyle = darkTile ? 'rgba(182, 165, 134, 0.14)' : 'rgba(66, 58, 48, 0.16)';
      aCtx.lineWidth = 1.5;
      for (let v = 0; v < 4; v++) {
        aCtx.beginPath();
        const x0 = c * step + hash2d(c * 13 + v, r * 7) * step;
        const y0 = r * step + 4;
        aCtx.moveTo(x0, y0);
        aCtx.bezierCurveTo(
          x0 + (hash2d(v, c) - 0.5) * 42,
          y0 + step * 0.35,
          x0 + (hash2d(r, v) - 0.5) * 42,
          y0 + step * 0.68,
          c * step + hash2d(v + 5, r + c) * step,
          r * step + step - 4
        );
        aCtx.stroke();
      }

      // Thin brass grout line
      aCtx.strokeStyle = 'rgba(176, 136, 62, 0.45)';
      aCtx.lineWidth = 2;
      aCtx.strokeRect(c * step + 1, r * step + 1, step - 2, step - 2);

      bCtx.fillStyle = '#929292';
      bCtx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);
      bCtx.strokeStyle = '#383838';
      bCtx.lineWidth = 3;
      bCtx.strokeRect(c * step + 1, r * step + 1, step - 2, step - 2);
    }
  }

  const albedo = configureTexture(new THREE.CanvasTexture(aCan), true, repeatX, repeatY);
  const bump = configureTexture(new THREE.CanvasTexture(bCan), false, repeatX, repeatY);
  track.push(albedo, bump);
  return { albedo, bump };
}

/** Deep oiled Victorian mahogany woodgrain for VIP bellboard & hotel wainscoting. */
function createMahoganyTextures(
  repeatX: number,
  repeatY: number,
  track: THREE.Texture[]
): { albedo: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 512;
  const [aCan, aCtx] = makeCanvas(size, size);
  const [bCan, bCtx] = makeCanvas(size, size);

  const grad = aCtx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#3a1d14');
  grad.addColorStop(0.5, '#4c261a');
  grad.addColorStop(1, '#331910');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#7e7e7e';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 180; i++) {
    const x = (i / 180) * size;
    const tone = hash2d(i * 1.7, 3.1);
    aCtx.strokeStyle = tone > 0.5 ? 'rgba(92, 46, 28, 0.34)' : 'rgba(26, 11, 6, 0.42)';
    aCtx.lineWidth = 1.5 + tone * 2.4;
    aCtx.beginPath();
    aCtx.moveTo(x, 0);
    aCtx.bezierCurveTo(x + (tone - 0.5) * 14, size * 0.33, x - (tone - 0.5) * 14, size * 0.66, x, size);
    aCtx.stroke();

    const bv = Math.round(100 + tone * 52);
    bCtx.strokeStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.lineWidth = 1.8;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x, size);
    bCtx.stroke();
  }

  // Moulded wainscoting seam lines
  aCtx.strokeStyle = 'rgba(18, 8, 4, 0.65)';
  aCtx.lineWidth = 4;
  aCtx.strokeRect(12, 12, size - 24, size - 24);
  aCtx.strokeStyle = 'rgba(182, 134, 62, 0.25)';
  aCtx.lineWidth = 2;
  aCtx.strokeRect(20, 20, size - 40, size - 40);

  const albedo = configureTexture(new THREE.CanvasTexture(aCan), true, repeatX, repeatY);
  const bump = configureTexture(new THREE.CanvasTexture(bCan), false, repeatX, repeatY);
  track.push(albedo, bump);
  return { albedo, bump };
}

/** Dark forest green marble for the hotel concierge desk countertop. */
function createGreenMarbleTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const size = 256;
  const [can, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#18342b';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 42; i++) {
    const n = hash2d(i * 3.1, i * 1.7);
    ctx.strokeStyle = n > 0.45 ? 'rgba(162, 198, 178, 0.14)' : 'rgba(8, 22, 17, 0.35)';
    ctx.lineWidth = 1 + n * 2.5;
    ctx.beginPath();
    ctx.moveTo(hash2d(i, 1) * size, hash2d(i, 2) * size);
    ctx.bezierCurveTo(
      hash2d(i, 3) * size,
      hash2d(i, 4) * size,
      hash2d(i, 5) * size,
      hash2d(i, 6) * size,
      hash2d(i, 7) * size,
      hash2d(i, 8) * size
    );
    ctx.stroke();
  }
  const tex = configureTexture(new THREE.CanvasTexture(can), true, 2, 1);
  track.push(tex);
  return tex;
}

/** Weathered cast concrete for the soundproof basement safecracker workshop. */
function createBasementConcreteTextures(
  repeatX: number,
  repeatY: number,
  track: THREE.Texture[]
): { albedo: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const [aCan, aCtx] = makeCanvas(size, size);
  const [bCan, bCtx] = makeCanvas(size, size);

  aCtx.fillStyle = '#383d45';
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7c7c7c';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const x = hash2d(i * 1.3, i * 0.7) * size;
    const y = hash2d(i * 0.9, i * 2.1) * size;
    const v = Math.round(44 + hash2d(i, 5.2) * 32);
    aCtx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    aCtx.fillRect(x, y, 2, 2);

    const bv = Math.round(92 + hash2d(i, 8.1) * 74);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }
  aCtx.strokeStyle = 'rgba(20, 24, 30, 0.55)';
  aCtx.lineWidth = 3;
  aCtx.beginPath();
  aCtx.moveTo(0, 128);
  aCtx.lineTo(256, 128);
  aCtx.moveTo(128, 0);
  aCtx.lineTo(128, 256);
  aCtx.stroke();

  const albedo = configureTexture(new THREE.CanvasTexture(aCan), true, repeatX, repeatY);
  const bump = configureTexture(new THREE.CanvasTexture(bCan), false, repeatX, repeatY);
  track.push(albedo, bump);
  return { albedo, bump };
}

/** Warm muted sandstone-plaster acoustic lobby walls (calibrated luminance — never whiteout). */
function createCreamPlasterTexture(repeatX: number, repeatY: number, track: THREE.Texture[]): THREE.CanvasTexture {
  const size = 256;
  const [can, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#8e8374';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1600; i++) {
    const x = hash2d(i * 1.9, i * 0.4) * size;
    const y = hash2d(i * 0.6, i * 1.7) * size;
    const v = Math.round(128 + (hash2d(i, 4.1) - 0.5) * 26);
    ctx.fillStyle = `rgb(${v},${Math.round(v * 0.94)},${Math.round(v * 0.85)})`;
    ctx.fillRect(x, y, 3, 2);
  }
  ctx.strokeStyle = 'rgba(64, 54, 42, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, size - 16, size - 16);

  const tex = configureTexture(new THREE.CanvasTexture(can), true, repeatX, repeatY);
  track.push(tex);
  return tex;
}

export function createHotelContactShadowTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0.0, 'rgba(8, 10, 16, 0.62)');
  grad.addColorStop(0.55, 'rgba(8, 10, 16, 0.28)');
  grad.addColorStop(1.0, 'rgba(8, 10, 16, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = configureTexture(new THREE.CanvasTexture(canvas), false, 1, 1);
  track.push(tex);
  return tex;
}

/** Engraved Hotel Brass Plaque with strict `maxWidth` text fitting (never overflows bezel). */
export function createHotelBrassPlaqueTexture(
  title: string,
  subtitle: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 144);
  const bg = ctx.createLinearGradient(0, 0, 512, 144);
  bg.addColorStop(0, '#261b12');
  bg.addColorStop(0.5, '#3b2b1a');
  bg.addColorStop(1, '#1e150e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 144);

  ctx.strokeStyle = '#d4a038';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 128);
  ctx.strokeStyle = 'rgba(245, 212, 128, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 112);

  ctx.fillStyle = '#f5dc9b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText(title, 256, 54, 464);

  ctx.fillStyle = '#d4b46e';
  ctx.font = '600 19px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(subtitle, 256, 102, 464);

  const tex = configureTexture(new THREE.CanvasTexture(canvas), true, 1, 1);
  track.push(tex);
  return tex;
}

/** High-contrast dark-bezel telemetry console screen with strict `maxWidth`. */
export function createHotelTelemetryScreenTexture(
  header: string,
  lines: Array<{ text: string; color: string }>,
  tone: 'AMBER' | 'ROSE' | 'EMERALD' | 'SKY',
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(640, 320);
  const palettes = {
    AMBER: { bg: '#1e1408', border: '#f59e0b', headerBg: '#92400e' },
    ROSE: { bg: '#210710', border: '#f43f5e', headerBg: '#9f1239' },
    EMERALD: { bg: '#061f17', border: '#10b981', headerBg: '#065f46' },
    SKY: { bg: '#081524', border: '#38bdf8', headerBg: '#075985' },
  }[tone];

  ctx.fillStyle = palettes.bg;
  ctx.fillRect(0, 0, 640, 320);
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let y = 0; y < 320; y += 6) ctx.fillRect(0, y, 640, 2);

  ctx.fillStyle = palettes.headerBg;
  ctx.fillRect(10, 10, 620, 60);
  ctx.strokeStyle = palettes.border;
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
    ctx.font = idx === 0 ? '800 24px ui-monospace, monospace' : '700 21px ui-monospace, monospace';
    ctx.fillText(line.text, 32, 118 + idx * 54, 576);
  });

  const tex = configureTexture(new THREE.CanvasTexture(canvas), true, 1, 1);
  track.push(tex);
  return tex;
}

export function createHotelPbrPalette(track: THREE.Texture[]): HotelPbrPalette {
  const marbleTex = createPolishedMarbleTextures(7, 5, track);
  const mahoganyTex = createMahoganyTextures(2, 2, track);
  const greenMarbleTex = createGreenMarbleTexture(track);
  const concreteTex = createBasementConcreteTextures(3, 2, track);
  const plasterTex = createCreamPlasterTexture(5, 2, track);
  const contactShadowTex = createHotelContactShadowTexture(track);

  return {
    marbleFloor: new THREE.MeshStandardMaterial({
      map: marbleTex.albedo,
      bumpMap: marbleTex.bump,
      bumpScale: 0.02,
      roughness: 0.34,
      metalness: 0.08,
    }),
    mahogany: new THREE.MeshStandardMaterial({
      map: mahoganyTex.albedo,
      bumpMap: mahoganyTex.bump,
      bumpScale: 0.035,
      roughness: 0.42,
      metalness: 0.06,
    }),
    greenMarble: new THREE.MeshStandardMaterial({
      map: greenMarbleTex,
      roughness: 0.24,
      metalness: 0.1,
    }),
    creamPlaster: new THREE.MeshStandardMaterial({
      map: plasterTex,
      roughness: 0.84,
      metalness: 0.03,
    }),
    basementConcrete: new THREE.MeshStandardMaterial({
      map: concreteTex.albedo,
      bumpMap: concreteTex.bump,
      bumpScale: 0.04,
      roughness: 0.88,
      metalness: 0.06,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc9963a,
      roughness: 0.25,
      metalness: 0.86,
    }),
    darkBronze: new THREE.MeshStandardMaterial({
      color: 0x3b2c1e,
      roughness: 0.38,
      metalness: 0.78,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0x5c6674,
      roughness: 0.34,
      metalness: 0.8,
    }),
    charcoalIron: new THREE.MeshStandardMaterial({
      color: 0x1e242e,
      roughness: 0.54,
      metalness: 0.62,
    }),
    burgundyVelvet: new THREE.MeshStandardMaterial({
      color: 0x6f1a28,
      roughness: 0.86,
      metalness: 0.04,
    }),
    clearGlass: new THREE.MeshPhysicalMaterial({
      color: 0xbdd8f0,
      roughness: 0.1,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    emeraldShieldGlass: new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.32,
      roughness: 0.16,
      metalness: 0.18,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    contactShadowTex,
  };
}

/** Grounded soft contact shadow plane under any major hero prop. */
export function addContactShadow(
  parent: THREE.Object3D,
  tex: THREE.CanvasTexture,
  w: number,
  d: number,
  x = 0,
  z = 0,
  y = 0.025
): THREE.Mesh {
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(x, y, z);
  parent.add(shadow);
  return shadow;
}

/** Machined precision brass safe tumbler wheel with radial notches & steel axle. */
export function buildBrassTumblerWheel(
  palette: HotelPbrPalette,
  radius = 0.44
): THREE.Group {
  const wheel = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, 0.16, 28),
    palette.brass
  );
  disc.rotation.x = Math.PI / 2;
  wheel.add(disc);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.72, 0.032, 10, 24),
    palette.darkBronze
  );
  ring.position.z = 0.085;
  wheel.add(ring);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.26, radius * 0.26, 0.22, 16),
    palette.brushedSteel
  );
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.11, 0.14),
      palette.darkBronze
    );
    tooth.position.set(Math.cos(a) * (radius + 0.02), Math.sin(a) * (radius + 0.02), 0);
    tooth.rotation.z = a;
    wheel.add(tooth);
  }
  // Crimson notch indicator so rotation speed is immediately visible
  const marker = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, radius * 0.56, 0.04),
    new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0xbe123c,
      emissiveIntensity: 0.42,
      roughness: 0.3,
    })
  );
  marker.position.set(0, radius * 0.42, 0.095);
  wheel.add(marker);

  return wheel;
}

/** Realistic articulated hotel guest / visitor figure carrying an unprivileged brass room badge. */
export interface HotelGuestHandle {
  group: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  rightArm: THREE.Group;
}

export function buildHotelGuestCourier(
  palette: HotelPbrPalette,
  isSoftwareGl: boolean
): HotelGuestHandle {
  const group = new THREE.Group();
  addContactShadow(group, palette.contactShadowTex, 1.05, 1.05, 0, 0, 0.02);

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x243044,
    roughness: 0.72,
    metalness: 0.06,
  });
  const trouserMat = new THREE.MeshStandardMaterial({
    color: 0x18202c,
    roughness: 0.78,
    metalness: 0.04,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc99c7c,
    roughness: 0.62,
    metalness: 0.02,
  });

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.64, 0.18), trouserMat);
  leftLeg.position.set(-0.11, 0.34, 0);
  leftLeg.castShadow = !isSoftwareGl;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.64, 0.18), trouserMat);
  rightLeg.position.set(0.11, 0.34, 0);
  rightLeg.castShadow = !isSoftwareGl;
  group.add(rightLeg);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.26), coatMat);
  torso.position.set(0, 0.98, 0);
  torso.castShadow = !isSoftwareGl;
  group.add(torso);

  // Brass guest room badge pinned to lapel
  const badge = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.14, 0.03),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.24,
      metalness: 0.5,
    })
  );
  badge.position.set(-0.12, 1.12, 0.145);
  group.add(badge);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 14), skinMat);
  head.position.set(0, 1.54, 0);
  head.castShadow = !isSoftwareGl;
  group.add(head);

  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 16), palette.charcoalIron);
  hatBrim.position.set(0, 1.66, 0);
  group.add(hatBrim);
  const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.14, 16), palette.charcoalIron);
  hatCrown.position.set(0, 1.74, 0);
  group.add(hatCrown);

  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), coatMat);
  leftArm.position.set(-0.3, 0.98, 0);
  group.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.3, 1.24, 0);
  const armMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.54, 0.14), coatMat);
  armMesh.position.set(0, -0.24, 0.08);
  armMesh.rotation.x = -0.45;
  rightArm.add(armMesh);
  const folio = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.04), palette.darkBronze);
  folio.position.set(0.02, -0.44, 0.24);
  rightArm.add(folio);
  group.add(rightArm);

  return { group, leftLeg, rightLeg, rightArm };
}

/** Realistic golden Master Suite Keycard with magnetic strip & contact chip. */
export function buildMasterKeycard(palette: HotelPbrPalette): THREE.Group {
  const card = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.46, 0.055),
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      emissive: 0xca8a04,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.88,
    })
  );
  card.add(body);

  const strip = new THREE.Mesh(
    new THREE.BoxGeometry(0.77, 0.09, 0.062),
    palette.charcoalIron
  );
  strip.position.y = 0.11;
  card.add(strip);

  const chip = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.12, 0.065),
    palette.brushedSteel
  );
  chip.position.set(-0.2, -0.05, 0);
  card.add(chip);

  return card;
}

/** Soft-bronze wax sealed suite voucher (RC4-HMAC 0x17 ticket). */
export function buildBronzeVoucher(palette: HotelPbrPalette): THREE.Group {
  const voucher = new THREE.Group();
  const paper = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.06, 0.44),
    new THREE.MeshStandardMaterial({
      color: 0xcbb793,
      roughness: 0.72,
      metalness: 0.06,
    })
  );
  voucher.add(paper);

  const border = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.07, 0.38),
    palette.darkBronze
  );
  voucher.add(border);

  const waxSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.15, 0.09, 16),
    new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0xd97706,
      emissiveIntensity: 0.36,
      roughness: 0.32,
      metalness: 0.68,
    })
  );
  waxSeal.position.set(0.12, 0.06, 0);
  voucher.add(waxSeal);

  return voucher;
}

/** Warm frosted-glass cast-brass hotel lobby wall sconce. */
export function buildHotelWallSconce(palette: HotelPbrPalette): THREE.Group {
  const sconce = new THREE.Group();
  const backplate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.05, 14),
    palette.brass
  );
  backplate.rotation.x = Math.PI / 2;
  sconce.add(backplate);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.24), palette.brass);
  arm.position.set(0, -0.04, 0.12);
  sconce.add(arm);

  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.08, 0.26, 12),
    new THREE.MeshStandardMaterial({
      color: 0xf4dca8,
      emissive: 0xd99b38,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    })
  );
  shade.position.set(0, 0.11, 0.22);
  sconce.add(shade);

  return sconce;
}

/** Grounded Grand Hotel architectural backdrop shell (marble floor, wainscoting, plaster walls, brass sconces). */
export function buildHotelRoomArchitecture(
  root: THREE.Group,
  palette: HotelPbrPalette,
  width = 18,
  depth = 12,
  wallHeight = 6.2
): void {
  const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.28, depth), palette.marbleFloor);
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // Burgundy carpet runner along lobby promenade
  const runner = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.4, 0.03, 2.2),
    palette.burgundyVelvet
  );
  runner.position.set(0, 0.015, 2.55);
  runner.receiveShadow = true;
  root.add(runner);
  for (const rz of [1.48, 3.62]) {
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(width - 2.4, 0.035, 0.08),
      palette.brass
    );
    trim.position.set(0, 0.02, rz);
    root.add(trim);
  }

  // Rear architectural wall: lower mahogany wainscoting + upper warm plaster + crown moulding
  const backZ = -depth * 0.5 + 0.3;
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(width, 2.1, 0.34), palette.mahogany);
  wainscot.position.set(0, 1.05, backZ);
  wainscot.receiveShadow = true;
  root.add(wainscot);

  const chairRail = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, 0.44), palette.brass);
  chairRail.position.set(0, 2.12, backZ + 0.04);
  root.add(chairRail);

  const upperWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, wallHeight - 2.1, 0.28),
    palette.creamPlaster
  );
  upperWall.position.set(0, 2.1 + (wallHeight - 2.1) * 0.5, backZ - 0.02);
  upperWall.receiveShadow = true;
  root.add(upperWall);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 0.2, 0.24, 0.56), palette.mahogany);
  cornice.position.set(0, wallHeight + 0.06, backZ + 0.08);
  root.add(cornice);

  // Fluted rear pilasters + warm brass sconces (even count keeps x=0 center clear for banners!)
  const pilasterCount = width > 15 ? 6 : 4;
  for (let i = 0; i < pilasterCount; i++) {
    const px = -width * 0.42 + (i / (pilasterCount - 1)) * (width * 0.84);
    const pilaster = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, wallHeight, 0.48),
      palette.mahogany
    );
    pilaster.position.set(px, wallHeight * 0.5, backZ + 0.08);
    root.add(pilaster);

    const capital = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.56), palette.brass);
    capital.position.set(px, wallHeight - 0.2, backZ + 0.1);
    root.add(capital);

    const sconce = buildHotelWallSconce(palette);
    sconce.position.set(px, 3.65, backZ + 0.35);
    root.add(sconce);
  }
}
