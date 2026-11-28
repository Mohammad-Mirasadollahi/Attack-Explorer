import * as THREE from 'three';

export interface HarborPbrPalette {
  stonePierMat: THREE.MeshStandardMaterial;
  graniteCopingMat: THREE.MeshStandardMaterial;
  harborWaterMat: THREE.MeshStandardMaterial;
  surfFoamMat: THREE.MeshStandardMaterial;
  seawallMasonryMat: THREE.MeshStandardMaterial;
  reefRockMat: THREE.MeshStandardMaterial;
  cliffDistantMat: THREE.MeshStandardMaterial;
  pineFoliageMat: THREE.MeshStandardMaterial;
  timberDeskMat: THREE.MeshStandardMaterial;
  oakFloorMat: THREE.MeshStandardMaterial;
  wainscotWallMat: THREE.MeshStandardMaterial;
  slateRoofMat: THREE.MeshStandardMaterial;
  copperPatinaMat: THREE.MeshStandardMaterial;
  brushedBrassMat: THREE.MeshStandardMaterial;
  wroughtIronMat: THREE.MeshStandardMaterial;
  galvanizedSteelMat: THREE.MeshStandardMaterial;
  shipHullMat: THREE.MeshStandardMaterial;
  shipRedStripeMat: THREE.MeshStandardMaterial;
  clerkCoatMat: THREE.MeshStandardMaterial;
  clerkSkinMat: THREE.MeshStandardMaterial;
  parchmentMat: THREE.MeshStandardMaterial;
  lighthouseWhiteMat: THREE.MeshStandardMaterial;
  lighthouseRedStripeMat: THREE.MeshStandardMaterial;
  crimsonExfilMat: THREE.MeshStandardMaterial;
  skySensorMat: THREE.MeshStandardMaterial;
  emeraldRpzMat: THREE.MeshStandardMaterial;
  amberLanternMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  skylightGlassMat: THREE.MeshPhysicalMaterial;
  darkSlateChassisMat: THREE.MeshStandardMaterial;
  pigeonBodyMat: THREE.MeshStandardMaterial;
  pigeonWingMat: THREE.MeshStandardMaterial;
  pigeonNeckMat: THREE.MeshStandardMaterial;
  waterTexture: THREE.CanvasTexture;
  hexSlipTexture: THREE.CanvasTexture;
  normalTagTexture: THREE.CanvasTexture;
  ledgerOpenTexture: THREE.CanvasTexture;
}

// ---------------------------------------------------------------------------
// Procedural Maritime Canvas Textures (Zero External 404s, Full Disposal)
// ---------------------------------------------------------------------------

function createCobblePierMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#536271';
    ctx.fillRect(0, 0, 512, 512);
    const shades = ['#6b7b8c', '#5f6f80', '#778796', '#566676', '#6d7a84'];
    for (let row = 0; row < 8; row++) {
      const offset = (row % 2) * 32;
      for (let col = -1; col < 9; col++) {
        const x = col * 64 + offset;
        const y = row * 64;
        const idx = Math.abs(row * 7 + col * 13) % shades.length;
        ctx.fillStyle = shades[idx];
        ctx.fillRect(x + 3, y + 3, 58, 58);
        // Subtle coastal sand/salt highlight on top edge
        ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
        ctx.fillRect(x + 4, y + 4, 56, 6);
        // Subtle shadow bevel on bottom edge
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.fillRect(x + 4, y + 54, 56, 6);
      }
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 3);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#d4d4d4';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#383838';
    bctx.lineWidth = 4;
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      const offset = (row % 2) * 16;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
      for (let col = 0; col <= 8; col++) {
        const x = (col * 32 + offset) % 256;
        bctx.beginPath();
        bctx.moveTo(x, y);
        bctx.lineTo(x, y + 32);
        bctx.stroke();
      }
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 3);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createSeawallStoneMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 512, 512);
    const stones = ['#7c8a96', '#6e7c89', '#8895a0', '#63717e', '#75828d'];
    const rowH = 64;
    for (let row = 0; row < 8; row++) {
      const shift = (row % 2) * 48;
      for (let col = -1; col < 6; col++) {
        const x = col * 96 + shift;
        const y = row * rowH;
        ctx.fillStyle = stones[Math.abs(row * 5 + col * 11) % stones.length];
        ctx.fillRect(x + 3, y + 3, 90, rowH - 6);
        // Sea-spray dampness toward bottom rows
        if (row >= 5) {
          ctx.fillStyle = 'rgba(20, 62, 72, 0.22)';
          ctx.fillRect(x + 3, y + 3, 90, rowH - 6);
        }
        ctx.fillStyle = 'rgba(241, 245, 249, 0.14)';
        ctx.fillRect(x + 4, y + 4, 88, 5);
      }
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#cfcfcf';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#353535';
    bctx.lineWidth = 4;
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      const shift = (row % 2) * 24;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
      for (let col = 0; col <= 6; col++) {
        const x = (col * 48 + shift) % 256;
        bctx.beginPath();
        bctx.moveTo(x, y);
        bctx.lineTo(x, y + 32);
        bctx.stroke();
      }
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 2);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createOceanWaterMap(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#0c4a6e');
    grad.addColorStop(0.5, '#0e6188');
    grad.addColorStop(1, '#083a5c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Layered coastal swell troughs and sunlit wave crests
    for (let i = 0; i < 64; i++) {
      const y = (i * 19 + (i % 3) * 7) % 512;
      const amp = 8 + (i % 5) * 3;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(186, 230, 253, 0.28)' : 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = i % 4 === 0 ? 3 : 2;
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 32) {
        const dy = Math.sin((x / 512) * Math.PI * 4 + i * 0.9) * amp;
        if (x === 0) ctx.moveTo(x, y + dy);
        else ctx.lineTo(x, y + dy);
      }
      ctx.stroke();
    }
    // Deep shadow swells
    for (let i = 0; i < 32; i++) {
      const y = (i * 31 + 11) % 512;
      ctx.strokeStyle = 'rgba(7, 37, 61, 0.34)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + 12, 340, y - 12, 512, y);
      ctx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(9, 7);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 40; i++) {
      const y = (i * 13) % 256;
      bctx.strokeStyle = i % 2 === 0 ? '#c4c4c4' : '#4a4a4a';
      bctx.lineWidth = 4;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.quadraticCurveTo(128, y + (i % 2 === 0 ? 10 : -10), 256, y);
      bctx.stroke();
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(9, 7);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createOakTimberMaps(
  baseHex: string,
  grainHex: string,
  repeatX: number,
  repeatY: number,
  track: THREE.Texture[]
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    // Plank boards
    const plankCount = 6;
    const plankH = 512 / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const py = p * plankH;
      ctx.fillStyle = p % 2 === 0 ? 'rgba(255,237,213,0.06)' : 'rgba(28,15,6,0.08)';
      ctx.fillRect(0, py, 512, plankH);
      // Grain lines
      ctx.strokeStyle = grainHex;
      for (let g = 0; g < 16; g++) {
        ctx.globalAlpha = 0.14 + (g % 3) * 0.05;
        ctx.lineWidth = 1.5;
        const gy = py + 4 + (g / 16) * (plankH - 8);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(170, gy + (g % 2 === 0 ? 4 : -4), 340, gy - (g % 2 === 0 ? 3 : -3), 512, gy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // Plank seam
      ctx.fillStyle = 'rgba(24, 14, 8, 0.55)';
      ctx.fillRect(0, py, 512, 3);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#b0b0b0';
    bctx.fillRect(0, 0, 256, 256);
    const plankH = 256 / 6;
    for (let p = 0; p < 6; p++) {
      bctx.fillStyle = '#303030';
      bctx.fillRect(0, p * plankH, 256, 3);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createSlateRoofMap(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 256);
    const tones = ['#2c3c52', '#233144', '#33455d', '#1f2b3c'];
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      const offset = (row % 2) * 16;
      for (let col = -1; col < 9; col++) {
        const x = col * 32 + offset;
        ctx.fillStyle = tones[Math.abs(row * 3 + col * 7) % tones.length];
        ctx.fillRect(x + 1, y + 1, 30, 30);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
        ctx.fillRect(x + 1, y + 27, 30, 3);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  track.push(tex);
  return tex;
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
    for (let i = 0; i < 120; i++) {
      ctx.globalAlpha = 0.08 + (i % 3) * 0.03;
      const y = (i * 17) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  track.push(tex);
  return tex;
}

function createHexSlipTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Aged cream parchment slip with crimson wax border
    ctx.fillStyle = '#fff5f5';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 176);

    // Header band
    ctx.fillStyle = '#ffe4e6';
    ctx.fillRect(14, 14, 484, 42);
    ctx.fillStyle = '#9f1239';
    ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('RFC1035 · 56-CHAR HEX SLIP', 28, 42);

    // Scrambled hex chunks
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('4a9f2c8e71b0d3e5a6f19c28', 28, 98);
    ctx.fillStyle = '#be123c';
    ctx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('s14.cdn-metrics-sync.ex', 28, 138);

    // Crimson wax seal dot on right
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.arc(452, 118, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createNormalAddressTagTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f0fdf4';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#dcfce7';
    ctx.fillRect(14, 14, 484, 42);
    ctx.fillStyle = '#065f46';
    ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('CACHED HARBOR MAIL · H=2.9', 28, 42);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 30px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('mail.harbor.corp', 28, 108);
    ctx.fillStyle = '#047857';
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('docs.harbor.corp · TTL 3600s', 28, 148);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createOpenLedgerTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Parchment spread
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, 512, 384);
    // Center book gutter shadow
    const gutter = ctx.createLinearGradient(236, 0, 276, 0);
    gutter.addColorStop(0, 'rgba(120, 53, 15, 0)');
    gutter.addColorStop(0.5, 'rgba(78, 36, 10, 0.42)');
    gutter.addColorStop(1, 'rgba(120, 53, 15, 0)');
    ctx.fillStyle = gutter;
    ctx.fillRect(236, 0, 40, 384);

    // Ruled ledger lines on both pages
    ctx.strokeStyle = 'rgba(146, 64, 14, 0.25)';
    ctx.lineWidth = 2;
    for (let y = 56; y < 350; y += 26) {
      ctx.beginPath();
      ctx.moveTo(24, y);
      ctx.lineTo(234, y);
      ctx.moveTo(278, y);
      ctx.lineTo(488, y);
      ctx.stroke();
    }
    // Red ledger column margin
    ctx.strokeStyle = 'rgba(225, 29, 72, 0.45)';
    ctx.beginPath();
    ctx.moveTo(64, 24);
    ctx.lineTo(64, 360);
    ctx.moveTo(318, 24);
    ctx.lineTo(318, 360);
    ctx.stroke();

    // Ink headers & data entries
    ctx.fillStyle = '#451a03';
    ctx.font = '700 18px Georgia, serif';
    ctx.fillText('HARBOR LEDGER', 34, 42);
    ctx.fillText('CONFIDENTIAL', 292, 42);

    ctx.fillStyle = '#78350f';
    ctx.font = '600 14px ui-monospace, monospace';
    for (let i = 0; i < 8; i++) {
      ctx.fillText(`0${i + 1}  ACCT-94${i}  $84,2${i}0`, 30, 82 + i * 32);
      ctx.fillText(`KEY-${i + 1}  ${(0x4a9f + i * 19).toString(16)}..`, 288, 82 + i * 32);
    }

    // Cut guide dashed red line on right page
    ctx.strokeStyle = '#e11d48';
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 3;
    ctx.strokeRect(284, 142, 194, 48);
    ctx.setLineDash([]);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createBrassPlaqueTexture(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 144);
    // Corner brass rivets
    ctx.fillStyle = '#d4af37';
    for (const [rx, ry] of [
      [24, 24],
      [488, 24],
      [24, 136],
      [488, 136],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 256, 74);
    ctx.fillStyle = accentHex;
    ctx.font = '700 22px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(subtitle, 256, 118);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createHarborPbrPalette(
  trackTextures: THREE.Texture[],
  isSoftwareGl = false
): HarborPbrPalette {
  const cobble = createCobblePierMaps(trackTextures);
  const seawall = createSeawallStoneMaps(trackTextures);
  const ocean = createOceanWaterMap(trackTextures);
  const deskTimber = createOakTimberMaps('#8b5a2b', '#4e2c11', 2, 2, trackTextures);
  const floorTimber = createOakTimberMaps('#7c5230', '#4a2e17', 4, 4, trackTextures);
  const slateTex = createSlateRoofMap(trackTextures);
  const brassTex = createBrushedMetalMap('#cfa144', '#fef08a', trackTextures);
  const steelTex = createBrushedMetalMap('#94a3b8', '#f1f5f9', trackTextures);
  const hexSlipTexture = createHexSlipTexture(trackTextures);
  const normalTagTexture = createNormalAddressTagTexture(trackTextures);
  const ledgerOpenTexture = createOpenLedgerTexture(trackTextures);

  return {
    stonePierMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: cobble.map,
      bumpMap: cobble.bumpMap,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.06,
    }),
    graniteCopingMat: new THREE.MeshStandardMaterial({
      color: 0x9aa7b5,
      roughness: 0.78,
      metalness: 0.08,
    }),
    harborWaterMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: ocean.map,
      bumpMap: ocean.bumpMap,
      bumpScale: 0.06,
      roughness: 0.16,
      metalness: 0.28,
      envMapIntensity: 1.35,
    }),
    surfFoamMat: new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.22,
      roughness: 0.72,
      metalness: 0.0,
      transparent: true,
      opacity: 0.78,
    }),
    seawallMasonryMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: seawall.map,
      bumpMap: seawall.bumpMap,
      bumpScale: 0.06,
      roughness: 0.84,
      metalness: 0.06,
    }),
    reefRockMat: new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.92,
      metalness: 0.05,
    }),
    cliffDistantMat: new THREE.MeshStandardMaterial({
      color: 0x5c7388,
      roughness: 0.94,
      metalness: 0.02,
    }),
    pineFoliageMat: new THREE.MeshStandardMaterial({
      color: 0x2d5a47,
      roughness: 0.88,
      metalness: 0.02,
    }),
    timberDeskMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: deskTimber.map,
      bumpMap: deskTimber.bumpMap,
      bumpScale: 0.03,
      roughness: 0.52,
      metalness: 0.06,
    }),
    oakFloorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorTimber.map,
      bumpMap: floorTimber.bumpMap,
      bumpScale: 0.035,
      roughness: 0.62,
      metalness: 0.04,
    }),
    wainscotWallMat: new THREE.MeshStandardMaterial({
      color: 0xe7dfd1,
      roughness: 0.88,
      metalness: 0.02,
    }),
    slateRoofMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: slateTex,
      roughness: 0.74,
      metalness: 0.14,
    }),
    copperPatinaMat: new THREE.MeshStandardMaterial({
      color: 0x2c8c7c,
      roughness: 0.44,
      metalness: 0.58,
    }),
    brushedBrassMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.24,
      metalness: 0.88,
    }),
    wroughtIronMat: new THREE.MeshStandardMaterial({
      color: 0x1e2530,
      roughness: 0.48,
      metalness: 0.82,
    }),
    galvanizedSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.34,
      metalness: 0.78,
    }),
    shipHullMat: new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      roughness: 0.58,
      metalness: 0.28,
    }),
    shipRedStripeMat: new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      roughness: 0.5,
      metalness: 0.15,
    }),
    clerkCoatMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.76,
      metalness: 0.08,
    }),
    clerkSkinMat: new THREE.MeshStandardMaterial({
      color: 0xf1c29b,
      roughness: 0.68,
      metalness: 0.02,
    }),
    parchmentMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.82,
      metalness: 0.02,
    }),
    lighthouseWhiteMat: new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.52,
      metalness: 0.04,
    }),
    lighthouseRedStripeMat: new THREE.MeshStandardMaterial({
      color: 0xc81e32,
      roughness: 0.46,
      metalness: 0.08,
    }),
    crimsonExfilMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      roughness: 0.3,
      metalness: 0.22,
    }),
    skySensorMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.9,
      roughness: 0.24,
      metalness: 0.32,
    }),
    emeraldRpzMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.95,
      roughness: 0.24,
      metalness: 0.26,
    }),
    amberLanternMat: new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      roughness: 0.18,
      metalness: 0.15,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      roughness: 0.14,
      metalness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.72,
      thickness: 0.18,
      ior: 1.48,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.88,
      depthWrite: false,
    }),
    skylightGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.1,
      metalness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.68,
      thickness: 0.22,
      transparent: true,
      opacity: isSoftwareGl ? 0.44 : 0.86,
      depthWrite: false,
    }),
    darkSlateChassisMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.56,
      metalness: 0.42,
    }),
    pigeonBodyMat: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.58,
      metalness: 0.08,
    }),
    pigeonWingMat: new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.62,
      metalness: 0.12,
    }),
    pigeonNeckMat: new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      roughness: 0.38,
      metalness: 0.36,
    }),
    waterTexture: ocean.map,
    hexSlipTexture,
    normalTagTexture,
    ledgerOpenTexture,
  };
}

// ---------------------------------------------------------------------------
// 1. Open Coastal Harbor World (NO Drywall Backwall — Open Sky & Sea Horizon)
// ---------------------------------------------------------------------------

export interface CoastalHarborWorldOptions {
  quayLeftX?: number;
  quayRightX?: number;
  quayDepth?: number;
  includeStreetlamps?: boolean;
  includeCargoProps?: boolean;
  includeHeadlands?: boolean;
}

export interface CoastalHarborWorld {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  lampGlows: THREE.Mesh[];
  buoyGroup: THREE.Group;
}

export function buildCoastalHarborWorld(
  palette: HarborPbrPalette,
  opts: CoastalHarborWorldOptions = {}
): CoastalHarborWorld {
  const {
    quayLeftX = -9.5,
    quayRightX = 1.8,
    quayDepth = 6.2,
    includeStreetlamps = true,
    includeCargoProps = true,
    includeHeadlands = true,
  } = opts;

  const group = new THREE.Group();
  const lampGlows: THREE.Mesh[] = [];

  // Vast animated Atlantic ocean surface stretching cleanly into horizon fog
  const waterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(110, 76),
    palette.harborWaterMat
  );
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(0, -0.02, -10);
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  // Subtle translucent sun-shimmer ribbon near horizon
  const shimmerMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });
  const shimmer = new THREE.Mesh(new THREE.PlaneGeometry(90, 6), shimmerMat);
  shimmer.rotation.x = -Math.PI / 2;
  shimmer.position.set(0, 0.0, -24);
  group.add(shimmer);

  // Stone Harbor Quay Pier (grounded from below waterline up to y = 0.28)
  const quayWidth = Math.max(2, quayRightX - quayLeftX);
  const quayCenterX = (quayLeftX + quayRightX) * 0.5;
  const quayDeck = new THREE.Mesh(
    new THREE.BoxGeometry(quayWidth, 0.52, quayDepth),
    palette.stonePierMat
  );
  quayDeck.position.set(quayCenterX, 0.02, 0.1);
  quayDeck.receiveShadow = true;
  quayDeck.castShadow = true;
  group.add(quayDeck);

  // Beveled granite coping stones along front & harbor edge
  const frontCoping = new THREE.Mesh(
    new THREE.BoxGeometry(quayWidth + 0.16, 0.14, 0.28),
    palette.graniteCopingMat
  );
  frontCoping.position.set(quayCenterX, 0.31, quayDepth * 0.5 + 0.04);
  frontCoping.receiveShadow = true;
  group.add(frontCoping);

  const seaCoping = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.16, quayDepth + 0.16),
    palette.graniteCopingMat
  );
  seaCoping.position.set(quayRightX + 0.02, 0.31, 0.1);
  seaCoping.receiveShadow = true;
  group.add(seaCoping);

  // Timber dock pilings + iron mooring bollards along the quay edge
  for (let i = 0; i < 4; i++) {
    const pz = -2.2 + i * 1.5;
    const piling = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 1.05, 10),
      palette.timberDeskMat
    );
    piling.position.set(quayRightX + 0.22, 0.16, pz);
    piling.castShadow = true;
    group.add(piling);

    if (i % 2 === 0) {
      const bollardBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.14, 0.24, 10),
        palette.wroughtIronMat
      );
      bollardBase.position.set(quayRightX - 0.32, 0.4, pz);
      group.add(bollardBase);
      const bollardCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.11, 0.08, 10),
        palette.wroughtIronMat
      );
      bollardCap.position.set(quayRightX - 0.32, 0.54, pz);
      group.add(bollardCap);
    }
  }

  // Harbor Cargo Crates & Oak Barrels sitting on the quay
  if (includeCargoProps) {
    const cratePos: [number, number, number, number][] = [
      [quayLeftX + 1.2, 0.56, -1.7, 0.56],
      [quayLeftX + 1.85, 0.48, -1.9, 0.42],
      [quayLeftX + 1.45, 1.02, -1.75, 0.38],
    ];
    for (const [cx, cy, cz, s] of cratePos) {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(s, s, s),
        palette.timberDeskMat
      );
      crate.position.set(cx, cy, cz);
      crate.rotation.y = (cx * 0.7) % 0.6;
      crate.castShadow = true;
      crate.receiveShadow = true;
      group.add(crate);
    }
    // Banded wooden barrels
    for (const [bx, bz] of [
      [quayLeftX + 2.45, -1.55],
      [quayLeftX + 2.85, -1.82],
    ]) {
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.16, 0.48, 12),
        palette.timberDeskMat
      );
      barrel.position.set(bx, 0.52, bz);
      barrel.castShadow = true;
      group.add(barrel);
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.182, 0.015, 6, 14),
        palette.wroughtIronMat
      );
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(bx, 0.58, bz);
      group.add(hoop);
    }
  }

  // Warm Wrought-Iron Coastal Streetlamps along rear quay promenade
  if (includeStreetlamps) {
    const lampXs = [quayLeftX + 1.1, Math.min(quayRightX - 0.9, quayLeftX + 6.4)];
    for (const lx of lampXs) {
      const lamp = new THREE.Group();
      lamp.position.set(lx, 0.28, -2.35);
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.075, 2.35, 10),
        palette.wroughtIronMat
      );
      post.position.y = 1.18;
      post.castShadow = true;
      lamp.add(post);

      const bracket = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.05, 0.05),
        palette.wroughtIronMat
      );
      bracket.position.set(0.16, 2.32, 0);
      lamp.add(bracket);

      const housing = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.16, 6),
        palette.wroughtIronMat
      );
      housing.position.set(0.32, 2.36, 0);
      lamp.add(housing);

      const bulb = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.08, 0.22, 6),
        palette.amberLanternMat
      );
      bulb.position.set(0.32, 2.18, 0);
      lamp.add(bulb);
      lampGlows.push(bulb);

      group.add(lamp);
    }
  }

  // Distant Layered Coastal Headlands & Silhouetted Pines (natural open-world perimeter)
  if (includeHeadlands) {
    const headlands: [number, number, number, number, number][] = [
      [-24, -18, 12, 3.6, 5],
      [-12, -22, 11, 2.8, 4.5],
      [14, -24, 14, 3.2, 5.5],
      [28, -19, 13, 4.1, 6],
    ];
    for (const [hx, hz, rx, hy, rz] of headlands) {
      const ridge = new THREE.Mesh(
        new THREE.ConeGeometry(rx * 0.55, hy, 7),
        palette.cliffDistantMat
      );
      ridge.scale.set(1.4, 1, rz / rx);
      ridge.position.set(hx, hy * 0.35 - 0.1, hz);
      group.add(ridge);

      // Silhouetted coastal pine trees on the headland crest
      for (let p = 0; p < 3; p++) {
        const pine = new THREE.Mesh(
          new THREE.ConeGeometry(0.52, 1.45, 6),
          palette.pineFoliageMat
        );
        pine.position.set(hx - 1.8 + p * 1.6, hy * 0.55 + 0.3, hz + 0.5);
        group.add(pine);
      }
    }
  }

  // Bobbing red-and-white navigational channel buoy in the open harbor bay
  const buoyGroup = new THREE.Group();
  buoyGroup.position.set(quayRightX + 4.4, 0.05, -3.6);
  const buoyBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.24, 12),
    palette.lighthouseRedStripeMat
  );
  buoyBase.position.y = 0.08;
  buoyGroup.add(buoyBase);
  const buoyCage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.22, 0.48, 6),
    palette.wroughtIronMat
  );
  buoyCage.position.y = 0.42;
  buoyGroup.add(buoyCage);
  const buoyLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 10, 10),
    palette.amberLanternMat
  );
  buoyLight.position.y = 0.72;
  buoyGroup.add(buoyLight);
  group.add(buoyGroup);

  return { group, waterMesh, lampGlows, buoyGroup };
}

// ---------------------------------------------------------------------------
// 2. Indoor Counting-House Room (For Step 1 Intimate Clerk Slicing Scene)
// ---------------------------------------------------------------------------

export interface CountingHouseInterior {
  group: THREE.Group;
  blockedShip: THREE.Group;
}

export function buildCountingHouseInterior(
  palette: HarborPbrPalette,
  trackTextures: THREE.Texture[]
): CountingHouseInterior {
  const group = new THREE.Group();

  // Warm oak plank floor spanning the full indoor counting house
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 0.34, 9.2),
    palette.oakFloorMat
  );
  floor.position.set(0, 0.11, 0.4);
  floor.receiveShadow = true;
  group.add(floor);

  // Woven navy-and-brass harbor rug under the clerk's desk
  const rugMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    roughness: 0.92,
    metalness: 0.02,
  });
  const rug = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 3.6), rugMat);
  rug.position.set(0, 0.295, 0.35);
  rug.receiveShadow = true;
  group.add(rug);
  const rugBorder = new THREE.Mesh(
    new THREE.BoxGeometry(5.82, 0.02, 3.82),
    palette.brushedBrassMat
  );
  rugBorder.position.set(0, 0.29, 0.35);
  group.add(rugBorder);

  // Wide back wall piers framing the central arched Harbor Window (fills camera frustum cleanly)
  for (const wx of [-4.85, 4.85]) {
    const wallPier = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 5.6, 0.34),
      palette.wainscotWallMat
    );
    wallPier.position.set(wx, 3.05, -3.15);
    wallPier.receiveShadow = true;
    group.add(wallPier);

    // Timber wainscoting dado paneling along lower wall
    const wainscot = new THREE.Mesh(
      new THREE.BoxGeometry(5.52, 1.38, 0.38),
      palette.timberDeskMat
    );
    wainscot.position.set(wx, 0.96, -3.14);
    group.add(wainscot);
  }

  // Enclosing Left & Right Counting-House Side Walls so the room feels 100% cozy and indoor
  for (const side of [-1, 1]) {
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 5.6, 8.8),
      palette.wainscotWallMat
    );
    sideWall.position.set(side * 7.55, 3.05, 0.8);
    sideWall.receiveShadow = true;
    group.add(sideWall);

    const sideWainscot = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 1.38, 8.82),
      palette.timberDeskMat
    );
    sideWainscot.position.set(side * 7.52, 0.96, 0.8);
    group.add(sideWainscot);
  }

  // Sill below window & lintel above window
  const windowSill = new THREE.Mesh(
    new THREE.BoxGeometry(4.35, 1.15, 0.38),
    palette.timberDeskMat
  );
  windowSill.position.set(0, 0.85, -3.14);
  group.add(windowSill);

  const windowHeader = new THREE.Mesh(
    new THREE.BoxGeometry(4.45, 1.4, 0.36),
    palette.wainscotWallMat
  );
  windowHeader.position.set(0, 5.1, -3.15);
  group.add(windowHeader);

  // Window timber mullions framing the exterior harbor & blocked cargo ship view
  for (const mx of [-2.08, -0.68, 0.68, 2.08]) {
    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 3.15, 0.16),
      palette.timberDeskMat
    );
    mullion.position.set(mx, 2.98, -3.12);
    group.add(mullion);
  }
  const transom = new THREE.Mesh(
    new THREE.BoxGeometry(4.24, 0.11, 0.16),
    palette.timberDeskMat
  );
  transom.position.set(0, 3.12, -3.12);
  group.add(transom);

  // Exterior Ocean, Crenellated Seawall & Blocked Cargo Ship clearly visible RIGHT THROUGH the window!
  const outerSea = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 26),
    palette.harborWaterMat
  );
  outerSea.rotation.x = -Math.PI / 2;
  outerSea.position.set(0, 1.15, -13);
  group.add(outerSea);

  const outerSeawall = new THREE.Mesh(
    new THREE.BoxGeometry(16, 1.35, 0.6),
    palette.seawallMasonryMat
  );
  outerSeawall.position.set(0, 1.82, -8.8);
  group.add(outerSeawall);
  for (let m = -5; m <= 5; m++) {
    const merlon = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.38, 0.64),
      palette.graniteCopingMat
    );
    merlon.position.set(m * 1.35, 2.68, -8.8);
    group.add(merlon);
  }

  const blockedShip = buildBlockedCargoShip(palette);
  blockedShip.position.set(0.32, 1.24, -6.1);
  blockedShip.scale.setScalar(0.96);
  blockedShip.rotation.y = 0.24;
  group.add(blockedShip);

  // Flanking Archival Ledger Bookshelves on left and right back walls
  for (const sx of [-3.9, 3.9]) {
    const shelf = new THREE.Group();
    shelf.position.set(sx, 0.28, -2.72);
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 3.4, 0.44),
      palette.timberDeskMat
    );
    frame.position.y = 1.7;
    frame.castShadow = true;
    shelf.add(frame);

    const bookColors = [0x7c2d12, 0x1e3a5f, 0x14532d, 0x713f12, 0x881337];
    for (let row = 0; row < 4; row++) {
      const sy = 0.62 + row * 0.74;
      for (let b = 0; b < 7; b++) {
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.44 + ((b + row) % 3) * 0.06, 0.34),
          new THREE.MeshStandardMaterial({
            color: bookColors[(b + row * 2) % bookColors.length],
            roughness: 0.75,
          })
        );
        book.position.set(-0.78 + b * 0.26, sy, 0.14);
        shelf.add(book);
      }
    }
    group.add(shelf);
  }

  // Brass Wall Plaque on left pier: WKSTN-FIN-14 · NO HTTP EGRESS
  const plaqueTex = createBrassPlaqueTexture(
    'WKSTN-FIN-14',
    'BLOCKED HARBOR COUNTING HOUSE',
    '#F59E0B',
    trackTextures
  );
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.62, 0.06),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plaqueTex,
      roughness: 0.36,
      metalness: 0.35,
    })
  );
  plaque.position.set(-3.9, 4.18, -2.94);
  group.add(plaque);

  // Overhead Timber Ceiling Beams framing the Skylight Aperture
  for (const bx of [-2.4, 2.4]) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.32, 6.2),
      palette.timberDeskMat
    );
    beam.position.set(bx, 5.05, -0.2);
    group.add(beam);
  }

  return { group, blockedShip };
}

// ---------------------------------------------------------------------------
// 3. Multi-Part Blocked Harbor Cargo Ship & Crenellated Fortress Seawall
// ---------------------------------------------------------------------------

export function buildBlockedCargoShip(palette: HarborPbrPalette): THREE.Group {
  const ship = new THREE.Group();

  // Lower hull + red waterline stripe
  const hullLower = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.34, 0.82),
    palette.shipRedStripeMat
  );
  hullLower.position.y = 0.14;
  ship.add(hullLower);

  const hullUpper = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.38, 0.88),
    palette.shipHullMat
  );
  hullUpper.position.y = 0.44;
  hullUpper.castShadow = true;
  ship.add(hullUpper);

  // Tapered bow prow
  const bow = new THREE.Mesh(
    new THREE.ConeGeometry(0.48, 0.85, 4),
    palette.shipHullMat
  );
  bow.rotation.z = -Math.PI / 2;
  bow.rotation.x = Math.PI / 4;
  bow.position.set(1.42, 0.36, 0);
  ship.add(bow);

  // Timber deck
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(2.14, 0.08, 0.8),
    palette.timberDeskMat
  );
  deck.position.y = 0.65;
  ship.add(deck);

  // Wheelhouse bridge cabin
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.56, 0.66),
    palette.lighthouseWhiteMat
  );
  cabin.position.set(-0.46, 0.96, 0);
  cabin.castShadow = true;
  ship.add(cabin);

  const cabinWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.16, 0.54),
    palette.darkSlateChassisMat
  );
  cabinWindow.position.set(-0.46, 1.06, 0);
  ship.add(cabinWindow);

  // Smokestack funnel with red band
  const funnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.62, 10),
    palette.wroughtIronMat
  );
  funnel.position.set(-0.56, 1.48, 0);
  ship.add(funnel);
  const funnelBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.125, 0.14, 10),
    palette.shipRedStripeMat
  );
  funnelBand.position.set(-0.56, 1.56, 0);
  ship.add(funnelBand);

  // Forward cargo mast + cross yardarm
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.045, 1.15, 8),
    palette.timberDeskMat
  );
  mast.position.set(0.62, 1.24, 0);
  ship.add(mast);
  const yard = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.05, 0.65),
    palette.timberDeskMat
  );
  yard.position.set(0.62, 1.56, 0);
  ship.add(yard);

  // Cargo crates strapped on foredeck
  for (const [cx, cz, col] of [
    [0.2, -0.14, 0xd97706],
    [0.2, 0.16, 0x0284c7],
    [0.54, 0.0, 0x92400e],
  ] as [number, number, number][]) {
    const cargo = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.26, 0.26),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 })
    );
    cargo.position.set(cx, 0.81, cz);
    ship.add(cargo);
  }

  // Gentle white waterline foam ring
  const foam = new THREE.Mesh(
    new THREE.TorusGeometry(1.05, 0.055, 6, 20),
    palette.surfFoamMat
  );
  foam.rotation.x = Math.PI / 2;
  foam.scale.set(1.25, 0.52, 1);
  foam.position.y = 0.03;
  ship.add(foam);

  return ship;
}

export interface SeawallFortressAssembly {
  group: THREE.Group;
  blockedShip: THREE.Group;
  shieldWall: THREE.Mesh;
  shieldBars: THREE.Group;
}

export function buildFortressSeawallWithBlockedShip(
  palette: HarborPbrPalette,
  opts: { includeBlockedShip?: boolean; height?: number } = {}
): SeawallFortressAssembly {
  const { includeBlockedShip = true, height = 2.0 } = opts;
  const group = new THREE.Group();

  // Main fortified ashlar seawall left & right wings framing a barred sea gate
  const leftWing = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, height, 2.15),
    palette.seawallMasonryMat
  );
  leftWing.position.set(0, height * 0.5, -2.05);
  leftWing.castShadow = true;
  leftWing.receiveShadow = true;
  group.add(leftWing);

  const rightWing = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, height, 2.15),
    palette.seawallMasonryMat
  );
  rightWing.position.set(0, height * 0.5, 2.05);
  rightWing.castShadow = true;
  rightWing.receiveShadow = true;
  group.add(rightWing);

  // Arch lintel over the barred sea-gate channel
  const gateLintel = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.58, 2.1),
    palette.seawallMasonryMat
  );
  gateLintel.position.set(0, height - 0.25, 0);
  gateLintel.castShadow = true;
  group.add(gateLintel);

  // Granite coping & crenellated battlements (merlons) along top of seawall
  const coping = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.14, 6.3),
    palette.graniteCopingMat
  );
  coping.position.set(0, height + 0.06, 0);
  group.add(coping);

  for (let i = -3; i <= 3; i++) {
    const merlon = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.34, 0.48),
      palette.graniteCopingMat
    );
    merlon.position.set(0, height + 0.28, i * 0.88);
    merlon.castShadow = true;
    group.add(merlon);
  }

  // Heavy wrought-iron portcullis grate sealing the shipping channel (blocks cargo ships!)
  for (let i = -3; i <= 3; i++) {
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, height - 0.4, 8),
      palette.wroughtIronMat
    );
    bar.position.set(0, (height - 0.4) * 0.5, i * 0.26);
    group.add(bar);
  }
  for (const hy of [0.45, 0.98, 1.48]) {
    const crossBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.06, 1.92),
      palette.wroughtIronMat
    );
    crossBar.position.set(0, hy, 0);
    group.add(crossBar);
  }

  // Two brass harbor warning lanterns flanking the sea-gate
  for (const lz of [-1.1, 1.1]) {
    const sconce = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 10),
      palette.amberLanternMat
    );
    sconce.position.set(-0.44, height - 0.15, lz);
    group.add(sconce);
  }

  // Blocked Cargo Ship bobbing helplessly on the harbor side of the barred portcullis!
  const blockedShip = buildBlockedCargoShip(palette);
  blockedShip.position.set(-1.35, 0.04, 1.75);
  blockedShip.rotation.y = 0.28;
  blockedShip.scale.setScalar(0.68);
  blockedShip.visible = includeBlockedShip;
  group.add(blockedShip);

  // Rising Emerald Egress Barrier Shield (animated in Step 4 / Briefing Act 5)
  const shieldMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 1.05,
    transparent: true,
    opacity: 0.34,
    roughness: 0.18,
    metalness: 0.25,
    side: THREE.DoubleSide,
  });
  const shieldWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 3.0, 5.9),
    shieldMat
  );
  shieldWall.position.set(0, height + 1.5, 0);
  shieldWall.scale.y = 0.001;
  shieldWall.visible = false;
  group.add(shieldWall);

  const shieldBars = new THREE.Group();
  shieldBars.position.set(0, height + 0.15, 0);
  for (let i = -3; i <= 3; i++) {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.055, 2.95, 8),
      palette.emeraldRpzMat
    );
    pillar.position.set(0, 1.48, i * 0.92);
    shieldBars.add(pillar);
  }
  const topRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.12, 5.95),
    palette.emeraldRpzMat
  );
  topRail.position.set(0, 2.95, 0);
  shieldBars.add(topRail);
  shieldBars.scale.y = 0.001;
  shieldBars.visible = false;
  group.add(shieldBars);

  return { group, blockedShip, shieldWall, shieldBars };
}

// ---------------------------------------------------------------------------
// 4. Articulated Rogue Clerk, Carved Dispatch Desk & Sysmon EID 22 Skylight
// ---------------------------------------------------------------------------

export interface HarborDispatchDeskAssembly {
  group: THREE.Group;
  cutawayRoof: THREE.Group;
  guillotineArm: THREE.Group;
  clerkRightArm: THREE.Group;
  clerkHead: THREE.Group;
  ledgerSlips: THREE.Mesh[];
  skylightRing: THREE.Mesh;
  skylightIris: THREE.Group;
  skylightBeam: THREE.Mesh;
  reticleRing: THREE.Mesh;
  quarantineCanopy: THREE.Group;
}

export function buildHarborDispatchDesk(
  palette: HarborPbrPalette,
  opts: { includeSkylight?: boolean; includeClerk?: boolean } = {}
): HarborDispatchDeskAssembly {
  const { includeSkylight = true, includeClerk = true } = opts;
  const group = new THREE.Group();

  // Carved Paneled Oak Desk (bottom-grounded at y = 0)
  const deskBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.96, 1.38),
    palette.timberDeskMat
  );
  deskBody.position.set(0, 0.48, 0);
  deskBody.castShadow = true;
  deskBody.receiveShadow = true;
  group.add(deskBody);

  // Overhanging beveled oak desktop
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.12, 1.58),
    palette.timberDeskMat
  );
  deskTop.position.set(0, 1.0, 0);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  group.add(deskTop);

  // Brass drawer handles on front face
  for (const dx of [-0.78, 0.78]) {
    for (const dy of [0.36, 0.68]) {
      const pull = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.05, 0.06),
        palette.brushedBrassMat
      );
      pull.position.set(dx, dy, 0.71);
      group.add(pull);
    }
  }

  // Green-shaded Brass Banker's Lamp on left corner
  const lampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 0.06, 12),
    palette.brushedBrassMat
  );
  lampBase.position.set(-1.02, 1.09, -0.34);
  group.add(lampBase);
  const lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.035, 0.42, 8),
    palette.brushedBrassMat
  );
  lampStem.position.set(-1.02, 1.32, -0.34);
  group.add(lampStem);
  const lampShade = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.14, 0.22),
    new THREE.MeshStandardMaterial({
      color: 0x059669,
      emissive: 0x065f46,
      emissiveIntensity: 0.35,
      roughness: 0.25,
    })
  );
  lampShade.position.set(-0.96, 1.52, -0.28);
  lampShade.rotation.x = 0.25;
  group.add(lampShade);
  const lampGlowBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 10),
    palette.amberLanternMat
  );
  lampGlowBulb.position.set(-0.96, 1.44, -0.28);
  group.add(lampGlowBulb);

  // Open Painted Harbor Ledger Book on the desk
  const ledgerCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.06, 0.76),
    new THREE.MeshStandardMaterial({ color: 0x5c2414, roughness: 0.78 })
  );
  ledgerCover.position.set(-0.22, 1.09, 0.1);
  group.add(ledgerCover);

  const ledgerPages = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.05, 0.7),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: palette.ledgerOpenTexture,
      roughness: 0.85,
    })
  );
  ledgerPages.position.set(-0.22, 1.13, 0.1);
  group.add(ledgerPages);

  // Mechanical Brass Paper Guillotine Cutter on right side of ledger
  const guillotineBed = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.08, 0.74),
    palette.darkSlateChassisMat
  );
  guillotineBed.position.set(0.68, 1.1, 0.12);
  group.add(guillotineBed);

  const guillotineArm = new THREE.Group();
  guillotineArm.position.set(0.32, 1.18, -0.22);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.14, 0.92),
    palette.galvanizedSteelMat
  );
  blade.position.set(0.02, 0.02, 0.44);
  guillotineArm.add(blade);
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.26, 8),
    palette.crimsonExfilMat
  );
  handle.rotation.x = Math.PI / 2;
  handle.position.set(0.02, 0.05, 0.96);
  guillotineArm.add(handle);
  group.add(guillotineArm);

  // Brass Pigeon Dispatch Basket perched at right corner
  const basketBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.2, 0.28, 10),
    palette.timberDeskMat
  );
  basketBase.position.set(1.12, 1.2, -0.34);
  group.add(basketBase);
  const basketRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.025, 6, 14),
    palette.brushedBrassMat
  );
  basketRim.rotation.x = Math.PI / 2;
  basketRim.position.set(1.12, 1.34, -0.34);
  group.add(basketRim);

  // Articulated 9-Part Rogue Harbor Clerk behind the desk!
  const clerkGroup = new THREE.Group();
  clerkGroup.position.set(-0.08, 0.2, -0.82);
  clerkGroup.visible = includeClerk;

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.32, 0.86, 12),
    palette.clerkCoatMat
  );
  torso.position.y = 1.02;
  torso.castShadow = true;
  clerkGroup.add(torso);

  // Cream shirt collar & brass coat buttons
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.2, 0.12, 10),
    palette.lighthouseWhiteMat
  );
  collar.position.y = 1.46;
  clerkGroup.add(collar);
  for (const by of [1.14, 1.28]) {
    const btn = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 8, 8),
      palette.brushedBrassMat
    );
    btn.position.set(0, by, 0.27);
    clerkGroup.add(btn);
  }

  // Head + peaked maritime clerk cap
  const clerkHead = new THREE.Group();
  clerkHead.position.set(0, 1.66, 0.04);
  const headSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 14, 12),
    palette.clerkSkinMat
  );
  headSphere.castShadow = true;
  clerkHead.add(headSphere);
  const capCrown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.19, 0.12, 12),
    palette.clerkCoatMat
  );
  capCrown.position.y = 0.14;
  clerkHead.add(capCrown);
  const capVisor = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.03, 0.16),
    palette.wroughtIronMat
  );
  capVisor.position.set(0, 0.09, 0.18);
  capVisor.rotation.x = 0.18;
  clerkHead.add(capVisor);
  const capBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.198, 0.198, 0.035, 12),
    palette.brushedBrassMat
  );
  capBand.position.y = 0.1;
  clerkHead.add(capBand);
  clerkGroup.add(clerkHead);

  // Left arm steadying the ledger
  const leftArm = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.085, 0.44, 6, 8),
    palette.clerkCoatMat
  );
  leftArm.position.set(-0.32, 1.18, 0.32);
  leftArm.rotation.x = Math.PI * 0.38;
  leftArm.rotation.z = -0.18;
  clerkGroup.add(leftArm);

  // Right arm operating the brass paper guillotine
  const clerkRightArm = new THREE.Group();
  clerkRightArm.position.set(0.32, 1.32, 0.1);
  const rightSleeve = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.085, 0.46, 6, 8),
    palette.clerkCoatMat
  );
  rightSleeve.position.set(0.06, -0.12, 0.28);
  rightSleeve.rotation.x = Math.PI * 0.36;
  clerkRightArm.add(rightSleeve);
  const rightHand = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 8, 8),
    palette.clerkSkinMat
  );
  rightHand.position.set(0.08, -0.22, 0.56);
  clerkRightArm.add(rightHand);
  clerkGroup.add(clerkRightArm);

  group.add(clerkGroup);

  // 3 Readable Scrambled Crimson Hex Paper Slips rising from the cutting bed!
  const slipMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: palette.hexSlipTexture,
    emissive: 0xe11d48,
    emissiveIntensity: 0.28,
    roughness: 0.45,
    metalness: 0.08,
  });
  const ledgerSlips: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const slip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.028, 0.28), slipMat);
    slip.position.set(0.55 + (i - 1) * 0.18, 1.18 + i * 0.04, 0.16 + (i - 1) * 0.12);
    slip.castShadow = true;
    group.add(slip);
    ledgerSlips.push(slip);
  }

  // Hinged Cutaway Inspection Glass Hood over the clerk's workstation
  const cutawayRoof = new THREE.Group();
  cutawayRoof.position.set(0, 2.38, -0.82);

  const hoodGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3.05, 0.08, 1.82),
    palette.frostedGlassMat
  );
  hoodGlass.position.set(0, 0, 0.82);
  cutawayRoof.add(hoodGlass);

  // Brass perimeter rim on cutaway hood
  for (const [fx, fz, fw, fd] of [
    [0, 1.71, 3.12, 0.08],
    [0, -0.07, 3.12, 0.08],
    [-1.52, 0.82, 0.08, 1.82],
    [1.52, 0.82, 0.08, 1.82],
  ] as [number, number, number, number][]) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(fw, 0.11, fd),
      palette.brushedBrassMat
    );
    bar.position.set(fx, 0, fz);
    cutawayRoof.add(bar);
  }
  group.add(cutawayRoof);

  // Overhead Cobalt-Blue Brass Skylight Inspection Lens (Sysmon Event ID 22)
  const skylightRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.92, 0.09, 12, 28),
    palette.brushedBrassMat
  );
  skylightRing.rotation.x = Math.PI / 2;
  skylightRing.position.set(0, 3.92, 0.05);
  skylightRing.visible = includeSkylight;
  group.add(skylightRing);

  const skylightIris = new THREE.Group();
  skylightIris.position.set(0, 3.92, 0.05);
  skylightIris.visible = includeSkylight;
  const lensDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.84, 0.09, 24),
    palette.skylightGlassMat
  );
  skylightIris.add(lensDome);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.04, 0.09),
      palette.skySensorMat
    );
    fin.position.set(Math.cos(a) * 0.66, -0.05, Math.sin(a) * 0.66);
    fin.rotation.y = -a + 0.45;
    skylightIris.add(fin);
  }
  group.add(skylightIris);

  // Volumetric Cyan Sysmon EID 22 Projection Cone + Desk Target Reticle
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const skylightBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.74, 1.58, 2.82, 24, 1, true),
    beamMat
  );
  skylightBeam.position.set(0, 2.48, 0.05);
  skylightBeam.visible = false;
  group.add(skylightBeam);

  const reticleRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.04, 8, 32),
    palette.skySensorMat
  );
  reticleRing.rotation.x = Math.PI / 2;
  reticleRing.position.set(0, 1.09, 0.05);
  reticleRing.visible = false;
  group.add(reticleRing);

  // Emerald Quarantine Glass Canopy (drops over desk in Step 4 Containment)
  const quarantineCanopy = new THREE.Group();
  quarantineCanopy.position.set(0, 4.6, 0);
  quarantineCanopy.visible = false;
  const qShell = new THREE.Mesh(
    new THREE.BoxGeometry(3.25, 2.45, 2.35),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.22,
      roughness: 0.15,
      side: THREE.DoubleSide,
    })
  );
  qShell.position.y = 1.22;
  quarantineCanopy.add(qShell);
  for (const [cx, cz] of [
    [-1.62, -1.16],
    [1.62, -1.16],
    [-1.62, 1.16],
    [1.62, 1.16],
  ]) {
    const corner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 2.48, 8),
      palette.emeraldRpzMat
    );
    corner.position.set(cx, 1.24, cz);
    quarantineCanopy.add(corner);
  }
  const qTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.32, 0.12, 2.42),
    palette.emeraldRpzMat
  );
  qTop.position.y = 2.48;
  quarantineCanopy.add(qTop);
  group.add(quarantineCanopy);

  return {
    group,
    cutawayRoof,
    guillotineArm,
    clerkRightArm,
    clerkHead,
    ledgerSlips,
    skylightRing,
    skylightIris,
    skylightBeam,
    reticleRing,
    quarantineCanopy,
  };
}

// ---------------------------------------------------------------------------
// 5. Sculpted Flapping Carrier Pigeon With Crimson Leg Scroll
// ---------------------------------------------------------------------------

export interface CarrierPigeonAssembly {
  group: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  scrollPouch: THREE.Group;
}

export function buildCarrierPigeon(
  palette: HarborPbrPalette,
  opts: { hasCrimsonScroll?: boolean } = {}
): CarrierPigeonAssembly {
  const { hasCrimsonScroll = true } = opts;
  const group = new THREE.Group();

  // Streamlined pearl-slate breast & torso pointing along +X
  const torso = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    palette.pigeonBodyMat
  );
  torso.scale.set(1.55, 0.92, 0.85);
  torso.castShadow = true;
  group.add(torso);

  // Iridescent teal neck collar
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.15, 0.2, 10),
    palette.pigeonNeckMat
  );
  neck.position.set(0.26, 0.12, 0);
  neck.rotation.z = -0.35;
  group.add(neck);

  // Sculpted head + eyes + golden beak
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 12, 10),
    palette.pigeonBodyMat
  );
  head.position.set(0.35, 0.22, 0);
  group.add(head);

  const beak = new THREE.Mesh(
    new THREE.ConeGeometry(0.042, 0.16, 8),
    palette.amberLanternMat
  );
  beak.rotation.z = -Math.PI / 2 - 0.1;
  beak.position.set(0.5, 0.2, 0);
  group.add(beak);

  for (const ez of [-0.095, 0.095]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 8, 8),
      palette.wroughtIronMat
    );
    eye.position.set(0.41, 0.25, ez);
    group.add(eye);
  }

  // Fanned slate tail feathers
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.04, 0.26),
    palette.pigeonWingMat
  );
  tail.position.set(-0.42, -0.02, 0);
  tail.rotation.z = 0.16;
  group.add(tail);

  // Articulated Left Wing (inner covert + angled primary wingtip)
  const leftWing = new THREE.Group();
  leftWing.position.set(0.04, 0.08, -0.17);
  const lwInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.045, 0.42),
    palette.pigeonBodyMat
  );
  lwInner.position.set(-0.02, 0, -0.2);
  leftWing.add(lwInner);
  const lwTip = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.032, 0.34),
    palette.pigeonWingMat
  );
  lwTip.position.set(-0.08, 0.02, -0.52);
  lwTip.rotation.y = 0.22;
  leftWing.add(lwTip);
  group.add(leftWing);

  // Articulated Right Wing
  const rightWing = new THREE.Group();
  rightWing.position.set(0.04, 0.08, 0.17);
  const rwInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.045, 0.42),
    palette.pigeonBodyMat
  );
  rwInner.position.set(-0.02, 0, 0.2);
  rightWing.add(rwInner);
  const rwTip = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.032, 0.34),
    palette.pigeonWingMat
  );
  rwTip.position.set(-0.08, 0.02, 0.52);
  rwTip.rotation.y = -0.22;
  rightWing.add(rwTip);
  group.add(rightWing);

  // Crimson wax-sealed brass leg scroll capsule!
  const scrollPouch = new THREE.Group();
  scrollPouch.position.set(-0.02, -0.25, 0);
  scrollPouch.visible = hasCrimsonScroll;
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.32, 10),
    palette.crimsonExfilMat
  );
  tube.rotation.z = Math.PI / 2;
  scrollPouch.add(tube);
  const brassBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.06, 10),
    palette.brushedBrassMat
  );
  brassBand.rotation.z = Math.PI / 2;
  scrollPouch.add(brassBand);
  const paperEdge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.052, 0.4, 8),
    palette.parchmentMat
  );
  paperEdge.rotation.z = Math.PI / 2;
  scrollPouch.add(paperEdge);
  group.add(scrollPouch);

  return { group, leftWing, rightWing, scrollPouch };
}

export function animateCarrierPigeon(
  pigeon: CarrierPigeonAssembly,
  timeSec: number,
  speed = 11,
  flapAmp = 0.62,
  phaseOffset = 0
): void {
  const flap = Math.sin(timeSec * speed + phaseOffset) * flapAmp;
  pigeon.leftWing.rotation.x = flap;
  pigeon.rightWing.rotation.x = -flap;
}

// ---------------------------------------------------------------------------
// 6. Central Harbor Postmaster Dovecote Tower (DNS-INT-01 Recursive Resolver)
// ---------------------------------------------------------------------------

export interface PostmasterTowerAssembly {
  group: THREE.Group;
  beacon: THREE.Mesh;
  sortingWheel: THREE.Group;
  weathervane: THREE.Group;
  auditRing: THREE.Mesh;
}

export function buildPostmasterTower(
  palette: HarborPbrPalette
): PostmasterTowerAssembly {
  const group = new THREE.Group();

  // Cut-stone battered plinth base (grounded at y = 0)
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 1.28, 1.15, 8),
    palette.seawallMasonryMat
  );
  plinth.position.y = 0.58;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Arched oak postal entrance door on front face
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.84, 0.14),
    palette.timberDeskMat
  );
  door.position.set(0, 0.44, 1.12);
  group.add(door);

  // Stone collar cornice
  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(1.24, 1.18, 0.16, 8),
    palette.graniteCopingMat
  );
  cornice.position.y = 1.2;
  group.add(cornice);

  // Upper half-timbered Dovecote Sorting Gallery
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 1.65, 1.62),
    palette.wainscotWallMat
  );
  body.position.y = 2.08;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Corner timber posts & open dark dovecote pigeon-loft arches
  for (const [tx, tz] of [
    [-0.82, -0.82],
    [0.82, -0.82],
    [-0.82, 0.82],
    [0.82, 0.82],
  ]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.72, 0.14),
      palette.timberDeskMat
    );
    post.position.set(tx, 2.08, tz);
    group.add(post);
  }

  // Open pigeon loft niches & wooden perches on 4 faces
  for (const rotY of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const loftFace = new THREE.Group();
    loftFace.rotation.y = rotY;
    for (const nx of [-0.34, 0, 0.34]) {
      const arch = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.38, 0.08),
        palette.darkSlateChassisMat
      );
      arch.position.set(nx, 2.45, 0.82);
      loftFace.add(arch);
    }
    const ledge = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.08, 0.24),
      palette.timberDeskMat
    );
    ledge.position.set(0, 2.22, 0.88);
    loftFace.add(ledge);
    group.add(loftFace);
  }

  // Spinning Brass Recursive Address-Sorting Carousel Wheel mounted on front!
  const sortingWheel = new THREE.Group();
  sortingWheel.position.set(0, 1.72, 0.92);
  const wheelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.048, 10, 24),
    palette.brushedBrassMat
  );
  sortingWheel.add(wheelRim);
  const wheelHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12),
    palette.brushedBrassMat
  );
  wheelHub.rotation.x = Math.PI / 2;
  sortingWheel.add(wheelHub);
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.88, 0.04),
      palette.brushedBrassMat
    );
    spoke.rotation.z = (i / 6) * Math.PI;
    sortingWheel.add(spoke);
  }
  group.add(sortingWheel);

  // Scalloped coastal slate roof + patina copper cupola spire
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(1.42, 1.18, 8),
    palette.slateRoofMat
  );
  roof.position.y = 3.48;
  roof.castShadow = true;
  group.add(roof);

  const cupola = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.42, 8),
    palette.copperPatinaMat
  );
  cupola.position.y = 4.18;
  group.add(cupola);

  // Color-shifting Watchtower/Postmaster Beacon Globe
  const beaconMat = palette.skySensorMat.clone();
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 14),
    beaconMat
  );
  beacon.position.y = 4.54;
  group.add(beacon);

  // Brass Weathervane finial
  const weathervane = new THREE.Group();
  weathervane.position.y = 4.92;
  const vaneMast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.025, 0.42, 6),
    palette.brushedBrassMat
  );
  weathervane.add(vaneMast);
  const vaneArrow = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.06, 0.025),
    palette.brushedBrassMat
  );
  vaneArrow.position.y = 0.12;
  weathervane.add(vaneArrow);
  group.add(weathervane);

  // Emerald/Cyan Zeek Inspection Audit Ring hovering around the dovecote
  const auditRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.05, 10, 32),
    palette.skySensorMat.clone()
  );
  auditRing.rotation.x = Math.PI / 2;
  auditRing.position.y = 2.25;
  auditRing.visible = false;
  group.add(auditRing);

  return { group, beacon, sortingWheel, weathervane, auditRing };
}

// ---------------------------------------------------------------------------
// 7. Offshore Rocky Lighthouse Island, Rotating Fresnel Lantern & Emerald Net
// ---------------------------------------------------------------------------

export interface OffshoreLighthouseAssembly {
  group: THREE.Group;
  lanternCore: THREE.Mesh;
  fresnelRig: THREE.Group;
  beaconBeamA: THREE.Mesh;
  beaconBeamB: THREE.Mesh;
  surfFoamRing: THREE.Mesh;
  sinkholeNet: THREE.Group;
}

export function buildOffshoreLighthouseAssembly(
  palette: HarborPbrPalette
): OffshoreLighthouseAssembly {
  const group = new THREE.Group();

  // Multi-Tier Sculpted Granite Reef Islet grounded in the ocean
  const mainRock = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 2.08, 0.62, 10),
    palette.reefRockMat
  );
  mainRock.position.y = 0.24;
  mainRock.castShadow = true;
  mainRock.receiveShadow = true;
  group.add(mainRock);

  // Craggy perimeter reef boulders breaking the waves
  const boulders: [number, number, number, number][] = [
    [-1.48, 0.18, 0.72, 0.56],
    [1.42, 0.22, -0.68, 0.64],
    [-0.95, 0.16, -1.25, 0.52],
    [1.1, 0.14, 1.15, 0.48],
    [0.15, 0.2, 1.56, 0.44],
  ];
  for (const [bx, by, bz, r] of boulders) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(r, 0),
      palette.reefRockMat
    );
    rock.scale.set(1.15, 0.62, 1.05);
    rock.position.set(bx, by, bz);
    rock.rotation.y = bx * 1.4;
    rock.castShadow = true;
    group.add(rock);
  }

  // Pulsing White Ocean Surf Foam Ring lapping against the rocky islet
  const surfFoamRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.11, 8, 28),
    palette.surfFoamMat
  );
  surfFoamRing.rotation.x = Math.PI / 2;
  surfFoamRing.position.y = 0.04;
  group.add(surfFoamRing);

  // Small weathered wooden landing jetty sticking out on left side of islet
  const jetty = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.08, 0.46),
    palette.timberDeskMat
  );
  jetty.position.set(-1.82, 0.22, 0.15);
  group.add(jetty);

  // Classic Tapered Red-and-White Striped Coastal Lighthouse Tower
  const towerTiers: [number, number, number, number, THREE.Material][] = [
    [0.86, 0.96, 0.78, 0.92, palette.lighthouseWhiteMat],
    [0.77, 0.86, 0.72, 1.66, palette.lighthouseRedStripeMat],
    [0.69, 0.77, 0.72, 2.38, palette.lighthouseWhiteMat],
    [0.62, 0.69, 0.68, 3.08, palette.lighthouseRedStripeMat],
  ];
  for (const [rt, rb, h, y, mat] of towerTiers) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 18), mat);
    seg.position.y = y;
    seg.castShadow = true;
    seg.receiveShadow = true;
    group.add(seg);
  }

  // Dark arched lighthouse entry door & spiral glowing staircase windows
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.56, 0.14),
    palette.wroughtIronMat
  );
  door.position.set(0, 0.84, 0.92);
  group.add(door);

  for (const [wy, wa] of [
    [1.68, 0.4],
    [2.38, -0.45],
    [3.04, 0.3],
  ]) {
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.26, 0.1),
      palette.amberLanternMat
    );
    const r = 0.74;
    win.position.set(Math.sin(wa) * r, wy, Math.cos(wa) * r);
    win.rotation.y = wa;
    group.add(win);
  }

  // Cantilevered Iron Gallery Deck & Handrail Balusters
  const galleryDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.74, 0.16, 18),
    palette.wroughtIronMat
  );
  galleryDeck.position.y = 3.48;
  group.add(galleryDeck);

  const railRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.88, 0.028, 8, 24),
    palette.wroughtIronMat
  );
  railRing.rotation.x = Math.PI / 2;
  railRing.position.y = 3.84;
  group.add(railRing);

  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.34, 6),
      palette.wroughtIronMat
    );
    post.position.set(Math.cos(a) * 0.88, 3.68, Math.sin(a) * 0.88);
    group.add(post);
  }

  // Glass Lantern Room & Rotating Brass Fresnel Lens Rig
  const lanternGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.82, 14),
    palette.frostedGlassMat
  );
  lanternGlass.position.y = 3.96;
  group.add(lanternGlass);

  const lanternCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 14),
    palette.amberLanternMat.clone()
  );
  lanternCore.position.y = 3.96;
  group.add(lanternCore);

  // Rotating Brass Fresnel Lens Drum + Twin Sweeping Translucent Golden Light Cones!
  const fresnelRig = new THREE.Group();
  fresnelRig.position.y = 3.96;
  const fresnelBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.035, 8, 20),
    palette.brushedBrassMat
  );
  fresnelBand.rotation.x = Math.PI / 2;
  fresnelRig.add(fresnelBand);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beaconBeamA = new THREE.Mesh(
    new THREE.ConeGeometry(1.15, 5.4, 18, 1, true),
    beamMat
  );
  beaconBeamA.rotation.z = Math.PI / 2;
  beaconBeamA.position.set(-2.9, 0, 0);
  fresnelRig.add(beaconBeamA);

  const beaconBeamB = new THREE.Mesh(
    new THREE.ConeGeometry(0.92, 4.2, 18, 1, true),
    beamMat
  );
  beaconBeamB.rotation.z = -Math.PI / 2;
  beaconBeamB.position.set(2.3, 0, 0);
  fresnelRig.add(beaconBeamB);
  group.add(fresnelRig);

  // Copper Cupola Dome & Brass Lightning Rod
  const dome = new THREE.Mesh(
    new THREE.ConeGeometry(0.72, 0.68, 14),
    palette.copperPatinaMat
  );
  dome.position.y = 4.7;
  dome.castShadow = true;
  group.add(dome);

  const finial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.04, 0.45, 8),
    palette.brushedBrassMat
  );
  finial.position.y = 5.2;
  group.add(finial);

  // Sculpted Woven Emerald Harbor Sinkhole Net (meridian ropes + capture hoops + glowing buoys!)
  const sinkholeNet = new THREE.Group();
  sinkholeNet.position.set(0, 6.2, 0);
  sinkholeNet.visible = false;

  const netVeil = new THREE.Mesh(
    new THREE.CylinderGeometry(1.22, 1.88, 4.45, 16, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      roughness: 0.2,
    })
  );
  netVeil.position.y = 2.45;
  sinkholeNet.add(netVeil);

  // Horizontal latitude net rings
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const radius = 1.86 - t * 0.64;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.036, 8, 24),
      palette.emeraldRpzMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.28 + t * 4.35;
    sinkholeNet.add(ring);
  }

  // Meridian rope ribs sloping from crown ring down to weighted buoy hem
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rib = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 4.5, 6),
      palette.emeraldRpzMat
    );
    const midR = 1.54;
    rib.position.set(Math.cos(a) * midR, 2.46, Math.sin(a) * midR);
    rib.rotation.z = Math.cos(a) * 0.14;
    rib.rotation.x = -Math.sin(a) * 0.14;
    sinkholeNet.add(rib);

    // Glowing emerald weighted net buoys around the lower hem
    if (i % 2 === 0) {
      const buoy = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 8),
        palette.emeraldRpzMat
      );
      buoy.position.set(Math.cos(a) * 1.88, 0.26, Math.sin(a) * 1.88);
      sinkholeNet.add(buoy);
    }
  }

  // Brass & Emerald Crown Capture Ring atop the net
  const crownCap = new THREE.Mesh(
    new THREE.TorusGeometry(1.22, 0.075, 10, 24),
    palette.brushedBrassMat
  );
  crownCap.rotation.x = Math.PI / 2;
  crownCap.position.y = 4.68;
  sinkholeNet.add(crownCap);

  group.add(sinkholeNet);

  return {
    group,
    lanternCore,
    fresnelRig,
    beaconBeamA,
    beaconBeamB,
    surfFoamRing,
    sinkholeNet,
  };
}

// ---------------------------------------------------------------------------
// 8. Coastguard Watchtower & Brass Entropy Balance Scale (Step 3 Hero)
// ---------------------------------------------------------------------------

export interface CoastguardWatchtowerAssembly {
  group: THREE.Group;
  beacon: THREE.Mesh;
  beaconSpinRig: THREE.Group;
  spyglass: THREE.Group;
  balanceBeam: THREE.Group;
}

export function buildCoastguardWatchtower(
  palette: HarborPbrPalette,
  opts: { includeBalanceScale?: boolean } = {}
): CoastguardWatchtowerAssembly {
  const { includeBalanceScale = true } = opts;
  const group = new THREE.Group();

  // Stone Coastal Outcrop Plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.35, 2.0),
    palette.seawallMasonryMat
  );
  plinth.position.y = 0.68;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Timber & Plaster Watchtower Shaft
  const shaft = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 2.05, 1.52),
    palette.wainscotWallMat
  );
  shaft.position.y = 2.35;
  shaft.castShadow = true;
  group.add(shaft);

  // Cantilevered Wooden Observation Gallery Balcony
  const gallery = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.16, 2.25),
    palette.timberDeskMat
  );
  gallery.position.y = 3.38;
  gallery.castShadow = true;
  group.add(gallery);

  // Observation Railing
  for (const [rx, rz, rw, rd] of [
    [0, 1.08, 2.32, 0.06],
    [0, -1.08, 2.32, 0.06],
    [-1.12, 0, 0.06, 2.2],
    [1.12, 0, 0.06, 2.2],
  ] as [number, number, number, number][]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(rw, 0.06, rd),
      palette.timberDeskMat
    );
    rail.position.set(rx, 3.82, rz);
    group.add(rail);
  }
  for (const [px, pz] of [
    [-1.1, 1.06],
    [1.1, 1.06],
    [-1.1, -1.06],
    [1.1, -1.06],
    [0, 1.06],
  ]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.44, 0.08),
      palette.timberDeskMat
    );
    post.position.set(px, 3.62, pz);
    group.add(post);
  }

  // Brass Harbor Spyglass mounted on balcony aiming out to sea (+X/-Z)
  const spyglass = new THREE.Group();
  spyglass.position.set(0.68, 3.92, 0.72);
  const tripod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.08, 0.45, 6),
    palette.wroughtIronMat
  );
  tripod.position.y = -0.22;
  spyglass.add(tripod);
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.08, 0.72, 12),
    palette.brushedBrassMat
  );
  tube.rotation.z = Math.PI / 2 - 0.18;
  tube.position.set(0.12, 0.06, 0);
  spyglass.add(tube);
  group.add(spyglass);

  // Slate Pyramid Watchtower Roof
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(1.55, 1.08, 4),
    palette.slateRoofMat
  );
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.65;
  roof.castShadow = true;
  group.add(roof);

  // Rotating Coastguard Signal Beacon atop the roof
  const beaconMat = palette.skySensorMat.clone();
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 14),
    beaconMat
  );
  beacon.position.y = 5.38;
  group.add(beacon);

  const beaconSpinRig = new THREE.Group();
  beaconSpinRig.position.y = 5.38;
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const spinCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.85, 3.8, 16, 1, true),
    coneMat
  );
  spinCone.rotation.z = -Math.PI / 2;
  spinCone.position.set(2.0, 0, 0);
  beaconSpinRig.add(spinCone);
  beaconSpinRig.visible = false;
  group.add(beaconSpinRig);

  // Giant Brass Maritime Balance Scale mounted across the front of the Watchtower!
  const balanceBeam = new THREE.Group();
  balanceBeam.position.set(0, 2.86, 1.15);
  balanceBeam.visible = includeBalanceScale;
  const fulcrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.22, 12),
    palette.brushedBrassMat
  );
  fulcrum.rotation.x = Math.PI / 2;
  balanceBeam.add(fulcrum);
  const crossArm = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.11, 0.11),
    palette.brushedBrassMat
  );
  balanceBeam.add(crossArm);
  for (const side of [-2.65, 2.65]) {
    const chain = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.62, 6),
      palette.brushedBrassMat
    );
    chain.position.set(side, -0.34, 0);
    balanceBeam.add(chain);
    const pan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.3, 0.08, 14),
      palette.brushedBrassMat
    );
    pan.position.set(side, -0.65, 0);
    balanceBeam.add(pan);
  }
  group.add(balanceBeam);

  return { group, beacon, beaconSpinRig, spyglass, balanceBeam };
}

// ---------------------------------------------------------------------------
// Deterministic Cleanup Utility
// ---------------------------------------------------------------------------

export function disposeStepScene(
  root: THREE.Group,
  textures: THREE.Texture[]
): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        for (const m of mesh.material) m.dispose();
      } else {
        mesh.material.dispose();
      }
    }
  });
  for (const tex of textures) tex.dispose();
}
