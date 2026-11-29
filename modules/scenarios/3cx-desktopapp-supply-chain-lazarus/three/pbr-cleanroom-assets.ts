import * as THREE from 'three';

export interface CleanroomPbrPalette {
  cleanFloorMat: THREE.MeshStandardMaterial;
  wallPanelMat: THREE.MeshStandardMaterial;
  trimMat: THREE.MeshStandardMaterial;
  anodizedDarkMat: THREE.MeshStandardMaterial;
  conveyorSteelMat: THREE.MeshStandardMaterial;
  conveyorBeltMat: THREE.MeshStandardMaterial;
  phoneShellMat: THREE.MeshPhysicalMaterial;
  phoneHandsetMat: THREE.MeshStandardMaterial;
  pcbMat: THREE.MeshStandardMaterial;
  walnutDeskMat: THREE.MeshStandardMaterial;
  goldBrassMat: THREE.MeshStandardMaterial;
  crimsonMetalMat: THREE.MeshStandardMaterial;
  emeraldSealMat: THREE.MeshStandardMaterial;
  amberCoreMat: THREE.MeshStandardMaterial;
  cyanBeaconMat: THREE.MeshStandardMaterial;
  violetWatchMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
  cleanroomSuitMat: THREE.MeshStandardMaterial;
  visorGlassMat: THREE.MeshPhysicalMaterial;
  laserGreenMat: THREE.MeshBasicMaterial;
  laserCyanMat: THREE.MeshBasicMaterial;
  laserCrimsonMat: THREE.MeshBasicMaterial;
}

const _beamDir = new THREE.Vector3();
const _beamMid = new THREE.Vector3();
const _beamUp = new THREE.Vector3(0, 1, 0);
const _beamQuat = new THREE.Quaternion();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = repeatX > 1 || repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatX > 1 || repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Aligns a unit-height Y-axis cylinder/beam mesh cleanly between two world/local points.
 * Zero GC allocations per frame.
 */
export function alignBeamBetween(
  mesh: THREE.Object3D,
  start: THREE.Vector3,
  end: THREE.Vector3,
  radiusScale = 1
): void {
  _beamDir.subVectors(end, start);
  const len = _beamDir.length();
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  _beamMid.addVectors(start, end).multiplyScalar(0.5);
  mesh.position.copy(_beamMid);
  _beamDir.divideScalar(len);
  _beamQuat.setFromUnitVectors(_beamUp, _beamDir);
  mesh.quaternion.copy(_beamQuat);
  mesh.scale.set(radiusScale, len, radiusScale);
}

function createCleanroomTileMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const [b, bctx] = makeCanvas(size, size);

  ctx.fillStyle = '#bcc6d4';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#909090';
  bctx.fillRect(0, 0, size, size);

  const cells = 8;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const n = hash2d(col + 11, r + 5);
      const base = Math.round(196 + (n - 0.5) * 14);
      ctx.fillStyle = `rgb(${base - 4}, ${base}, ${base + 8})`;
      ctx.fillRect(col * step + 2, r * step + 2, step - 4, step - 4);

      // Subtle mineral anti-static cleanroom terrazzo flecks
      for (let f = 0; f < 10; f++) {
        const fx = col * step + 5 + hash2d(col * 17 + f, r * 13) * (step - 10);
        const fy = r * step + 5 + hash2d(col * 7, r * 29 + f) * (step - 10);
        ctx.fillStyle = f % 2 === 0 ? 'rgba(71, 85, 105, 0.09)' : 'rgba(255, 255, 255, 0.14)';
        ctx.fillRect(fx, fy, 3, 2);
      }

      ctx.strokeStyle = 'rgba(71, 85, 105, 0.34)';
      ctx.lineWidth = 2;
      ctx.strokeRect(col * step + 1, r * step + 1, step - 2, step - 2);

      bctx.fillStyle = '#d4d4d4';
      bctx.fillRect(col * step + 3, r * step + 3, step - 6, step - 6);
      bctx.strokeStyle = '#3c3c3c';
      bctx.lineWidth = 3;
      bctx.strokeRect(col * step + 1, r * step + 1, step - 2, step - 2);
    }
  }

  const map = configureTexture(new THREE.CanvasTexture(c), true, 5, 3);
  const bumpMap = configureTexture(new THREE.CanvasTexture(b), false, 5, 3);
  track.push(map, bumpMap);
  return { map, bumpMap };
}

function createWallPanelMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [c, ctx] = makeCanvas(512, 256);
  const [b, bctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#c4cedb';
  ctx.fillRect(0, 0, 512, 256);
  bctx.fillStyle = '#c8c8c8';
  bctx.fillRect(0, 0, 512, 256);

  // Cleanroom composite acoustic wall panels with crisp architectural seams
  for (let x = 0; x < 512; x += 128) {
    const shade = (x / 128) % 2 === 0 ? '#c8d2df' : '#bfc9d7';
    ctx.fillStyle = shade;
    ctx.fillRect(x + 2, 2, 124, 252);
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, 1, 126, 254);

    bctx.strokeStyle = '#484848';
    bctx.lineWidth = 3;
    bctx.strokeRect(x + 1, 1, 126, 254);
  }
  // Horizontal wainscot seam
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.36)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 172);
  ctx.lineTo(512, 172);
  ctx.stroke();

  const map = configureTexture(new THREE.CanvasTexture(c), true, 3, 1);
  const bumpMap = configureTexture(new THREE.CanvasTexture(b), false, 3, 1);
  track.push(map, bumpMap);
  return { map, bumpMap };
}

function createBrushedMetalTexture(
  baseHex: string,
  streakHex: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = streakHex;
  for (let i = 0; i < 220; i++) {
    ctx.globalAlpha = 0.06 + (i % 5) * 0.022;
    ctx.beginPath();
    const y = (i * 19) % 256;
    ctx.moveTo(0, y);
    ctx.lineTo(256, y + ((i % 3) - 1) * 1.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = configureTexture(new THREE.CanvasTexture(c), true, 2, 2);
  track.push(tex);
  return tex;
}

function createWalnutMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);

  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 3) {
    const wave = Math.sin(y * 0.055) * 10 + Math.cos(y * 0.14) * 4;
    const tone = hash2d(y, 3.1);
    ctx.strokeStyle =
      tone > 0.55
        ? `rgba(38, 22, 11, ${0.28 + tone * 0.22})`
        : `rgba(136, 88, 48, ${0.14 + tone * 0.16})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + wave, 340, y - wave * 0.6, 512, y);
    ctx.stroke();

    const bv = Math.round(115 + (tone - 0.5) * 42);
    bctx.strokeStyle = `rgb(${bv}, ${bv}, ${bv})`;
    bctx.lineWidth = 2;
    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(512, y);
    bctx.stroke();
  }

  const map = configureTexture(new THREE.CanvasTexture(c), true, 2, 1);
  const bumpMap = configureTexture(new THREE.CanvasTexture(b), false, 2, 1);
  track.push(map, bumpMap);
  return { map, bumpMap };
}

function createPcbCircuitTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#0d3b2e';
  ctx.fillRect(0, 0, 512, 320);

  // Subtle fiberglass weave
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 0; y < 320; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Gold copper PCB traces
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    const y = 26 + i * 20;
    ctx.beginPath();
    ctx.moveTo(18, y);
    ctx.lineTo(140 + (i % 4) * 30, y);
    ctx.lineTo(170 + (i % 4) * 30, y + (i % 2 === 0 ? 12 : -12));
    ctx.lineTo(494, y + (i % 2 === 0 ? 12 : -12));
    ctx.stroke();
  }

  // Solder pads & QFP IC footprints
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.fillRect(62, 108, 72, 72);
  ctx.strokeRect(62, 108, 72, 72);
  ctx.fillRect(346, 86, 94, 94);
  ctx.strokeRect(346, 86, 94, 94);

  ctx.fillStyle = '#eab308';
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.arc(36 + i * 29, 286, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createPhoneLcdTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 280);
  const bg = ctx.createLinearGradient(0, 0, 0, 280);
  bg.addColorStop(0, '#091526');
  bg.addColorStop(1, '#0f213b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 280);

  // Top status bar
  ctx.fillStyle = '#0f2d52';
  ctx.fillRect(0, 0, 512, 54);
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(30, 27, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 24px ui-monospace, monospace';
  ctx.fillText('3CXDesktopApp v18.12.407', 52, 35, 340);
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  ctx.fillText('14:08', 490, 35);

  // Main call line display
  ctx.textAlign = 'left';
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 28px ui-monospace, monospace';
  ctx.fillText('EXT 4102 · CORP\\d.chen', 26, 114, 460);
  ctx.fillStyle = '#86efac';
  ctx.font = '600 22px ui-monospace, monospace';
  ctx.fillText('EV AUTHENTICODE: VALID (3CX LTD)', 26, 158, 460);

  // Softkeys footer
  const keys = ['LINES', 'CONTACTS', 'TRANSFER', 'STATUS'];
  keys.forEach((k, idx) => {
    const kx = 18 + idx * 122;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.fillRect(kx, 206, 110, 52);
    ctx.strokeRect(kx, 206, 110, 52);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(k, kx + 55, 238, 96);
  });

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createTradingMonitorTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 288);
  ctx.fillStyle = '#0b111e';
  ctx.fillRect(0, 0, 512, 288);

  // Grid lines
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
  ctx.lineWidth = 1;
  for (let y = 44; y < 260; y += 36) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(496, y);
    ctx.stroke();
  }

  // Header
  ctx.fillStyle = '#172033';
  ctx.fillRect(0, 0, 512, 38);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px ui-monospace, monospace';
  ctx.fillText('WKS-TRD-14 · TRADING TERMINAL · 10.10.8.41', 16, 25, 480);

  // Candlesticks
  const candles = [180, 165, 172, 154, 146, 158, 134, 128, 140, 118, 122, 104, 112, 92];
  candles.forEach((cy, i) => {
    const x = 36 + i * 33;
    const prev = i > 0 ? candles[i - 1] : cy + 12;
    const up = cy <= prev;
    ctx.strokeStyle = up ? '#10b981' : '#f43f5e';
    ctx.fillStyle = up ? '#10b981' : '#f43f5e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 7, cy - 18);
    ctx.lineTo(x + 7, cy + 32);
    ctx.stroke();
    ctx.fillRect(x, Math.min(cy, prev), 14, Math.max(10, Math.abs(prev - cy) + 8));
  });

  // Footer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 15px ui-monospace, monospace';
  ctx.fillText('CHROME: SIGNED IN · EXCHANGE VAULT OPEN', 16, 274, 480);

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createKeycardTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 160);
  const g = ctx.createLinearGradient(0, 0, 256, 160);
  g.addColorStop(0, '#0369a1');
  g.addColorStop(0.55, '#0284c7');
  g.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 160);

  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 244, 148);

  // Gold EMV chip
  ctx.fillStyle = '#eab308';
  ctx.fillRect(24, 52, 44, 34);
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 52, 44, 34);
  ctx.beginPath();
  ctx.moveTo(24, 69);
  ctx.lineTo(68, 69);
  ctx.moveTo(46, 52);
  ctx.lineTo(46, 86);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px ui-monospace, monospace';
  ctx.fillText('LOGIN DATA', 84, 68, 152);
  ctx.fillStyle = '#bae6fd';
  ctx.font = '600 15px ui-monospace, monospace';
  ctx.fillText('CHROME / EDGE', 84, 94, 152);
  ctx.fillStyle = '#e0f2fe';
  ctx.font = '600 14px ui-monospace, monospace';
  ctx.fillText('CORP\\d.chen · DPAPI', 24, 130, 208);

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createGalleryIconPortraitTexture(
  tileIndex: number,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const labels = ['icon1.ico', 'icon5.ico', 'icon8.ico', 'icon12.ico', 'icon14.ico', 'icon15.ico'];
  const bgPairs: [string, string][] = [
    ['#e0f2fe', '#bae6fd'],
    ['#fef3c7', '#fde68a'],
    ['#dcfce7', '#bbf7d0'],
    ['#dbeafe', '#93c5fd'],
    ['#ede9fe', '#ddd6fe'],
    ['#f1f5f9', '#cbd5e1'],
  ];
  const [topC, botC] = bgPairs[tileIndex % bgPairs.length];
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, topC);
  g.addColorStop(1, botC);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle archival mat border
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.2)';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);

  // Innocent crisp Windows icon illustration per tile
  ctx.save();
  ctx.translate(128, 108);
  if (tileIndex === 0) {
    // Globe icon
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 56, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-56, 0);
    ctx.lineTo(56, 0);
    ctx.stroke();
  } else if (tileIndex === 1) {
    // Sunrise landscape icon
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(24, -22, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.moveTo(-64, 48);
    ctx.lineTo(-14, -18);
    ctx.lineTo(38, 48);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.moveTo(-6, 48);
    ctx.lineTo(36, -6);
    ctx.lineTo(68, 48);
    ctx.closePath();
    ctx.fill();
  } else if (tileIndex === 2) {
    // Headset icon
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 6, 44, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-52, 4, 18, 38);
    ctx.fillRect(34, 4, 18, 38);
  } else if (tileIndex === 3) {
    // Tile #4 (icon12.ico) — crisp heraldic shield/cloud icon (innocent face!)
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(48, -32);
    ctx.lineTo(42, 20);
    ctx.lineTo(0, 54);
    ctx.lineTo(-42, 20);
    ctx.lineTo(-48, -32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, -4, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (tileIndex === 4) {
    // Cloud icon
    ctx.fillStyle = '#6d28d9';
    ctx.beginPath();
    ctx.arc(-24, 14, 24, 0, Math.PI * 2);
    ctx.arc(8, 0, 32, 0, Math.PI * 2);
    ctx.arc(36, 16, 20, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bell icon
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(0, -10, 34, Math.PI, 0);
    ctx.lineTo(42, 34);
    ctx.lineTo(-42, 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(0, 42, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Caption band at bottom of portrait tile
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(16, 198, 224, 40);
  ctx.fillStyle = tileIndex === 3 ? '#7dd3fc' : '#e2e8f0';
  ctx.font = 'bold 22px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labels[tileIndex % labels.length], 128, 218, 204);

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createBase64StripTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 96);
  ctx.fillStyle = '#9f1239';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#fda4af';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 88);
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 26px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EOF> $3aHR0cHM6Ly9ha2Ft...', 256, 36, 476);
  ctx.fillStyle = '#ffe4e6';
  ctx.font = '600 20px ui-monospace, monospace';
  ctx.fillText('BASE64 C2 TRAILER', 256, 70, 476);
  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

function createFeedfaceBandTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 128);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 14, 512, 100);
  ctx.fillStyle = '#451a03';
  ctx.font = '800 34px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('0xFEEDFACE · 312KB RC4', 256, 64, 480);
  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  return tex;
}

export function createCleanroomPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): CleanroomPbrPalette {
  const floorMaps = createCleanroomTileMaps(track);
  const wallMaps = createWallPanelMaps(track);
  const steelTex = createBrushedMetalTexture('#6b7a8f', '#cbd5e1', track);
  const brassTex = createBrushedMetalTexture('#c6922d', '#fef08a', track);
  const walnutMaps = createWalnutMaps(track);
  const pcbTex = createPcbCircuitTexture(track);

  return {
    cleanFloorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.025,
      roughness: 0.48,
      metalness: 0.06,
    }),
    wallPanelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wallMaps.map,
      bumpMap: wallMaps.bumpMap,
      bumpScale: 0.02,
      roughness: 0.62,
      metalness: 0.05,
    }),
    trimMat: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.42,
      metalness: 0.68,
    }),
    anodizedDarkMat: new THREE.MeshStandardMaterial({
      color: 0x1e2530,
      roughness: 0.44,
      metalness: 0.72,
    }),
    conveyorSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.3,
      metalness: 0.82,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0x1e242d,
      roughness: 0.86,
      metalness: 0.06,
    }),
    phoneShellMat: new THREE.MeshPhysicalMaterial({
      color: 0xd9e0ea,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    }),
    phoneHandsetMat: new THREE.MeshStandardMaterial({
      color: 0x263142,
      roughness: 0.46,
      metalness: 0.14,
    }),
    pcbMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbTex,
      roughness: 0.44,
      metalness: 0.28,
    }),
    walnutDeskMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: walnutMaps.map,
      bumpMap: walnutMaps.bumpMap,
      bumpScale: 0.03,
      roughness: 0.5,
      metalness: 0.04,
    }),
    goldBrassMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x78350f,
      emissiveIntensity: 0.18,
    }),
    crimsonMetalMat: new THREE.MeshStandardMaterial({
      color: 0xd41c43,
      roughness: 0.3,
      metalness: 0.56,
      emissive: 0x9f1239,
      emissiveIntensity: 0.32,
    }),
    emeraldSealMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.22,
      metalness: 0.64,
      emissive: 0x059669,
      emissiveIntensity: 0.52,
    }),
    amberCoreMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.42,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
    }),
    cyanBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.36,
      emissive: 0x0284c7,
      emissiveIntensity: 0.62,
    }),
    violetWatchMat: new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.28,
      metalness: 0.46,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.48,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.68,
      ior: 1.52,
      thickness: 0.42,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: isSoftwareGl ? 0.48 : 0.88,
      depthWrite: false,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x141a24,
      roughness: 0.44,
      metalness: 0.62,
    }),
    cleanroomSuitMat: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.66,
      metalness: 0.04,
    }),
    visorGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 1.0,
    }),
    laserGreenMat: new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    laserCyanMat: new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
    laserCrimsonMat: new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    }),
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.44
): THREE.Mesh {
  const [c, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, `rgba(10, 15, 28, ${opacity})`);
  g.addColorStop(0.62, `rgba(10, 15, 28, ${opacity * 0.4})`);
  g.addColorStop(1, 'rgba(10, 15, 28, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.022;
  return mesh;
}

export function createCleanroomPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.72
): THREE.Group {
  const plaqueGroup = new THREE.Group();
  const [c, ctx] = makeCanvas(640, 180);

  const bg = ctx.createLinearGradient(0, 0, 640, 180);
  bg.addColorStop(0, '#0b1220');
  bg.addColorStop(1, '#111c2f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 640, 180);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 624, 164);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 604, 144);

  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 28, 10, 124);

  const maxW = 548;
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 33px ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 56, 68, maxW);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 23px ui-monospace, monospace';
  ctx.fillText(subtitle, 56, 124, maxW);

  const tex = configureTexture(new THREE.CanvasTexture(c), true, 1, 1);
  track.push(tex);

  // Anodized metal bezel backing (MOD-19 plaque framing depth >= 0.06)
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.08, height + 0.08, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.7 })
  );
  plaqueGroup.add(bezel);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      roughness: 0.36,
      metalness: 0.14,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.08,
    })
  );
  face.position.z = 0.038;
  plaqueGroup.add(face);

  return plaqueGroup;
}

export function buildCleanroomEnvironment(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  headerTitle = '3CX TELECOM CLEANROOM & TRADER DESK',
  headerSubtitle = 'PRE-SIGNING TAMPER · VALID EV SEAL · ICON GALLERY',
  headerAccent = '#10b981'
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.cleanFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  const backZ = -depth / 2 + 0.14;
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.4, 0.28),
    palette.wallPanelMat
  );
  backWall.position.set(0, 3.2, backZ);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Cleanroom baseboard kickplate along back wall
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.26, 0.12),
    palette.trimMat
  );
  baseboard.position.set(0, 0.13, backZ + 0.18);
  env.add(baseboard);

  // Even pilaster count (keeps x=0 completely clear for center plaques/monitors)
  const pilasterXs = [-7.8, -4.8, -1.8, 1.8, 4.8, 7.8].filter((x) => Math.abs(x) < width / 2 - 0.4);
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 6.4, 0.34),
      palette.conveyorSteelMat
    );
    pil.position.set(px, 3.2, backZ + 0.16);
    env.add(pil);
  }

  // Cleanroom overhead steel truss beam (rear-mounted, never occluding camera)
  const truss = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, 0.24, 0.34),
    palette.trimMat
  );
  truss.position.set(0, 5.9, backZ + 0.45);
  env.add(truss);

  // Cleanroom HEPA ceiling light bar fixtures along the rear truss
  for (const lx of [-5.2, 0, 5.2].filter((x) => Math.abs(x) < width / 2 - 1.5)) {
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.1, 0.44),
      palette.conveyorSteelMat
    );
    housing.position.set(lx, 6.08, backZ + 0.85);
    env.add(housing);
  }

  // Subtle dark floor alignment strip (offset on Y = 0.014 to avoid Z-fighting)
  const runner = new THREE.Mesh(
    new THREE.BoxGeometry(width - 2.2, 0.02, 2.35),
    palette.conveyorBeltMat
  );
  runner.position.set(0, 0.014, 0.2);
  env.add(runner);

  // Main rear wall cleanroom header plaque mounted proud of pilasters
  const topPlaque = createCleanroomPlaque(
    headerTitle,
    headerSubtitle,
    headerAccent,
    track,
    4.9,
    0.72
  );
  topPlaque.position.set(0, 5.38, backZ + 0.38);
  env.add(topPlaque);

  return env;
}

export interface ConveyorRig {
  group: THREE.Group;
  rollers: THREE.Mesh[];
  slats: THREE.Mesh[];
  length: number;
}

export function buildConveyorAssembly(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[],
  length: number,
  centerX: number,
  z = 0.2
): ConveyorRig {
  const group = new THREE.Group();
  group.position.set(centerX, 0, z);
  group.add(createContactShadow(length * 0.52, 1.15, track, 0.38));

  // Main side chassis beams
  for (const sz of [-0.94, 0.94]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.24, 0.14),
      palette.conveyorSteelMat
    );
    rail.position.set(0, 0.62, sz);
    rail.castShadow = true;
    group.add(rail);

    // Brushed top guide guardlip
    const lip = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.08, 0.06),
      palette.trimMat
    );
    lip.position.set(0, 0.78, sz * 0.98);
    group.add(lip);
  }

  // Support legs with rubber leveling feet
  const legCount = Math.max(2, Math.round(length / 3.4) + 1);
  for (let i = 0; i < legCount; i++) {
    const lx = -length / 2 + 0.6 + (i / (legCount - 1)) * (length - 1.2);
    for (const sz of [-0.82, 0.82]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.075, 0.54, 12),
        palette.trimMat
      );
      leg.position.set(lx, 0.27, sz);
      group.add(leg);
      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 0.06, 12),
        palette.darkChassisMat
      );
      foot.position.set(lx, 0.03, sz);
      group.add(foot);
    }
    const crossBrace = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.08, 1.64),
      palette.trimMat
    );
    crossBrace.position.set(lx, 0.22, 0);
    group.add(crossBrace);
  }

  // Belt bed surface
  const beltDeck = new THREE.Mesh(
    new THREE.BoxGeometry(length - 0.16, 0.14, 1.72),
    palette.conveyorBeltMat
  );
  beltDeck.position.y = 0.66;
  beltDeck.receiveShadow = true;
  group.add(beltDeck);

  // Rotating stainless end rollers
  const rollers: THREE.Mesh[] = [];
  for (const sx of [-length / 2 + 0.08, length / 2 - 0.08]) {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 1.78, 16),
      palette.conveyorSteelMat
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(sx, 0.66, 0);
    group.add(roller);
    rollers.push(roller);
  }

  // Animated ribbed conveyor slats
  const slats: THREE.Mesh[] = [];
  const slatCount = Math.max(8, Math.floor(length * 1.4));
  for (let i = 0; i < slatCount; i++) {
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.024, 1.66),
      palette.trimMat
    );
    const sx = -length / 2 + 0.3 + (i / slatCount) * (length - 0.6);
    slat.position.set(sx, 0.742, 0);
    group.add(slat);
    slats.push(slat);
  }

  return { group, rollers, slats, length };
}

export function animateConveyorSlats(rig: ConveyorRig, progress: number): void {
  const span = rig.length - 0.6;
  const shift = progress * 4.5;
  rig.slats.forEach((slat, i) => {
    const base = (i / rig.slats.length) * span;
    const x = -span / 2 + ((base + shift) % span);
    slat.position.x = x;
  });
  rig.rollers.forEach((r) => {
    r.rotation.z = -shift * 4.2;
  });
}

export interface SabotageArmRig {
  group: THREE.Group;
  ventHousing: THREE.Group;
  telescopingBoom: THREE.Group;
  pincerLeft: THREE.Mesh;
  pincerRight: THREE.Mesh;
  carriedPayload: THREE.Group;
}

export function buildSabotageArmAssembly(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): SabotageArmRig {
  const group = new THREE.Group();

  // Upstream supplier chute vent mounted overhead (X_TRADER cascading breach)
  const ventHousing = new THREE.Group();
  const ductBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.62, 1.35),
    palette.anodizedDarkMat
  );
  ventHousing.add(ductBox);

  // Louvered vent trim & crimson-amber breach collar
  const collar = new THREE.Mesh(
    new THREE.BoxGeometry(1.66, 0.14, 1.46),
    palette.crimsonMetalMat
  );
  collar.position.y = -0.32;
  ventHousing.add(collar);

  const ventPlaque = createCleanroomPlaque(
    'UPSTREAM CHUTE',
    'X_TRADER BREACH',
    '#e11d48',
    track,
    1.48,
    0.4
  );
  ventPlaque.position.set(0, 0.04, 0.7);
  ventHousing.add(ventPlaque);
  group.add(ventHousing);

  // Articulated matte-black robotic sabotage boom
  const telescopingBoom = new THREE.Group();
  telescopingBoom.position.y = -0.36;

  const turret = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.28, 16),
    palette.darkChassisMat
  );
  turret.position.y = -0.14;
  telescopingBoom.add(turret);

  const upperTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.18, 1.15, 14),
    palette.darkChassisMat
  );
  upperTube.position.y = -0.78;
  telescopingBoom.add(upperTube);

  const elbowJoint = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.24, 16),
    palette.crimsonMetalMat
  );
  elbowJoint.rotation.x = Math.PI / 2;
  elbowJoint.position.y = -1.36;
  telescopingBoom.add(elbowJoint);

  const lowerShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.12, 0.92, 14),
    palette.anodizedDarkMat
  );
  lowerShaft.position.y = -1.82;
  telescopingBoom.add(lowerShaft);

  const wristHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.18, 0.42),
    palette.crimsonMetalMat
  );
  wristHead.position.y = -2.3;
  telescopingBoom.add(wristHead);

  const pincerLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.34, 0.26),
    palette.conveyorSteelMat
  );
  pincerLeft.position.set(-0.24, -2.52, 0);
  telescopingBoom.add(pincerLeft);

  const pincerRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.34, 0.26),
    palette.conveyorSteelMat
  );
  pincerRight.position.set(0.24, -2.52, 0);
  telescopingBoom.add(pincerRight);

  // Miniature rigged gear + amber capsule held between pincers before release!
  const carriedPayload = new THREE.Group();
  carriedPayload.position.set(0, -2.56, 0);
  const miniGear = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.09, 14),
    palette.goldBrassMat
  );
  miniGear.position.x = -0.14;
  carriedPayload.add(miniGear);
  const miniPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.15, 0),
    palette.amberCoreMat
  );
  miniPrism.position.x = 0.14;
  carriedPayload.add(miniPrism);
  telescopingBoom.add(carriedPayload);

  group.add(telescopingBoom);

  return { group, ventHousing, telescopingBoom, pincerLeft, pincerRight, carriedPayload };
}

export interface VoipPhoneRig {
  group: THREE.Group;
  lidPivot: THREE.Group;
  interiorBay: THREE.Group;
  hologramSeal: THREE.Group;
  sealFlashRing: THREE.Mesh;
  riggedGear: THREE.Group;
  extractorFork: THREE.Group;
  prismTop: THREE.Mesh;
  amberCore: THREE.Group;
  cipherRibbon: THREE.Group;
  hoverRadio: THREE.Group;
  radioEmitLocal: THREE.Vector3;
}

export function buildVoipPhoneUnit(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): VoipPhoneRig {
  const group = new THREE.Group();

  // Rubber anti-slip pads under phone chassis
  for (const [fx, fz] of [
    [-0.95, -0.62],
    [0.95, -0.62],
    [-0.95, 0.62],
    [0.95, 0.62],
  ]) {
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.1, 0.05, 10),
      palette.darkChassisMat
    );
    pad.position.set(fx, 0.025, fz);
    group.add(pad);
  }

  // Lower matte-white VoIP desktop phone chassis body
  const baseBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.42, 1.56),
    palette.phoneShellMat
  );
  baseBody.position.y = 0.25;
  baseBody.castShadow = true;
  baseBody.receiveShadow = true;
  group.add(baseBody);

  // Dark metallic accent waist bezel
  const waistTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.07, 1.6),
    palette.trimMat
  );
  waistTrim.position.y = 0.44;
  group.add(waistTrim);

  // Internal cutaway cavity group (hidden whenever lid is sealed shut so parts never poke through lid)
  const interiorBay = new THREE.Group();
  group.add(interiorBay);

  // Internal realistic green-and-gold PCB tray inside phone cutaway cavity
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.05, 1.28),
    palette.pcbMat
  );
  pcb.position.set(0.2, 0.48, 0.02);
  interiorBay.add(pcb);

  // Sculpted VoIP Handset resting in left cradle (earpiece + arched bridge + mouthpiece!)
  const handsetGroup = new THREE.Group();
  handsetGroup.position.set(-0.88, 0.56, 0);
  const cradleBed = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.16, 1.44),
    palette.anodizedDarkMat
  );
  cradleBed.position.y = -0.06;
  handsetGroup.add(cradleBed);

  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.92),
    palette.phoneHandsetMat
  );
  grip.position.y = 0.18;
  grip.castShadow = true;
  handsetGroup.add(grip);

  for (const hz of [-0.52, 0.52]) {
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.16, 0.24, 16),
      palette.phoneHandsetMat
    );
    cup.position.set(0, 0.1, hz);
    cup.castShadow = true;
    handsetGroup.add(cup);
  }
  group.add(handsetGroup);

  // Rigged brass audio-codec gear with 10 crimson machined teeth (ffmpeg.dll)
  const riggedGear = new THREE.Group();
  riggedGear.position.set(-0.22, 0.58, 0.06);
  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.24, 12),
    palette.conveyorSteelMat
  );
  riggedGear.add(spindle);
  const gearDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.13, 20),
    palette.goldBrassMat
  );
  riggedGear.add(gearDisc);
  const gearRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.026, 8, 20),
    palette.anodizedDarkMat
  );
  gearRing.rotation.x = Math.PI / 2;
  gearRing.position.y = 0.07;
  riggedGear.add(gearRing);
  for (let i = 0; i < 10; i++) {
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.14, 0.095),
      palette.crimsonMetalMat
    );
    const a = (i / 10) * Math.PI * 2;
    tooth.position.set(Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32);
    tooth.rotation.y = -a;
    riggedGear.add(tooth);
  }
  interiorBay.add(riggedGear);

  // Articulated magnetic extractor fork extending from ffmpeg.dll gear toward d3dcompiler_47.dll prism
  const extractorFork = new THREE.Group();
  extractorFork.position.set(0.05, 0.62, 0.06);
  const forkRod = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.055, 0.08),
    palette.conveyorSteelMat
  );
  forkRod.position.x = 0.14;
  extractorFork.add(forkRod);
  for (const fz of [-0.09, 0.09]) {
    const prong = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.05, 0.04),
      palette.crimsonMetalMat
    );
    prong.position.set(0.38, 0, fz);
    extractorFork.add(prong);
  }
  interiorBay.add(extractorFork);

  // Frosted Crystal Prism Lens (d3dcompiler_47.dll) + Hidden Amber Wax Capsule (0xFEEDFACE)
  const prismBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.38, 0.14, 8),
    palette.conveyorSteelMat
  );
  prismBase.position.set(0.58, 0.57, 0.06);
  interiorBay.add(prismBase);

  const amberCore = new THREE.Group();
  amberCore.position.set(0.58, 0.76, 0.06);
  const amberCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.28, 16),
    palette.amberCoreMat
  );
  amberCore.add(amberCyl);
  const amberCap = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.03, 10, 20),
    palette.goldBrassMat
  );
  amberCap.rotation.x = Math.PI / 2;
  amberCore.add(amberCap);
  interiorBay.add(amberCore);

  const prismTop = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    palette.frostedGlassMat
  );
  prismTop.position.set(0.58, 0.94, 0.06);
  prismTop.renderOrder = 3;
  interiorBay.add(prismTop);

  // Spinning golden RC4 cipher ribbon spool (unwinding upward from amber core)
  const cipherRibbon = new THREE.Group();
  cipherRibbon.position.set(0.26, 1.2, 0.06);
  const spoolOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.036, 12, 32),
    palette.amberCoreMat
  );
  spoolOuter.rotation.x = Math.PI / 2;
  cipherRibbon.add(spoolOuter);
  const spoolInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.024, 10, 24),
    palette.goldBrassMat
  );
  spoolInner.rotation.x = Math.PI * 0.35;
  cipherRibbon.add(spoolInner);
  group.add(cipherRibbon);

  // Hovering unbacked holographic micro-radio (VirtualAlloc MEM_PRIVATE RWX @ 0x000001C948200000)
  const hoverRadio = new THREE.Group();
  hoverRadio.position.set(0.24, 1.72, 0.06);
  const radioChassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.28, 0.34),
    palette.anodizedDarkMat
  );
  hoverRadio.add(radioChassis);
  const radioCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.16, 0.37),
    palette.cyanBeaconMat
  );
  hoverRadio.add(radioCore);
  const antenna = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.028, 0.44, 10),
    palette.goldBrassMat
  );
  antenna.position.set(0.18, 0.34, 0);
  hoverRadio.add(antenna);
  const antennaTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    palette.cyanBeaconMat
  );
  antennaTip.position.set(0.18, 0.56, 0);
  hoverRadio.add(antennaTip);
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.024, 10, 28),
    palette.crimsonMetalMat
  );
  orbitRing.rotation.x = Math.PI / 2;
  hoverRadio.add(orbitRing);
  group.add(hoverRadio);

  // Hinged Matte-White Cutaway Top Shell Lid with LCD Screen, Tactile Keypad & Genuine EV Hologram Seal
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.48, -0.76);

  const lidSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.74, 0.14, 1.5),
    palette.phoneShellMat
  );
  lidSlab.position.set(0.24, 0.07, 0.76);
  lidSlab.castShadow = true;
  lidPivot.add(lidSlab);

  // Realistic VoIP LCD display bezel + CanvasTexture UI
  const lcdBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.05, 0.58),
    palette.anodizedDarkMat
  );
  lcdBezel.position.set(0.08, 0.15, 0.46);
  lidPivot.add(lcdBezel);

  const lcdTex = createPhoneLcdTexture(track);
  const lcdScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.88, 0.5),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: lcdTex,
      roughness: 0.25,
      metalness: 0.08,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.12,
    })
  );
  lcdScreen.rotation.x = -Math.PI / 2;
  lcdScreen.position.set(0.08, 0.178, 0.46);
  lidPivot.add(lcdScreen);

  // Tactile 3x4 keypad grid on lower half of phone lid
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 3; col++) {
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.04, 0.09),
        palette.phoneHandsetMat
      );
      btn.position.set(-0.18 + col * 0.22, 0.15, 0.92 + r * 0.14);
      lidPivot.add(btn);
    }
  }

  // Genuine Embossed Emerald-Gold Authenticode Hologram Seal (fluted brass rim + emerald core!)
  const hologramSeal = new THREE.Group();
  hologramSeal.position.set(0.76, 0.16, 0.96);
  const sealRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.3, 0.045, 20),
    palette.goldBrassMat
  );
  hologramSeal.add(sealRim);
  const sealJewel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16),
    palette.emeraldSealMat
  );
  hologramSeal.add(sealJewel);
  hologramSeal.visible = false;
  lidPivot.add(hologramSeal);

  const sealFlashRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.03, 10, 28),
    palette.goldBrassMat
  );
  sealFlashRing.rotation.x = Math.PI / 2;
  sealFlashRing.position.set(0.76, 0.19, 0.96);
  sealFlashRing.visible = false;
  lidPivot.add(sealFlashRing);

  group.add(lidPivot);

  return {
    group,
    lidPivot,
    interiorBay,
    hologramSeal,
    sealFlashRing,
    riggedGear,
    extractorFork,
    prismTop,
    amberCore,
    cipherRibbon,
    hoverRadio,
    radioEmitLocal: new THREE.Vector3(0.42, 2.28, 0.06),
  };
}

export interface HologramPressRig {
  group: THREE.Group;
  ramGroup: THREE.Group;
  statusLamp: THREE.Mesh;
}

export function buildHologramPressMachine(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): HologramPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.65, 1.25, track, 0.42));

  // Heavy precision plinth
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.24, 2.1),
    palette.conveyorSteelMat
  );
  base.position.y = 0.12;
  base.receiveShadow = true;
  group.add(base);

  // Rear-positioned twin columns + chrome guide rods (100% open front sightline per MOD-19!)
  for (const sx of [-1.14, 1.14]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.25, 0.34),
      palette.trimMat
    );
    col.position.set(sx, 1.74, -0.78);
    col.castShadow = true;
    group.add(col);

    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 3.05, 12),
      palette.conveyorSteelMat
    );
    rod.position.set(sx * 0.78, 1.72, -0.58);
    group.add(rod);
  }

  // Cantilevered heavy press crown head
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(2.78, 0.48, 1.78),
    palette.conveyorSteelMat
  );
  crown.position.set(0, 3.36, -0.06);
  crown.castShadow = true;
  group.add(crown);

  // Brass hydraulic manifold cap atop crown
  const manifold = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.5, 0.36, 18),
    palette.goldBrassMat
  );
  manifold.position.set(0, 3.78, 0.02);
  group.add(manifold);

  const plaque = createCleanroomPlaque(
    'EV SIGNING PRESS',
    '3CX LTD · DIGICERT',
    '#eab308',
    track,
    2.25,
    0.52
  );
  plaque.position.set(0, 3.36, 0.88);
  group.add(plaque);

  // Descending hydraulic stamping ram + brass embossing die
  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 2.48, 0.06);
  const piston = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1.25, 16),
    palette.conveyorSteelMat
  );
  piston.position.y = 0.54;
  ramGroup.add(piston);
  const dieCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.52, 0.22, 24),
    palette.goldBrassMat
  );
  ramGroup.add(dieCollar);
  const dieFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20),
    palette.emeraldSealMat
  );
  dieFace.position.y = -0.13;
  ramGroup.add(dieFace);
  group.add(ramGroup);

  // Status beacon dome
  const statusLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 14),
    palette.emeraldSealMat
  );
  statusLamp.position.set(1.18, 3.74, 0.45);
  group.add(statusLamp);

  return { group, ramGroup, statusLamp };
}

export interface QualityInspectorRig {
  group: THREE.Group;
  scannerArmPivot: THREE.Group;
  waveArmPivot: THREE.Group;
  laserFan: THREE.Mesh;
  passLight: THREE.Mesh;
}

/**
 * Cleanroom Quality Inspector holding a green laser scanner wand who inspects the
 * genuine 3CX EV Authenticode hologram seal and waves the tampered phone straight through.
 */
export function buildQualityInspectorStation(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): QualityInspectorRig {
  const group = new THREE.Group();
  group.add(createContactShadow(0.95, 0.75, track, 0.42));

  // Standing cleanroom technician figure (composite PBR multi-part figure)
  const boots = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.18, 0.36),
    palette.anodizedDarkMat
  );
  boots.position.y = 0.09;
  group.add(boots);

  for (const lx of [-0.15, 0.15]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.1, 0.88, 12),
      palette.cleanroomSuitMat
    );
    leg.position.set(lx, 0.62, 0);
    leg.castShadow = true;
    group.add(leg);
  }

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.27, 0.24, 0.86, 16),
    palette.cleanroomSuitMat
  );
  torso.position.y = 1.48;
  torso.castShadow = true;
  group.add(torso);

  // Cleanroom badge lanyard stripe
  const chestBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.22, 0.04),
    palette.emeraldSealMat
  );
  chestBadge.position.set(0.1, 1.56, 0.25);
  group.add(chestBadge);

  // Cleanroom hood & tinted visor helmet
  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 18, 16),
    palette.cleanroomSuitMat
  );
  helmet.position.y = 2.12;
  helmet.castShadow = true;
  group.add(helmet);

  const visor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.18, 16, 1, false, -0.9, 1.8),
    palette.visorGlassMat
  );
  visor.position.set(0, 2.13, 0.06);
  group.add(visor);

  // Right arm holding green handheld laser scanner wand
  const scannerArmPivot = new THREE.Group();
  scannerArmPivot.position.set(-0.32, 1.74, 0.06);
  const armMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.07, 0.56, 10),
    palette.cleanroomSuitMat
  );
  armMesh.rotation.x = Math.PI * 0.36;
  armMesh.position.set(0, -0.14, 0.24);
  scannerArmPivot.add(armMesh);

  const wandHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.18, 0.24),
    palette.anodizedDarkMat
  );
  wandHandle.position.set(0, -0.24, 0.54);
  scannerArmPivot.add(wandHandle);

  const wandLens = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.06, 0.06),
    palette.emeraldSealMat
  );
  wandLens.position.set(0, -0.22, 0.66);
  scannerArmPivot.add(wandLens);

  // Crisp translucent green scanning fan beam aimed down onto the phone seal
  const laserFan = new THREE.Mesh(
    new THREE.ConeGeometry(0.46, 1.15, 4, 1, true),
    palette.laserGreenMat
  );
  laserFan.position.set(0, -0.68, 0.94);
  laserFan.rotation.x = -0.46;
  laserFan.visible = false;
  scannerArmPivot.add(laserFan);
  group.add(scannerArmPivot);

  // Left arm waving unit through on green approval
  const waveArmPivot = new THREE.Group();
  waveArmPivot.position.set(0.32, 1.74, 0.04);
  const leftArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.07, 0.56, 10),
    palette.cleanroomSuitMat
  );
  leftArm.position.set(0.12, -0.22, 0.06);
  leftArm.rotation.z = 0.35;
  waveArmPivot.add(leftArm);
  group.add(waveArmPivot);

  // Slim verification kiosk post beside inspector
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 1.85, 12),
    palette.conveyorSteelMat
  );
  post.position.set(0.76, 0.92, -0.15);
  group.add(post);

  const passLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 14, 14),
    palette.emeraldSealMat
  );
  passLight.position.set(0.76, 1.92, -0.15);
  group.add(passLight);

  const kioskSign = createCleanroomPlaque('EV SEAL CHECK', 'SIGNED = TRUE', '#10b981', track, 1.38, 0.42);
  kioskSign.position.set(0.76, 1.48, -0.06);
  group.add(kioskSign);

  return { group, scannerArmPivot, waveArmPivot, laserFan, passLight };
}

export function buildTraderDeskAssembly(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[],
  width = 4.2,
  depth = 2.3,
  includeMonitor = true,
  monitorOffsetX?: number
): THREE.Group {
  const desk = new THREE.Group();
  desk.add(createContactShadow(width * 0.55, depth * 0.58, track, 0.42));

  const top = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.16, depth),
    palette.walnutDeskMat
  );
  top.position.y = 0.88;
  top.castShadow = true;
  top.receiveShadow = true;
  desk.add(top);

  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.36, 0.1, depth - 0.36),
    palette.anodizedDarkMat
  );
  apron.position.y = 0.76;
  desk.add(apron);

  for (const sx of [-width / 2 + 0.26, width / 2 - 0.26]) {
    const legFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.8, depth - 0.36),
      palette.trimMat
    );
    legFrame.position.set(sx, 0.4, 0);
    legFrame.castShadow = true;
    desk.add(legFrame);
  }

  if (includeMonitor) {
    const monGroup = new THREE.Group();
    monGroup.position.set(monitorOffsetX ?? width * 0.22, 0.96, -depth * 0.32);
    const standFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.05, 0.42),
      palette.conveyorSteelMat
    );
    standFoot.position.y = 0.025;
    monGroup.add(standFoot);
    const standNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.56, 0.1),
      palette.trimMat
    );
    standNeck.position.set(0, 0.3, -0.1);
    monGroup.add(standNeck);
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.02, 0.08),
      palette.anodizedDarkMat
    );
    bezel.position.set(0, 0.84, -0.05);
    bezel.castShadow = true;
    monGroup.add(bezel);
    const screenTex = createTradingMonitorTexture(track);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.64, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: screenTex,
        roughness: 0.22,
        metalness: 0.08,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.1,
      })
    );
    screen.position.set(0, 0.84, -0.005);
    monGroup.add(screen);
    desk.add(monGroup);
  }

  return desk;
}

export function buildBrowserKeycard(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): THREE.Group {
  const cardGroup = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.045, 0.36),
    palette.cyanBeaconMat
  );
  cardGroup.add(body);
  const faceTex = createKeycardTexture(track);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.34),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: faceTex,
      roughness: 0.28,
      metalness: 0.18,
      emissive: 0x0284c7,
      emissiveIntensity: 0.16,
    })
  );
  face.rotation.x = -Math.PI / 2;
  face.position.y = 0.025;
  cardGroup.add(face);
  return cardGroup;
}

export interface IconGalleryRig {
  group: THREE.Group;
  tile4Pivot: THREE.Group;
  crimsonStrip: THREE.Group;
  tile4TargetLocal: THREE.Vector3;
}

export function buildIconGalleryWall(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): IconGalleryRig {
  const group = new THREE.Group();
  group.add(createContactShadow(2.35, 0.72, track, 0.36));

  // Architectural walnut-and-steel gallery wall display unit
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(4.45, 0.28, 0.56),
    palette.trimMat
  );
  plinth.position.y = 0.14;
  group.add(plinth);

  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(4.3, 3.15, 0.24),
    palette.walnutDeskMat
  );
  backing.position.y = 1.86;
  backing.castShadow = true;
  backing.receiveShadow = true;
  group.add(backing);

  // Brass picture rail + twin gallery spotlights on top
  const brassRail = new THREE.Mesh(
    new THREE.BoxGeometry(4.36, 0.1, 0.32),
    palette.goldBrassMat
  );
  brassRail.position.set(0, 3.46, 0.04);
  group.add(brassRail);

  for (const sx of [-1.25, 1.25]) {
    const lampArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.08, 0.44),
      palette.goldBrassMat
    );
    lampArm.position.set(sx, 3.54, 0.28);
    group.add(lampArm);
    const hood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.14, 0.18, 12),
      palette.anodizedDarkMat
    );
    hood.position.set(sx, 3.46, 0.48);
    hood.rotation.x = 0.45;
    group.add(hood);
  }

  const header = createCleanroomPlaque(
    'PUBLIC ICON GALLERY',
    'GITHUB IconStorages/images',
    '#38bdf8',
    track,
    3.9,
    0.54
  );
  header.position.set(0, 3.92, 0.12);
  group.add(header);

  const tile4Pivot = new THREE.Group();
  const crimsonStrip = new THREE.Group();
  const stripTex = createBase64StripTexture(track);
  const stripSlab = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.18, 0.05),
    palette.crimsonMetalMat
  );
  crimsonStrip.add(stripSlab);
  const stripLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.16),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: stripTex,
      roughness: 0.32,
      emissive: 0xe11d48,
      emissiveIntensity: 0.28,
    })
  );
  stripLabel.position.z = 0.028;
  crimsonStrip.add(stripLabel);

  const tile4TargetLocal = new THREE.Vector3(-1.26, 1.32, 0.24);

  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tx = -1.26 + col * 1.26;
    const ty = 2.66 - row * 1.34;

    const frameGroup = i === 3 ? tile4Pivot : new THREE.Group();
    frameGroup.position.set(tx, ty, 0.16);
    if (i === 3) {
      tile4TargetLocal.set(tx, ty, 0.24);
    }

    // Beveled gallery picture frame
    const frameOuter = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.96, 0.11),
      i === 3 ? palette.goldBrassMat : palette.anodizedDarkMat
    );
    frameGroup.add(frameOuter);

    const artTex = createGalleryIconPortraitTexture(i, track);
    const artFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.84, 0.78),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: artTex,
        roughness: 0.38,
        metalness: 0.05,
      })
    );
    artFace.position.z = 0.058;
    frameGroup.add(artFace);

    if (i === 3) {
      // Hidden crimson Base64 tail-strip tucked directly behind bottom border of tile #4
      crimsonStrip.position.set(0, -0.44, 0.04);
      frameGroup.add(crimsonStrip);
    }

    group.add(frameGroup);
  }

  return { group, tile4Pivot, crimsonStrip, tile4TargetLocal };
}

export interface GopuramVipVaultRig {
  group: THREE.Group;
  crownRing: THREE.Mesh;
  apertureLocal: THREE.Vector3;
}

export function buildGopuramVipVault(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): GopuramVipVaultRig {
  const group = new THREE.Group();

  // Tiered architectural crimson-and-gold octagonal vault tower (Gopuram selective backdoor)
  const lowerBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.84, 0.62, 8),
    palette.crimsonMetalMat
  );
  group.add(lowerBody);

  const upperTier = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.66, 0.44, 8),
    palette.anodizedDarkMat
  );
  upperTier.position.y = 0.52;
  group.add(upperTier);

  const spireCap = new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 0.38, 8),
    palette.goldBrassMat
  );
  spireCap.position.y = 0.92;
  group.add(spireCap);

  const crownRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.78, 0.06, 12, 28),
    palette.goldBrassMat
  );
  crownRing.rotation.x = Math.PI / 2;
  crownRing.position.y = 0.34;
  group.add(crownRing);

  const aperture = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.16, 0.24, 16),
    palette.amberCoreMat
  );
  aperture.position.y = -0.42;
  group.add(aperture);

  const badge = createCleanroomPlaque('GOPURAM VIP', 'CRYPTO / FINANCE', '#e11d48', track, 1.56, 0.42);
  badge.position.set(0, 0.05, 0.88);
  group.add(badge);

  return { group, crownRing, apertureLocal: new THREE.Vector3(0, -0.52, 0) };
}

export interface EdrWatchConsoleRig {
  group: THREE.Group;
  alertBeacons: THREE.Mesh[];
  frameMat: THREE.MeshStandardMaterial;
}

export function buildEdrWatchConsole(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[],
  title: string,
  subtitle: string
): EdrWatchConsoleRig {
  const group = new THREE.Group();
  const frameMat = palette.violetWatchMat.clone();

  const casing = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 0.98, 0.28),
    palette.anodizedDarkMat
  );
  group.add(casing);

  const trimBar = new THREE.Mesh(
    new THREE.BoxGeometry(3.52, 0.1, 0.32),
    frameMat
  );
  trimBar.position.y = 0.52;
  group.add(trimBar);

  const plaque = createCleanroomPlaque(title, subtitle, '#8b5cf6', track, 3.16, 0.72);
  plaque.position.set(0, 0, 0.16);
  group.add(plaque);

  const alertBeacons: THREE.Mesh[] = [];
  for (const sx of [-1.52, 1.52]) {
    const pod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.24, 14),
      frameMat
    );
    pod.position.set(sx, 0.66, 0.04);
    group.add(pod);
    alertBeacons.push(pod);
  }

  return { group, alertBeacons, frameMat };
}

export function createFeedfaceCylinderMesh(
  palette: CleanroomPbrPalette,
  track: THREE.Texture[]
): THREE.Mesh {
  const bandTex = createFeedfaceBandTexture(track);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: bandTex,
    roughness: 0.28,
    metalness: 0.35,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
  });
  return new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.68, 0.58, 24),
    [mat, palette.amberCoreMat, palette.amberCoreMat]
  );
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
