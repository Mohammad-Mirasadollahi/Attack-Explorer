import * as THREE from 'three';

export interface SwitchboardPbrPalette {
  hallFloorMat: THREE.MeshStandardMaterial;
  hallWallMat: THREE.MeshStandardMaterial;
  mahoganyWoodMat: THREE.MeshStandardMaterial;
  darkWalnutMat: THREE.MeshStandardMaterial;
  leatherBlotterMat: THREE.MeshStandardMaterial;
  polishedBrassMat: THREE.MeshStandardMaterial;
  agedBronzeMat: THREE.MeshStandardMaterial;
  brushedSteelMat: THREE.MeshStandardMaterial;
  castIronMat: THREE.MeshStandardMaterial;
  slateChassisMat: THREE.MeshStandardMaterial;
  indigoEnamelMat: THREE.MeshStandardMaterial;
  amberGlowMat: THREE.MeshStandardMaterial;
  crimsonCoreMat: THREE.MeshStandardMaterial;
  emeraldLensMat: THREE.MeshStandardMaterial;
  skySignalMat: THREE.MeshStandardMaterial;
  violetScanMat: THREE.MeshStandardMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  prismGlassMat: THREE.MeshPhysicalMaterial;
  cabinetGlassMat: THREE.MeshPhysicalMaterial;
  parchmentCardMat: THREE.MeshStandardMaterial;
  crackGlowMat: THREE.MeshStandardMaterial;
}

function createSwitchboardFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#151b2c';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        const grad = ctx.createLinearGradient(x, y, x + 64, y + 64);
        if (alt) {
          grad.addColorStop(0, '#1d263d');
          grad.addColorStop(1, '#171f33');
        } else {
          grad.addColorStop(0, '#242f4a');
          grad.addColorStop(1, '#1d263c');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(x + 2, y + 2, 60, 60);

        // Subtle stone veining
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 8, y + 14);
        ctx.bezierCurveTo(x + 26, y + 24, x + 40, y + 40, x + 56, y + 50);
        ctx.stroke();

        // Brass diamond corner inlays
        ctx.fillStyle = 'rgba(245, 158, 11, 0.34)';
        ctx.beginPath();
        ctx.moveTo(x + 8, y + 4);
        ctx.lineTo(x + 12, y + 8);
        ctx.lineTo(x + 8, y + 12);
        ctx.lineTo(x + 4, y + 8);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(6, 10, 20, 0.85)';
    ctx.lineWidth = 2.5;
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
    bctx.fillStyle = '#dcdcdc';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#484848';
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

function createSwitchboardWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Deep executive slate-indigo paneled upper wall
    const grad = ctx.createLinearGradient(0, 0, 0, 342);
    grad.addColorStop(0, '#131a2e');
    grad.addColorStop(1, '#1d2742');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 342);

    for (let x = 0; x < 512; x += 128) {
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.24)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 14, 24, 100, 292);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 22, 32, 84, 276);
    }

    // Polished brass chair rail molding
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 340, 512, 8);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 348, 512, 5);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, 353, 512, 5);

    // Rich mahogany lower wainscot
    ctx.fillStyle = '#3c2015';
    ctx.fillRect(0, 358, 512, 154);
    for (let x = 14; x < 512; x += 128) {
      ctx.fillStyle = '#4a281a';
      ctx.fillRect(x, 372, 100, 122);
      ctx.strokeStyle = '#7c452d';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, 372, 100, 122);
      ctx.strokeStyle = '#24120b';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 8, 380, 84, 106);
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
    bctx.fillStyle = '#4f4f4f';
    bctx.fillRect(0, 170, 256, 10);
    bctx.strokeStyle = '#686868';
    bctx.lineWidth = 3;
    for (let x = 7; x < 256; x += 64) {
      bctx.strokeRect(x, 186, 50, 60);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createMahoganyGrainMap(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#6c3522';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 140; i++) {
      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(138, 72, 44, 0.36)'
          : i % 2 === 0
            ? 'rgba(72, 32, 18, 0.42)'
            : 'rgba(38, 16, 10, 0.35)';
      ctx.lineWidth = 1 + (i % 3);
      const y = (i * 11) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + 5, 170, y - 5, 256, y);
      ctx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 128;
  b.height = 128;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#909090';
    bctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 70; i++) {
      bctx.strokeStyle = i % 2 === 0 ? '#b8b8b8' : '#686868';
      bctx.lineWidth = 1;
      const y = (i * 7) % 128;
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(128, y);
      bctx.stroke();
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  track.push(bumpMap);
  return { map, bumpMap };
}

function createBrushedMetalMap(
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
    for (let i = 0; i < 180; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.024;
      ctx.lineWidth = 1 + (i % 2);
      const y = (i * 13) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createEncodedRibbonTexture(
  track: THREE.Texture[],
  accent = '#f59e0b',
  bg = '#fef3c7',
  lines = ['TVqQAAMAAAAEAAAA//8AALg=', 'BinaryFormatter::Deserialize_2', 'System.IO.MemoryStream']
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 128);
    // Sprocket perforation holes top & bottom
    ctx.fillStyle = '#78350f';
    for (let x = 14; x < 512; x += 28) {
      ctx.beginPath();
      ctx.arc(x, 12, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, 116, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 24, 504, 80);
    ctx.fillStyle = '#451a03';
    ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    lines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, 18, 42 + idx * 22, 476);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createStringTableCardTexture(
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#291a04';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 244);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(14, 14, 484, 46);
    ctx.fillStyle = '#090d16';
    ctx.font = '800 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('<StringTable> · sccm-update.msc', 26, 38, 460);

    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('res://C:\\Windows\\System32\\', 26, 98, 460);
    ctx.fillStyle = '#fb7185';
    ctx.font = '800 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('apds.dll/redirect.html', 26, 138, 460);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 19px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('#target=javascript:eval(...)', 26, 178, 460);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 16px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('ZONE 0 · LOCAL COMPUTER REDIRECT', 26, 222, 460);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createLedgerCoverTexture(
  track: THREE.Texture[]
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 484, 356);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 456, 328);

    // Building console seal crest
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(256, 146, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 146, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = '800 26px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MMC', 256, 148);

    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 30px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('sccm-update.msc', 256, 252);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('OFFICIAL CONSOLE LEDGER', 256, 294);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 16px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('Zone.Identifier = 3', 256, 326);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createSwitchboardPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): SwitchboardPbrPalette {
  const floor = createSwitchboardFloorMaps(track);
  const wall = createSwitchboardWallMaps(track);
  const wood = createMahoganyGrainMap(track);
  const brass = createBrushedMetalMap('#e09b2d', '#fef3c7', track);
  const steel = createBrushedMetalMap('#cbd5e1', '#ffffff', track);

  return {
    hallFloorMat: new THREE.MeshStandardMaterial({
      map: floor.map,
      bumpMap: floor.bumpMap,
      bumpScale: 0.035,
      color: 0xffffff,
      roughness: 0.44,
      metalness: 0.24,
    }),
    hallWallMat: new THREE.MeshStandardMaterial({
      map: wall.map,
      bumpMap: wall.bumpMap,
      bumpScale: 0.04,
      color: 0xffffff,
      roughness: 0.72,
      metalness: 0.14,
    }),
    mahoganyWoodMat: new THREE.MeshStandardMaterial({
      map: wood.map,
      bumpMap: wood.bumpMap,
      bumpScale: 0.025,
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.1,
    }),
    darkWalnutMat: new THREE.MeshStandardMaterial({
      color: 0x3b1d12,
      roughness: 0.62,
      metalness: 0.08,
    }),
    leatherBlotterMat: new THREE.MeshStandardMaterial({
      color: 0x16382b,
      roughness: 0.84,
      metalness: 0.04,
    }),
    polishedBrassMat: new THREE.MeshStandardMaterial({
      map: brass,
      color: 0xffffff,
      emissive: 0x5c2d08,
      emissiveIntensity: 0.16,
      roughness: 0.22,
      metalness: 0.9,
    }),
    agedBronzeMat: new THREE.MeshStandardMaterial({
      color: 0x855225,
      roughness: 0.46,
      metalness: 0.78,
    }),
    brushedSteelMat: new THREE.MeshStandardMaterial({
      map: steel,
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.86,
    }),
    castIronMat: new THREE.MeshStandardMaterial({
      color: 0x1e2536,
      roughness: 0.72,
      metalness: 0.58,
    }),
    slateChassisMat: new THREE.MeshStandardMaterial({
      color: 0x223047,
      roughness: 0.54,
      metalness: 0.48,
    }),
    indigoEnamelMat: new THREE.MeshStandardMaterial({
      color: 0x262666,
      roughness: 0.32,
      metalness: 0.34,
    }),
    amberGlowMat: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.78,
      roughness: 0.24,
      metalness: 0.28,
    }),
    crimsonCoreMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.92,
      roughness: 0.22,
      metalness: 0.3,
    }),
    emeraldLensMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.78,
      roughness: 0.22,
      metalness: 0.28,
    }),
    skySignalMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.74,
      roughness: 0.25,
      metalness: 0.28,
    }),
    violetScanMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.84,
      roughness: 0.24,
      metalness: 0.32,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 1.15,
      roughness: 0.2,
      metalness: 0.08,
    }),
    prismGlassMat: isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: 0.44,
          roughness: 0.1,
          metalness: 0.12,
          depthWrite: false,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.56,
          roughness: 0.06,
          metalness: 0.04,
          transmission: 0.62,
          ior: 1.56,
          thickness: 0.45,
          clearcoat: 1.0,
          depthWrite: false,
        }),
    cabinetGlassMat: isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: 0xc7d2fe,
          transparent: true,
          opacity: 0.24,
          roughness: 0.14,
          metalness: 0.08,
          depthWrite: false,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xe0e7ff,
          transparent: true,
          opacity: 0.26,
          roughness: 0.08,
          metalness: 0.04,
          transmission: 0.42,
          ior: 1.5,
          thickness: 0.16,
          clearcoat: 0.9,
          depthWrite: false,
        }),
    parchmentCardMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xb45309,
      emissiveIntensity: 0.22,
      roughness: 0.66,
      metalness: 0.04,
    }),
    crackGlowMat: new THREE.MeshStandardMaterial({
      color: 0xfda4af,
      emissive: 0xf43f5e,
      emissiveIntensity: 1.25,
      roughness: 0.2,
      metalness: 0.1,
      side: THREE.DoubleSide,
    }),
  };
}

/** Procedurally extrude a true toothed brass cogwheel geometry */
export function createGearGeometry(
  outerRadius: number,
  innerRadius: number,
  teeth: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const toothRoot = outerRadius * 0.84;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;
    const pts: Array<[number, number]> = [
      [Math.cos(a0) * toothRoot, Math.sin(a0) * toothRoot],
      [Math.cos(a1) * toothRoot, Math.sin(a1) * toothRoot],
      [Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius],
      [Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius],
      [Math.cos(a4) * toothRoot, Math.sin(a4) * toothRoot],
    ];
    if (i === 0) shape.moveTo(pts[0][0], pts[0][1]);
    else shape.lineTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) shape.lineTo(pts[k][0], pts[k][1]);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/** Procedural beveled triangular optical prism geometry */
function createTriangularPrismGeometry(
  radius: number,
  height: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

/** Directional beam with exact start/end endpoints + forward-moving photon spheres */
export interface DirectionalBeamRig {
  group: THREE.Group;
  coreMat: THREE.MeshBasicMaterial;
  haloMat: THREE.MeshBasicMaterial;
  setProgress: (progress: number, timeSec: number) => void;
}

export function buildDirectionalBeamRig(
  start: THREE.Vector3,
  end: THREE.Vector3,
  colorHex: number,
  coreRadius = 0.042,
  orbCount = 3
): DirectionalBeamRig {
  const group = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(end, start);
  const fullLen = Math.max(0.1, dir.length());
  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.clone().normalize()
  );

  group.position.copy(start);
  group.quaternion.copy(quat);

  const coreMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.9,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });

  // Pivot cylinder from local y=0 -> y=fullLen so scale.y grows forward from start -> end
  const coreGeo = new THREE.CylinderGeometry(coreRadius, coreRadius, fullLen, 12);
  coreGeo.translate(0, fullLen / 2, 0);
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  const haloGeo = new THREE.CylinderGeometry(
    coreRadius * 2.4,
    coreRadius * 2.4,
    fullLen,
    12
  );
  haloGeo.translate(0, fullLen / 2, 0);
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  group.add(haloMesh);

  // Forward-pointing arrowhead cone near destination
  const headGeo = new THREE.ConeGeometry(coreRadius * 2.6, 0.26, 12);
  const headMesh = new THREE.Mesh(headGeo, coreMat);
  headMesh.position.y = fullLen - 0.14;
  group.add(headMesh);

  // Moving directional spheres strictly traveling from start (y=0) -> end (y=fullLen)
  const orbGeo = new THREE.SphereGeometry(coreRadius * 1.95, 12, 12);
  const orbMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.95,
  });
  const orbs: THREE.Mesh[] = [];
  for (let i = 0; i < orbCount; i++) {
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);
    orbs.push(orb);
  }

  return {
    group,
    coreMat,
    haloMat,
    setProgress(progress: number, timeSec: number) {
      const p = Math.max(0, Math.min(1, progress));
      group.visible = p > 0.03;
      const lenScale = Math.max(0.05, p);
      coreMesh.scale.y = lenScale;
      haloMesh.scale.y = lenScale;
      headMesh.position.y = Math.max(0.16, fullLen * lenScale - 0.12);
      coreMat.opacity = 0.35 + p * 0.6;
      haloMat.opacity = 0.12 + p * 0.22;

      for (let i = 0; i < orbs.length; i++) {
        const phase = ((timeSec * 0.95 + i / orbs.length) % 1 + 1) % 1;
        orbs[i].position.y = phase * fullLen * lenScale;
        orbs[i].visible = p > 0.15;
      }
    },
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.46
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, `rgba(2, 6, 23, ${opacity})`);
    grad.addColorStop(0.62, `rgba(2, 6, 23, ${opacity * 0.45})`);
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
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
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.016;
  return mesh;
}

export function createSwitchboardPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.62
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0a1020';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 756, 180);
    ctx.fillStyle = accentHex;
    ctx.fillRect(18, 18, 12, 156);
    // Brass corner rivets
    ctx.fillStyle = '#f59e0b';
    for (const [rx, ry] of [
      [24, 24],
      [744, 24],
      [24, 168],
      [744, 168],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 35px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 48, 68, 680);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(subtitle, 48, 130, 680);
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

export function createSwitchboardTelemetryScreen(
  header: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 3.55,
  height = 1.78
): THREE.Group {
  const g = new THREE.Group();
  const outerRim = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.28, height + 0.28, 0.14),
    new THREE.MeshStandardMaterial({
      color: 0x7c4a1d,
      roughness: 0.36,
      metalness: 0.8,
    })
  );
  g.add(outerRim);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.14, height + 0.14, 0.16),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.45,
      metalness: 0.65,
    })
  );
  g.add(bezel);

  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 400;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#060b18';
    ctx.fillRect(0, 0, 768, 400);
    // Subtle CRT scanlines
    ctx.fillStyle = 'rgba(148, 163, 184, 0.04)';
    for (let y = 64; y < 400; y += 8) {
      ctx.fillRect(0, y, 768, 2);
    }
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 768, 64);
    ctx.fillStyle = '#040814';
    ctx.font = '800 28px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(header, 22, 34, 720);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 760, 392);

    ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    lines.slice(0, 5).forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#f8fafc' : '#cbd5e1';
      ctx.fillText(line, 24, 114 + idx * 62, 720);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.085;
  g.add(screen);
  return g;
}

export function buildSwitchboardHallEnvironment(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[],
  roomWidth: number,
  roomDepth: number,
  bannerTitle: string,
  bannerSubtitle: string,
  accentHex: string
): THREE.Group {
  const env = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomDepth),
    palette.hallFloorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  env.add(floor);

  // Brass floor runner guide strips grounding the hall aisle
  for (const rz of [-1.85, 2.35]) {
    const runner = new THREE.Mesh(
      new THREE.BoxGeometry(roomWidth - 3.6, 0.025, 0.08),
      palette.polishedBrassMat
    );
    runner.position.set(0, 0.013, rz);
    env.add(runner);
  }

  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, 9.6),
    palette.hallWallMat
  );
  backWall.position.set(0, 4.8, -roomDepth / 2);
  backWall.receiveShadow = true;
  env.add(backWall);

  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomDepth, 9.6),
    palette.hallWallMat
  );
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-roomWidth / 2, 4.8, 0);
  env.add(leftWall);

  const rightWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomDepth, 9.6),
    palette.hallWallMat
  );
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(roomWidth / 2, 4.8, 0);
  env.add(rightWall);

  // Mahogany baseboard skirting along back wall
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(roomWidth, 0.28, 0.14),
    palette.darkWalnutMat
  );
  baseboard.position.set(0, 0.14, -roomDepth / 2 + 0.07);
  env.add(baseboard);

  // Fluted architectural pilasters with brass capitals & plinths
  for (const x of [-roomWidth * 0.44, -roomWidth * 0.22, roomWidth * 0.44]) {
    const colBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.42, 0.64),
      palette.castIronMat
    );
    colBase.position.set(x, 0.21, -roomDepth / 2 + 0.32);
    env.add(colBase);

    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 9.0, 0.48),
      palette.mahoganyWoodMat
    );
    col.position.set(x, 4.9, -roomDepth / 2 + 0.24);
    env.add(col);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.24, 0.58),
      palette.polishedBrassMat
    );
    trim.position.set(x, 6.85, -roomDepth / 2 + 0.24);
    env.add(trim);
  }

  // Brass pendant ceiling luminaire rails with suspension rods
  for (const x of [-roomWidth * 0.32, 0, roomWidth * 0.32]) {
    for (const rx of [-1.1, 1.1]) {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8),
        palette.agedBronzeMat
      );
      rod.position.set(x + rx, 8.2, -0.8);
      env.add(rod);
    }

    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.18, 0.46),
      palette.agedBronzeMat
    );
    housing.position.set(x, 7.52, -0.8);
    env.add(housing);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.58, 0.06, 0.26),
      palette.warmLampMat
    );
    strip.position.set(x, 7.42, -0.8);
    env.add(strip);
  }

  // Brass cornice pipe across upper back wall
  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, roomWidth - 1.4, 16),
    palette.polishedBrassMat
  );
  cornice.rotation.z = Math.PI / 2;
  cornice.position.set(0, 6.72, -roomDepth / 2 + 0.42);
  env.add(cornice);

  // Rear wall banner frame shifted right & elevated clear of telemetry screen
  const bannerFrame = new THREE.Mesh(
    new THREE.BoxGeometry(6.65, 1.04, 0.16),
    palette.agedBronzeMat
  );
  bannerFrame.position.set(1.65, 6.12, -roomDepth / 2 + 0.16);
  env.add(bannerFrame);

  const bannerPlaque = createSwitchboardPlaque(
    bannerTitle,
    bannerSubtitle,
    accentHex,
    track,
    6.4,
    0.84
  );
  bannerPlaque.position.set(1.65, 6.12, -roomDepth / 2 + 0.25);
  env.add(bannerPlaque);

  // Warm/Cool studio 3-point lighting rig (1 shadow caster with tight bounds)
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e182e, 0.92);
  env.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.55);
  keyLight.position.set(6.2, 10.2, 8.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 28;
  keyLight.shadow.camera.left = -10;
  keyLight.shadow.camera.right = 10;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -6;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  env.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.68);
  fillLight.position.set(-7.8, 5.4, 4.8);
  env.add(fillLight);

  const rimLight = new THREE.PointLight(0xf59e0b, 1.25, 20);
  rimLight.position.set(0.4, 5.4, -3.2);
  env.add(rimLight);

  return env;
}

export interface SwitchboardDeskRig {
  group: THREE.Group;
  cutawayDoor: THREE.Group;
  indicatorMat: THREE.MeshStandardMaterial;
  builtInPrismMat: THREE.MeshStandardMaterial;
}

export function buildManagementSwitchboardDesk(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[],
  plaqueTitle = 'MANAGEMENT SWITCHBOARD',
  plaqueSubtitle = 'SIGNED MMC.EXE · PID 6148'
): SwitchboardDeskRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.85, 1.18, track, 0.48));

  // Stepped cast-iron & brass plinth grounded at y=0
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.14, 1.62),
    palette.castIronMat
  );
  plinth.position.y = 0.07;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const brassSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(2.88, 0.06, 1.54),
    palette.polishedBrassMat
  );
  brassSkirt.position.y = 0.17;
  group.add(brassSkirt);

  // Left & right mahogany pedestals with brass drawer pulls & trim panels
  for (const sx of [-1.08, 1.08]) {
    const ped = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 1.1, 1.4),
      palette.mahoganyWoodMat
    );
    ped.position.set(sx, 0.75, 0);
    ped.castShadow = true;
    ped.receiveShadow = true;
    group.add(ped);

    // 3 drawer fronts + brass pulls on each pedestal
    for (let d = 0; d < 3; d++) {
      const drawer = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.28, 0.04),
        palette.darkWalnutMat
      );
      drawer.position.set(sx, 0.42 + d * 0.34, 0.71);
      group.add(drawer);

      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.04, 0.06),
        palette.polishedBrassMat
      );
      handle.position.set(sx, 0.42 + d * 0.34, 0.75);
      group.add(handle);
    }
  }

  // Central cutaway equipment bay housing internal switchboard bus & coiled patch cables
  const backBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.54, 1.1, 0.16),
    palette.slateChassisMat
  );
  backBoard.position.set(0, 0.75, -0.58);
  group.add(backBoard);

  // Internal relay bus bars & brass patch jacks
  const busBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.12, 0.08),
    palette.polishedBrassMat
  );
  busBar.position.set(0, 1.02, -0.46);
  group.add(busBar);

  for (let i = 0; i < 4; i++) {
    const jack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.24, 14),
      i < 2 ? palette.polishedBrassMat : palette.skySignalMat
    );
    jack.rotation.x = Math.PI / 2;
    jack.position.set(-0.45 + i * 0.3, 0.76, -0.44);
    group.add(jack);

    // Draped curved patch cable using TubeGeometry
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.45 + i * 0.3, 0.74, -0.34),
      new THREE.Vector3(-0.42 + i * 0.3, 0.42, -0.18),
      new THREE.Vector3(-0.32 + i * 0.3, 0.36, -0.42),
    ]);
    const cable = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 12, 0.022, 6, false),
      i % 2 === 0 ? palette.agedBronzeMat : palette.indigoEnamelMat
    );
    group.add(cable);
  }

  // Hinged front cutaway glass inspection door with brass frame & building crest medallion
  const cutawayDoor = new THREE.Group();
  cutawayDoor.position.set(-0.74, 0.75, 0.68);
  const doorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.46, 1.02, 0.04),
    palette.cabinetGlassMat
  );
  doorGlass.position.set(0.73, 0, 0);
  doorGlass.renderOrder = 3;
  cutawayDoor.add(doorGlass);

  for (const ry of [-0.49, 0.49]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.06, 0.07),
      palette.polishedBrassMat
    );
    rail.position.set(0.74, ry, 0);
    cutawayDoor.add(rail);
  }
  for (const rx of [0.02, 1.46]) {
    const stile = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 1.02, 0.07),
      palette.polishedBrassMat
    );
    stile.position.set(rx, 0, 0);
    cutawayDoor.add(stile);
  }
  // Building Crest Medallion on cutaway door
  const crestRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.032, 10, 24),
    palette.polishedBrassMat
  );
  crestRing.position.set(0.74, 0.04, 0.04);
  cutawayDoor.add(crestRing);
  const crestCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.03, 18),
    palette.indigoEnamelMat
  );
  crestCore.rotation.x = Math.PI / 2;
  crestCore.position.set(0.74, 0.04, 0.035);
  cutawayDoor.add(crestCore);
  group.add(cutawayDoor);

  // Beveled mahogany desktop + inlaid emerald leather desk blotter
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.04, 0.13, 1.62),
    palette.mahoganyWoodMat
  );
  deskTop.position.y = 1.36;
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  group.add(deskTop);

  const deskBrassEdge = new THREE.Mesh(
    new THREE.BoxGeometry(3.08, 0.04, 1.66),
    palette.polishedBrassMat
  );
  deskBrassEdge.position.y = 1.32;
  group.add(deskBrassEdge);

  const blotter = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 0.025, 0.94),
    palette.leatherBlotterMat
  );
  blotter.position.set(0, 1.438, 0.16);
  group.add(blotter);

  // Upright brass switchboard turret header (analog gauges + toggle switches + status lamps)
  const upperBoard = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 1.12, 0.38),
    palette.indigoEnamelMat
  );
  upperBoard.position.set(0, 1.98, -0.54);
  upperBoard.castShadow = true;
  group.add(upperBoard);

  const crestBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.84, 0.12, 0.46),
    palette.polishedBrassMat
  );
  crestBar.position.set(0, 2.58, -0.54);
  group.add(crestBar);

  // Analog brass bezel dials flanking the top of the switchboard
  for (const gx of [-1.06, 1.06]) {
    const dialRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.17, 0.07, 20),
      palette.polishedBrassMat
    );
    dialRim.rotation.x = Math.PI / 2;
    dialRim.position.set(gx, 2.22, -0.34);
    group.add(dialRim);

    const dialFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.135, 0.08, 20),
      palette.parchmentCardMat
    );
    dialFace.rotation.x = Math.PI / 2;
    dialFace.position.set(gx, 2.22, -0.335);
    group.add(dialFace);

    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.11, 0.02),
      palette.crimsonCoreMat
    );
    needle.position.set(gx + 0.02, 2.25, -0.29);
    needle.rotation.z = -0.45;
    group.add(needle);
  }

  // Row of 5 brass-bezel status indicator bulbs
  const indicatorMat = palette.emeraldLensMat.clone();
  for (let i = 0; i < 5; i++) {
    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.085, 0.06, 14),
      palette.polishedBrassMat
    );
    socket.rotation.x = Math.PI / 2;
    socket.position.set(-0.64 + i * 0.32, 2.26, -0.34);
    group.add(socket);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 12),
      indicatorMat
    );
    bulb.position.set(-0.64 + i * 0.32, 2.26, -0.3);
    group.add(bulb);
  }

  // Row of tactile brass toggle switches beneath the plaque
  for (let i = 0; i < 6; i++) {
    const toggle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.024, 0.11, 8),
      palette.brushedSteelMat
    );
    toggle.rotation.x = Math.PI / 3;
    toggle.position.set(-0.85 + i * 0.34, 1.54, -0.31);
    group.add(toggle);
  }

  // Compact desk-mounted side help-glass prism bracket (matching Step 1 story cue!)
  const bracket = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.12, 0.24),
    palette.agedBronzeMat
  );
  bracket.position.set(1.26, 1.48, -0.1);
  group.add(bracket);
  const builtInPrismMat = palette.amberGlowMat.clone();
  const miniPrism = new THREE.Mesh(
    createTriangularPrismGeometry(0.16, 0.36),
    palette.prismGlassMat
  );
  miniPrism.position.set(1.26, 1.72, -0.1);
  group.add(miniPrism);
  const miniCrack = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.3),
    builtInPrismMat
  );
  miniCrack.position.set(1.26, 1.72, -0.1);
  group.add(miniCrack);

  const plaque = createSwitchboardPlaque(
    plaqueTitle,
    plaqueSubtitle,
    '#f59e0b',
    track,
    2.18,
    0.44
  );
  plaque.position.set(0, 1.84, -0.34);
  group.add(plaque);

  return { group, cutawayDoor, indicatorMat, builtInPrismMat };
}

export interface GildedLedgerRig {
  group: THREE.Group;
  coverPivot: THREE.Group;
  indexCard: THREE.Mesh;
  cardMat: THREE.MeshStandardMaterial;
}

export function buildGildedLedgerFolder(
  palette: SwitchboardPbrPalette,
  track?: THREE.Texture[]
): GildedLedgerRig {
  const group = new THREE.Group();

  // Back gilded brass cover plate resting flush at y=0
  const backCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.055, 0.88),
    palette.polishedBrassMat
  );
  backCover.position.y = 0.028;
  backCover.castShadow = true;
  group.add(backCover);

  // Rounded leather-and-brass book spine along left edge
  const spine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.88, 16),
    palette.agedBronzeMat
  );
  spine.rotation.x = Math.PI / 2;
  spine.position.set(-0.58, 0.078, 0);
  group.add(spine);

  // Stacked parchment inner ledger pages
  const pageBlock = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.06, 0.78),
    palette.parchmentCardMat
  );
  pageBlock.position.set(0.02, 0.082, 0);
  group.add(pageBlock);

  // Raised rigged amber StringTable index card with crisp readable texture
  const cardTex = track ? createStringTableCardTexture(track) : null;
  const cardMat = new THREE.MeshStandardMaterial({
    map: cardTex ?? undefined,
    color: cardTex ? 0xffffff : 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.34,
    metalness: 0.12,
  });
  const indexCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.032, 0.62),
    cardMat
  );
  indexCard.position.set(0.03, 0.128, 0);
  group.add(indexCard);

  // Hinged ornate front cover with brass corners & official console seal texture
  const coverPivot = new THREE.Group();
  coverPivot.position.set(-0.56, 0.12, 0);

  const coverTex = track ? createLedgerCoverTexture(track) : null;
  const frontCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.052, 0.88),
    palette.indigoEnamelMat
  );
  frontCover.position.set(0.58, 0.026, 0);
  frontCover.castShadow = true;
  coverPivot.add(frontCover);

  if (coverTex) {
    const coverArt = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 0.8),
      new THREE.MeshBasicMaterial({ map: coverTex })
    );
    coverArt.rotation.x = -Math.PI / 2;
    coverArt.position.set(0.58, 0.056, 0);
    coverPivot.add(coverArt);
  }

  // Decorative brass corner clasps on front cover
  for (const [cx, cz] of [
    [1.12, 0.4],
    [1.12, -0.4],
    [0.06, 0.4],
    [0.06, -0.4],
  ]) {
    const corner = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.066, 0.12),
      palette.polishedBrassMat
    );
    corner.position.set(cx, 0.026, cz);
    coverPivot.add(corner);
  }

  group.add(coverPivot);
  return { group, coverPivot, indexCard, cardMat };
}

export interface HelpPrismRig {
  group: THREE.Group;
  prismGroup: THREE.Group;
  ringMat: THREE.MeshStandardMaterial;
  crackMat: THREE.MeshStandardMaterial;
  chuteGlowMat: THREE.MeshStandardMaterial;
  chutePulses: THREE.Mesh[];
}

export function buildCrackedHelpPrismTower(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): HelpPrismRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.22, 1.22, track, 0.46));

  // Turned LatheGeometry ornate optical instrument pedestal (bottom at y=0)
  const lathePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.98, 0.0),
    new THREE.Vector2(0.94, 0.18),
    new THREE.Vector2(0.76, 0.28),
    new THREE.Vector2(0.54, 0.36),
    new THREE.Vector2(0.46, 0.72),
    new THREE.Vector2(0.36, 1.18),
    new THREE.Vector2(0.52, 1.32),
    new THREE.Vector2(0.48, 1.42),
    new THREE.Vector2(0.0, 1.42),
  ];
  const pedestal = new THREE.Mesh(
    new THREE.LatheGeometry(lathePts, 24),
    palette.castIronMat
  );
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  group.add(pedestal);

  // Brass collar rings around turned pedestal
  for (const [ry, rr] of [
    [0.24, 0.84],
    [0.84, 0.45],
    [1.36, 0.52],
  ]) {
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(rr, 0.036, 10, 28),
      palette.polishedBrassMat
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = ry;
    group.add(collar);
  }

  // Twin arched brass mounting yoke cradling the gimbal ring
  const yokeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, 2.28, 0),
    new THREE.Vector3(-0.62, 1.56, 0),
    new THREE.Vector3(0, 1.38, 0),
    new THREE.Vector3(0.62, 1.56, 0),
    new THREE.Vector3(0.78, 2.28, 0),
  ]);
  const yoke = new THREE.Mesh(
    new THREE.TubeGeometry(yokeCurve, 24, 0.055, 10, false),
    palette.polishedBrassMat
  );
  group.add(yoke);

  // Hidden brass script chute U-trough angling downward to the right
  const chuteGroup = new THREE.Group();
  chuteGroup.position.set(0.68, 1.08, 0.16);
  chuteGroup.rotation.z = -0.42;

  const chuteFloor = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.08, 0.54),
    palette.polishedBrassMat
  );
  chuteGroup.add(chuteFloor);
  for (const sz of [-0.25, 0.25]) {
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.22, 0.06),
      palette.agedBronzeMat
    );
    sideWall.position.set(0, 0.1, sz);
    chuteGroup.add(sideWall);
  }

  const chuteGlowMat = palette.crimsonCoreMat.clone();
  const chuteRibbon = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.035, 0.36),
    chuteGlowMat
  );
  chuteRibbon.position.set(0, 0.065, 0);
  chuteGroup.add(chuteRibbon);

  // Moving crimson script pulse slugs sliding down the brass chute
  const chutePulses: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const slug = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.06, 0.24),
      palette.amberGlowMat
    );
    slug.position.set(-0.4 + i * 0.4, 0.11, 0);
    chuteGroup.add(slug);
    chutePulses.push(slug);
  }
  group.add(chuteGroup);

  // Outer brass gimbal ring + rotating Cracked Triangular Help-Glass Prism
  const ringMat = palette.amberGlowMat.clone();
  const gimbal = new THREE.Mesh(
    new THREE.TorusGeometry(0.8, 0.052, 12, 32),
    ringMat
  );
  gimbal.position.y = 2.28;
  group.add(gimbal);

  const prismGroup = new THREE.Group();
  prismGroup.position.y = 2.28;

  const prismGeo = createTriangularPrismGeometry(0.62, 1.24);
  const prismMesh = new THREE.Mesh(prismGeo, palette.prismGlassMat);
  prismMesh.renderOrder = 2;
  prismGroup.add(prismMesh);

  // Crisp optical edge wireframe highlighting the 3-sided prism facets
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(prismGeo, 20),
    new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72 })
  );
  prismGroup.add(edges);

  // Brass top/bottom triangular prism end-caps
  for (const cy of [-0.64, 0.64]) {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.06, 3),
      palette.polishedBrassMat
    );
    cap.position.y = cy;
    prismGroup.add(cap);
  }

  // Visible jagged internal fracture / crack shards glowing crimson when triggered!
  const crackMat = palette.crackGlowMat.clone();
  const crackShape = new THREE.Shape();
  crackShape.moveTo(-0.22, 0.48);
  crackShape.lineTo(0.06, 0.18);
  crackShape.lineTo(-0.14, -0.06);
  crackShape.lineTo(0.2, -0.46);
  crackShape.lineTo(0.12, -0.46);
  crackShape.lineTo(-0.22, -0.04);
  crackShape.lineTo(-0.02, 0.18);
  crackShape.lineTo(-0.28, 0.48);
  crackShape.closePath();
  const crackMeshA = new THREE.Mesh(new THREE.ShapeGeometry(crackShape), crackMat);
  crackMeshA.position.z = 0.08;
  prismGroup.add(crackMeshA);

  const crackMeshB = new THREE.Mesh(new THREE.ShapeGeometry(crackShape), crackMat);
  crackMeshB.rotation.y = Math.PI / 3;
  crackMeshB.scale.set(0.85, 0.78, 1);
  prismGroup.add(crackMeshB);

  group.add(prismGroup);

  const plaque = createSwitchboardPlaque(
    'CRACKED HELP-GLASS PRISM',
    'apds.dll · redirect.html XSS',
    '#f43f5e',
    track,
    2.1,
    0.46
  );
  plaque.position.set(0, 0.62, 0.72);
  group.add(plaque);

  return { group, prismGroup, ringMat, crackMat, chuteGlowMat, chutePulses };
}

export interface FoldingPressRig {
  group: THREE.Group;
  rollerTop: THREE.Mesh;
  rollerBottom: THREE.Mesh;
  gearTop: THREE.Mesh;
  gearBottom: THREE.Mesh;
  airborneCore: THREE.Group;
  coreSatellites: THREE.Mesh[];
  coreHaloA: THREE.Mesh;
  coreHaloB: THREE.Mesh;
  coreMat: THREE.MeshStandardMaterial;
}

export function buildClockworkFoldingPress(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): FoldingPressRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.45, 1.12, track, 0.46));

  // Heavy cast-iron stepped machine bed
  const bedFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 0.18, 1.5),
    palette.castIronMat
  );
  bedFoot.position.y = 0.09;
  bedFoot.castShadow = true;
  bedFoot.receiveShadow = true;
  group.add(bedFoot);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.16, 0.84, 1.34),
    palette.slateChassisMat
  );
  base.position.y = 0.6;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const brassDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.08, 1.4),
    palette.polishedBrassMat
  );
  brassDeck.position.y = 1.04;
  group.add(brassDeck);

  // Twin brass A-frame side stanchions with arched bearing caps
  for (const sx of [-0.9, 0.9]) {
    const stanchion = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 1.48, 0.86),
      palette.agedBronzeMat
    );
    stanchion.position.set(sx, 1.82, 0);
    stanchion.castShadow = true;
    group.add(stanchion);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.24, 18),
      palette.polishedBrassMat
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.set(sx, 2.54, 0);
    group.add(cap);
  }

  // Twin grooved clockwork rollers (steel top + bronze bottom)
  const rollerGeo = new THREE.CylinderGeometry(0.23, 0.23, 1.66, 20);
  const rollerTop = new THREE.Mesh(rollerGeo, palette.brushedSteelMat);
  rollerTop.rotation.z = Math.PI / 2;
  rollerTop.position.set(0, 2.04, 0);
  rollerTop.castShadow = true;
  group.add(rollerTop);

  // Visible flutes/grooves on rollers so spin is unmistakably legible
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 1.62, 0.03),
      palette.agedBronzeMat
    );
    rib.position.set(Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23);
    rollerTop.add(rib);
  }

  const rollerBottom = new THREE.Mesh(rollerGeo, palette.agedBronzeMat);
  rollerBottom.rotation.z = Math.PI / 2;
  rollerBottom.position.set(0, 1.5, 0);
  rollerBottom.castShadow = true;
  group.add(rollerBottom);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 1.62, 0.03),
      palette.polishedBrassMat
    );
    rib.position.set(Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23);
    rollerBottom.add(rib);
  }

  // Meshed external toothed brass cogwheels on the right-hand drive face
  const gearGeo = createGearGeometry(0.29, 0.08, 12, 0.09);
  const gearTop = new THREE.Mesh(gearGeo, palette.polishedBrassMat);
  gearTop.rotation.y = Math.PI / 2;
  gearTop.position.set(1.06, 2.04, 0);
  group.add(gearTop);

  const gearBottom = new THREE.Mesh(gearGeo, palette.brushedSteelMat);
  gearBottom.rotation.y = Math.PI / 2;
  gearBottom.position.set(1.06, 1.5, 0);
  group.add(gearBottom);

  // Airborne assembling Faceted Crimson Engine Core (Zero-Disk CLR PASTELOADER)
  const airborneCore = new THREE.Group();
  airborneCore.position.set(0, 3.24, 0);

  const coreMat = palette.crimsonCoreMat.clone();
  const octa = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), coreMat);
  airborneCore.add(octa);

  // Brass equatorial rotor collar around crimson core
  const rotorBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.04, 10, 24),
    palette.polishedBrassMat
  );
  rotorBand.rotation.x = Math.PI / 2;
  airborneCore.add(rotorBand);

  const coreHaloA = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.04, 10, 32),
    palette.amberGlowMat
  );
  coreHaloA.rotation.x = Math.PI / 3;
  airborneCore.add(coreHaloA);

  const coreHaloB = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.036, 10, 32),
    palette.skySignalMat
  );
  coreHaloB.rotation.y = Math.PI / 3;
  airborneCore.add(coreHaloB);

  // 4 assembling crimson/brass turbine satellite fins that converge inward as engine builds
  const coreSatellites: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.28, 0.08),
      i % 2 === 0 ? palette.polishedBrassMat : coreMat
    );
    const a = (i * Math.PI) / 2;
    fin.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
    fin.rotation.y = -a;
    airborneCore.add(fin);
    coreSatellites.push(fin);
  }

  group.add(airborneCore);

  const plaque = createSwitchboardPlaque(
    'CLOCKWORK FOLDING PRESS',
    'DotNetToJScript · CLR IN RAM',
    '#a855f7',
    track,
    2.12,
    0.46
  );
  plaque.position.set(0, 0.56, 0.72);
  group.add(plaque);

  return {
    group,
    rollerTop,
    rollerBottom,
    gearTop,
    gearBottom,
    airborneCore,
    coreSatellites,
    coreHaloA,
    coreHaloB,
    coreMat,
  };
}

export interface CourierBoothRig {
  group: THREE.Group;
  doorPivot: THREE.Group;
  twinLockerGroup: THREE.Group;
  lockerMat: THREE.MeshStandardMaterial;
  antennaLampMat: THREE.MeshStandardMaterial;
  radioWaves: THREE.Mesh[];
}

export function buildCourierSurrogateBooth(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[]
): CourierBoothRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.38, 1.15, track, 0.48));

  // Brushed-steel threshold floor deck
  const floorBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.14, 0.22, 1.48),
    palette.castIronMat
  );
  floorBase.position.y = 0.11;
  floorBase.castShadow = true;
  floorBase.receiveShadow = true;
  group.add(floorBase);

  // Back wall + 4 chamfered corner steel columns + frosted glass side panels
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(1.98, 3.08, 0.14),
    palette.indigoEnamelMat
  );
  backWall.position.set(0, 1.76, -0.64);
  backWall.castShadow = true;
  group.add(backWall);

  for (const [cx, cz] of [
    [-0.98, -0.64],
    [0.98, -0.64],
    [-0.98, 0.64],
    [0.98, 0.64],
  ]) {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 3.12, 0.14),
      palette.brushedSteelMat
    );
    col.position.set(cx, 1.78, cz);
    col.castShadow = true;
    group.add(col);
  }

  for (const sx of [-0.98, 0.98]) {
    const kickPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.96, 1.24),
      palette.slateChassisMat
    );
    kickPlate.position.set(sx, 0.7, 0);
    group.add(kickPlate);

    const sideGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 2.04, 1.18),
      palette.cabinetGlassMat
    );
    sideGlass.position.set(sx, 2.22, 0);
    sideGlass.renderOrder = 3;
    group.add(sideGlass);
  }

  // Crown roof cornice with brass transom trim
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.22, 1.56),
    palette.brushedSteelMat
  );
  roof.position.set(0, 3.42, 0);
  roof.castShadow = true;
  group.add(roof);

  const roofTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.28, 0.08, 1.62),
    palette.polishedBrassMat
  );
  roofTrim.position.set(0, 3.55, 0);
  group.add(roofTrim);

  // REAL TWIN STORAGE LOCKER inside booth (left + right louvered bays, seam, brass lock plates)
  const twinLockerGroup = new THREE.Group();
  twinLockerGroup.position.set(0, 0.22, -0.06);

  const lockerChassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 1.88, 0.78),
    palette.slateChassisMat
  );
  lockerChassis.position.y = 0.94;
  twinLockerGroup.add(lockerChassis);

  const lockerMat = palette.skySignalMat.clone();
  for (const lx of [-0.32, 0.32]) {
    // Individual twin locker door panel
    const bayDoor = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 1.7, 0.06),
      lockerMat
    );
    bayDoor.position.set(lx, 0.94, 0.39);
    twinLockerGroup.add(bayDoor);

    // Ventilation louver slits on each locker door
    for (let v = 0; v < 4; v++) {
      const vent = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.04, 0.08),
        palette.castIronMat
      );
      vent.position.set(lx, 1.48 - v * 0.1, 0.41);
      twinLockerGroup.add(vent);
    }

    // Brass lock plate & handle
    const lockPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.22, 0.09),
      palette.polishedBrassMat
    );
    lockPlate.position.set(lx + (lx < 0 ? 0.2 : -0.2), 0.94, 0.42);
    twinLockerGroup.add(lockPlate);
  }
  group.add(twinLockerGroup);

  // Hinged frosted-glass booth door with brass hinges & vertical pull bar
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.91, 1.78, 0.66);

  const doorPane = new THREE.Mesh(
    new THREE.BoxGeometry(1.82, 2.94, 0.05),
    palette.cabinetGlassMat
  );
  doorPane.position.set(0.91, 0, 0);
  doorPane.renderOrder = 4;
  doorPivot.add(doorPane);

  for (const ry of [-1.45, 1.45]) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(1.84, 0.08, 0.08),
      palette.brushedSteelMat
    );
    bar.position.set(0.91, ry, 0);
    doorPivot.add(bar);
  }
  const doorHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.54, 10),
    palette.polishedBrassMat
  );
  doorHandle.position.set(1.68, 0, 0.08);
  doorPivot.add(doorHandle);
  group.add(doorPivot);

  // Rooftop covert dipole radio transmitter mast + expanding TLS 1.3 pulse rings
  const mastBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.28, 0.16, 16),
    palette.agedBronzeMat
  );
  mastBase.position.set(0, 3.66, 0);
  group.add(mastBase);

  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.068, 1.05, 12),
    palette.brushedSteelMat
  );
  mast.position.set(0, 4.24, 0);
  group.add(mast);

  // Dipole crossbars on antenna mast
  for (const [cy, cw] of [
    [4.12, 0.62],
    [4.42, 0.42],
  ]) {
    const cross = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, cw, 8),
      palette.polishedBrassMat
    );
    cross.rotation.z = Math.PI / 2;
    cross.position.set(0, cy, 0);
    group.add(cross);
  }

  const antennaLampMat = palette.emeraldLensMat.clone();
  const beaconOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    antennaLampMat
  );
  beaconOrb.position.set(0, 4.82, 0);
  group.add(beaconOrb);

  // Expanding crimson RF signal rings radiating from mast tip
  const radioWaves: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const wave = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.024, 8, 28),
      new THREE.MeshBasicMaterial({
        color: 0xf43f5e,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      })
    );
    wave.rotation.x = Math.PI / 2;
    wave.position.set(0, 4.82, 0);
    group.add(wave);
    radioWaves.push(wave);
  }

  const plaque = createSwitchboardPlaque(
    'SEALED COURIER BOOTH',
    'dllhost.exe (PID 7320) · Beacon',
    '#38bdf8',
    track,
    2.02,
    0.44
  );
  plaque.position.set(0, 0.46, 0.78);
  group.add(plaque);

  return {
    group,
    doorPivot,
    twinLockerGroup,
    lockerMat,
    antennaLampMat,
    radioWaves,
  };
}

export interface WatchtowerLensRig {
  group: THREE.Group;
  turretHead: THREE.Group;
  lensMat: THREE.MeshStandardMaterial;
  beamCone: THREE.Mesh;
  beamMat: THREE.MeshBasicMaterial;
}

export function buildWatchtowerLensRig(
  palette: SwitchboardPbrPalette,
  track: THREE.Texture[],
  beamLength = 6.2
): WatchtowerLensRig {
  const group = new THREE.Group();
  group.add(createContactShadow(0.98, 0.98, track, 0.42));

  // Turned cast-iron & bronze watchtower pedestal
  const basePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.68, 0.24),
    new THREE.Vector2(0.42, 0.42),
    new THREE.Vector2(0.3, 1.55),
    new THREE.Vector2(0.24, 2.28),
    new THREE.Vector2(0.38, 2.42),
    new THREE.Vector2(0.0, 2.42),
  ];
  const column = new THREE.Mesh(
    new THREE.LatheGeometry(basePts, 20),
    palette.agedBronzeMat
  );
  column.castShadow = true;
  column.receiveShadow = true;
  group.add(column);

  // Azimuth brass gear ring
  const azRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.045, 10, 24),
    palette.polishedBrassMat
  );
  azRing.rotation.x = Math.PI / 2;
  azRing.position.y = 2.42;
  group.add(azRing);

  // Pivoting optical turret head pointing along +Z in local coordinates
  const turretHead = new THREE.Group();
  turretHead.position.y = 2.74;

  // Main turned brass telescope barrel
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.34, 1.02, 22),
    palette.polishedBrassMat
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.castShadow = true;
  turretHead.add(barrel);

  // Dark bronze knurled focus collar + sun hood
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.31, 0.22, 22),
    palette.castIronMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.z = 0.22;
  turretHead.add(collar);

  const hood = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.26, 0.28, 22, 1, true),
    palette.agedBronzeMat
  );
  hood.rotation.x = Math.PI / 2;
  hood.position.z = 0.56;
  turretHead.add(hood);

  // Top brass finder scope
  const finder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.62, 14),
    palette.brushedSteelMat
  );
  finder.rotation.x = Math.PI / 2;
  finder.position.set(0, 0.34, 0.08);
  turretHead.add(finder);

  // Multi-element glowing emerald optical objective lens
  const lensMat = palette.emeraldLensMat.clone();
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.08, 22),
    lensMat
  );
  lens.rotation.x = Math.PI / 2;
  lens.position.z = 0.52;
  turretHead.add(lens);

  // Attached volumetric emerald inspection cone firing strictly out of +Z lens!
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const coneGeo = new THREE.ConeGeometry(0.74, beamLength, 20, 1, true);
  // Rotate so apex is at z=0.55 and widens along +Z to beamLength
  coneGeo.translate(0, -beamLength / 2, 0);
  coneGeo.rotateX(-Math.PI / 2);
  const beamCone = new THREE.Mesh(coneGeo, beamMat);
  beamCone.position.z = 0.55;
  beamCone.visible = false;
  turretHead.add(beamCone);

  group.add(turretHead);

  const plaque = createSwitchboardPlaque(
    'WATCHTOWER LENS',
    'KQL Triad · CVE-2024-43572',
    '#10b981',
    track,
    1.9,
    0.42
  );
  plaque.position.set(0, 0.58, 0.64);
  group.add(plaque);

  return { group, turretHead, lensMat, beamCone, beamMat };
}

export function disposeStepScene(
  root: THREE.Group,
  textures: THREE.Texture[]
): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      obj.geometry?.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material?.dispose();
      }
    }
  });
  textures.forEach((t) => t.dispose());
}
