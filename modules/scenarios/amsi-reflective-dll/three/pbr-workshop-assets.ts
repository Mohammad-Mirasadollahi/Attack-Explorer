import * as THREE from 'three';

export interface WorkshopPbrPalette {
  labFloorMat: THREE.MeshStandardMaterial;
  labWallMat: THREE.MeshStandardMaterial;
  anodizedSteelMat: THREE.MeshStandardMaterial;
  brushedChromeMat: THREE.MeshStandardMaterial;
  gunmetalMat: THREE.MeshStandardMaterial;
  hazardStripeMat: THREE.MeshStandardMaterial;
  conveyorBeltMat: THREE.MeshStandardMaterial;
  cyanXrayMat: THREE.MeshStandardMaterial;
  copperFuseMat: THREE.MeshStandardMaterial;
  brassJumperMat: THREE.MeshStandardMaterial;
  brassDarkMat: THREE.MeshStandardMaterial;
  amberRwxMat: THREE.MeshStandardMaterial;
  crimsonThreatMat: THREE.MeshStandardMaterial;
  violetUvMat: THREE.MeshStandardMaterial;
  emeraldSafeMat: THREE.MeshStandardMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  blueSafetyGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
  paperRibbonMat: THREE.MeshStandardMaterial;
  pipeCyanMat: THREE.MeshStandardMaterial;
  pipeCopperMat: THREE.MeshStandardMaterial;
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
    // Precision dark ESD anti-static epoxy cleanroom floor tiles
    ctx.fillStyle = '#243042';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#29374b' : '#2e3e54';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        // Subtle matte ESD speckle & specular brushed micro-grain
        ctx.fillStyle = 'rgba(148, 163, 184, 0.06)';
        ctx.fillRect(x + 10, y + 12, 22, 6);
        ctx.fillRect(x + 30, y + 38, 18, 6);
      }
    }
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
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
    // Corner alignment bolts in ESD floor tiles
    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    for (let y = 8; y < 512; y += 64) {
      for (let x = 8; x < 512; x += 64) {
        ctx.fillRect(x, y, 3, 3);
        ctx.fillRect(x + 45, y + 45, 3, 3);
      }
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
    bctx.fillStyle = '#cfcfcf';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#505050';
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

function createWorkshopWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Upper dark architectural cleanroom steel acoustic cladding
    ctx.fillStyle = '#1b2638';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 340; y += 68) {
      ctx.fillStyle = y % 136 === 0 ? '#1e2b3e' : '#233248';
      ctx.fillRect(0, y, 512, 66);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.fillRect(0, y + 66, 512, 2);
    }
    // Cleanroom illuminated cyan trim band + brushed aluminum dado rail
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 340, 512, 8);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 348, 512, 10);
    // Lower armored wainscoting panels
    ctx.fillStyle = '#151e2e';
    ctx.fillRect(0, 358, 512, 154);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    for (let x = 16; x < 512; x += 128) {
      ctx.strokeRect(x, 374, 96, 118);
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
    bctx.fillStyle = '#626262';
    for (let y = 0; y < 256; y += 34) {
      bctx.fillRect(0, y + 32, 256, 2);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);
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
    for (let i = 0; i < 180; i++) {
      ctx.globalAlpha = 0.08 + (i % 4) * 0.028;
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
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createHazardStripeTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#f59e0b';
    for (let x = -64; x < 320; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 64);
      ctx.lineTo(x + 24, 64);
      ctx.lineTo(x + 48, 0);
      ctx.lineTo(x + 24, 0);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createConveyorBeltTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#273449';
    for (let x = 0; x < 256; x += 24) {
      ctx.fillRect(x, 8, 9, 112);
    }
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, 256, 6);
    ctx.fillRect(0, 122, 256, 6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createPaperTapeTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(0, 0, 256, 512);
    // Tractor-feed sprocket holes
    ctx.fillStyle = '#64748b';
    for (let y = 16; y < 512; y += 26) {
      ctx.beginPath();
      ctx.arc(16, y, 5, 0, Math.PI * 2);
      ctx.arc(240, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 17px ui-monospace, monospace';
    const lines = [
      'EID 4104 SCRIPT LOG',
      'PID 5412 WKS-FIN-09',
      '-------------------',
      'LoadLibrary("amsi")',
      'GetProcAddress(',
      ' "AmsiScanBuffer")',
      'VA: 0x7FF9C2142840',
      'VirtualProtect 0x40',
      'Marshal.Copy(6B)',
      'B8 57 00 07 80 C3',
      'PRE-BYPASS CAPTURED',
      '-------------------',
      'SYSMON EID 1 MATCH',
      'winword -> pwsh',
    ];
    lines.forEach((ln, idx) => {
      ctx.fillStyle =
        idx >= 3 && idx <= 9 ? '#991b1b' : idx === 0 || idx === 10 ? '#065f46' : '#0f172a';
      ctx.fillText(ln, 30, 36 + idx * 34, 196);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createFuseBedSilkscreen(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 96);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 88);
    const bytes = ['4C', '8B', 'DC', '49', '89', '5B'];
    bytes.forEach((b, i) => {
      const cx = 56 + i * 80;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx - 28, 16, 56, 64);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - 28, 16, 56, 64);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 28px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b, cx, 58);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createBrassJumperEngraving(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ca8a04';
    ctx.fillRect(0, 0, 512, 96);
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(14, 14, 484, 68);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 484, 68);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('B8 57 00 07 80 C3', 256, 60);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createWorkshopPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): WorkshopPbrPalette {
  const floorMaps = createWorkshopFloorMaps(track);
  const wallMaps = createWorkshopWallMaps(track);
  const steelTex = createBrushedMetal('#475569', '#cbd5e1', track);
  const chromeTex = createBrushedMetal('#94a3b8', '#f8fafc', track);
  const gunmetalTex = createBrushedMetal('#1e293b', '#64748b', track);
  const brassTex = createBrushedMetal('#ca8a04', '#fef08a', track);
  const copperTex = createBrushedMetal('#b45309', '#fed7aa', track);
  const hazardTex = createHazardStripeTexture(track);
  const beltTex = createConveyorBeltTexture(track);
  const paperTex = createPaperTapeTexture(track);

  return {
    labFloorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.018,
      roughness: 0.38,
      metalness: 0.14,
    }),
    labWallMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wallMaps.map,
      bumpMap: wallMaps.bumpMap,
      bumpScale: 0.014,
      roughness: 0.52,
      metalness: 0.16,
    }),
    anodizedSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.34,
      metalness: 0.72,
    }),
    brushedChromeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: chromeTex,
      roughness: 0.2,
      metalness: 0.86,
    }),
    gunmetalMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gunmetalTex,
      roughness: 0.44,
      metalness: 0.66,
    }),
    hazardStripeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: hazardTex,
      roughness: 0.5,
      metalness: 0.14,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: beltTex,
      roughness: 0.74,
      metalness: 0.12,
    }),
    cyanXrayMat: new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.2,
      metalness: 0.34,
      emissive: 0x0891b2,
      emissiveIntensity: 0.82,
    }),
    copperFuseMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: copperTex,
      roughness: 0.24,
      metalness: 0.86,
      emissive: 0xc2410c,
      emissiveIntensity: 0.36,
    }),
    brassJumperMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.2,
      metalness: 0.9,
      emissive: 0x92400e,
      emissiveIntensity: 0.3,
    }),
    brassDarkMat: new THREE.MeshStandardMaterial({
      color: 0x854d0e,
      roughness: 0.34,
      metalness: 0.8,
    }),
    amberRwxMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.4,
      emissive: 0xd97706,
      emissiveIntensity: 0.78,
    }),
    crimsonThreatMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.26,
      metalness: 0.46,
      emissive: 0xbe123c,
      emissiveIntensity: 0.64,
    }),
    violetUvMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.22,
      metalness: 0.44,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.76,
    }),
    emeraldSafeMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.24,
      metalness: 0.56,
      emissive: 0x059669,
      emissiveIntensity: 0.62,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.64,
      thickness: 0.24,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.76,
      depthWrite: false,
    }),
    blueSafetyGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.12,
      metalness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.68,
      thickness: 0.28,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 0.84,
      emissive: 0x0369a1,
      emissiveIntensity: 0.28,
      depthWrite: false,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.5,
      metalness: 0.54,
    }),
    paperRibbonMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: paperTex,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    pipeCyanMat: new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      roughness: 0.32,
      metalness: 0.7,
    }),
    pipeCopperMat: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.3,
      metalness: 0.78,
    }),
  };
}

export function createContactShadow(
  radiusX: number,
  radiusZ: number,
  track: THREE.Texture[],
  opacity = 0.48
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    g.addColorStop(0, `rgba(2, 6, 23, ${opacity})`);
    g.addColorStop(0.65, `rgba(2, 6, 23, ${opacity * 0.44})`);
    g.addColorStop(1, 'rgba(2, 6, 23, 0)');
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
  mesh.position.y = 0.02;
  return mesh;
}

export function createWorkshopPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.8,
  height = 0.7
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090f1c';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 752, 176);
    ctx.fillStyle = accentHex;
    ctx.fillRect(22, 24, 12, 144);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 35px ui-monospace, monospace';
    ctx.fillText(title, 54, 82, 686);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px ui-monospace, monospace';
    ctx.fillText(subtitle, 54, 138, 686);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      roughness: 0.36,
      metalness: 0.14,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.16,
    })
  );
}

export function createTelemetryScreen(
  header: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 2.4,
  height = 1.4
): THREE.Group {
  const group = new THREE.Group();
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.16, height + 0.16, 0.14),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4,
      metalness: 0.68,
    })
  );
  group.add(bezel);

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#060c17';
    ctx.fillRect(0, 0, 512, 300);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 54);
    ctx.fillStyle = '#060c17';
    ctx.font = 'bold 23px ui-monospace, monospace';
    ctx.fillText(header, 18, 36, 476);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 292);

    ctx.font = 'bold 20px ui-monospace, monospace';
    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#fef08a' : '#e2e8f0';
      ctx.fillText(line, 20, 96 + idx * 46, 472);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      roughness: 0.24,
      metalness: 0.08,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.2,
    })
  );
  screen.position.z = 0.08;
  group.add(screen);
  return group;
}

export function buildWorkshopEnvironment(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[],
  width = 24.4,
  depth = 13.6,
  bannerTitle = 'WKS-FIN-09 · X-RAY INSPECTION & ZERO-FLOOR WORKSHOP',
  bannerSub = 'POWERSHELL.EXE (PID 5412) · AMSISCANBUFFER 0x7FF9C2142840',
  bannerAccent = '#06b6d4'
): THREE.Group {
  const env = new THREE.Group();
  const wallH = 9.4;
  const backZ = -depth / 2 + 0.2;

  // Grounded ESD cleanroom floor slab (extra wide so zero white corners ever appear)
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width + 4, 0.28, depth + 4),
    palette.labFloorMat
  );
  floor.position.set(0, -0.14, 1.0);
  floor.receiveShadow = true;
  env.add(floor);

  // Front safety lane hazard curb
  const curb = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.2, 0.04, 0.38),
    palette.hazardStripeMat
  );
  curb.position.set(0, 0.025, 3.65);
  env.add(curb);

  // Enclosed rear wall (tall enough to cover entire upper viewport)
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width + 2, wallH, 0.28),
    palette.labWallMat
  );
  backWall.position.set(0, wallH / 2, backZ);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Enclosed solid left & right return walls with inset glass observation windows
  for (const side of [-1, 1]) {
    const wallX = side * (width / 2 - 0.14);
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, wallH, depth + 4),
      palette.labWallMat
    );
    sideWall.position.set(wallX, wallH / 2, 1.0);
    env.add(sideWall);

    // Architectural glass observation bay trim along each side wall
    const windowFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 3.6, depth * 0.62),
      palette.gunmetalMat
    );
    windowFrame.position.set(wallX - side * 0.16, 3.85, -0.2);
    env.add(windowFrame);

    const glassPane = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 3.25, depth * 0.58),
      palette.frostedGlassMat
    );
    glassPane.position.set(wallX - side * 0.22, 3.85, -0.2);
    env.add(glassPane);
  }

  // Enclosed ceiling deck + dark steel I-beam trusses
  const ceiling = new THREE.Mesh(
    new THREE.BoxGeometry(width + 2, 0.24, depth + 4),
    palette.darkChassisMat
  );
  ceiling.position.set(0, wallH, 1.0);
  env.add(ceiling);

  // Structural rear pilasters (positioned outside center banner zone)
  for (const px of [-9.2, -5.8, 5.8, 9.2]) {
    if (Math.abs(px) > width / 2 - 0.5) continue;
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, wallH, 0.28),
      palette.gunmetalMat
    );
    pil.position.set(px, wallH / 2, backZ + 0.16);
    env.add(pil);
  }

  // Overhead horizontal utility pipes (compressed air + copper alarm bus)
  const pipeBlue = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, width - 0.8, 12),
    palette.pipeCyanMat
  );
  pipeBlue.rotation.z = Math.PI / 2;
  pipeBlue.position.set(0, 4.65, backZ + 0.34);
  env.add(pipeBlue);

  const pipeCopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, width - 0.8, 12),
    palette.pipeCopperMat
  );
  pipeCopper.rotation.z = Math.PI / 2;
  pipeCopper.position.set(0, 4.38, backZ + 0.34);
  env.add(pipeCopper);

  // Overhead steel gantry rail + 3 warm industrial pendant floodlights
  const overheadRail = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.8, 0.24, 0.34),
    palette.gunmetalMat
  );
  overheadRail.position.set(0, 6.75, backZ + 0.65);
  env.add(overheadRail);

  for (const lx of [-5.4, 0.75, 6.2]) {
    if (Math.abs(lx) > width / 2 - 1.4) continue;
    const lamp = new THREE.Group();
    lamp.position.set(lx, 6.55, backZ + 1.15);
    const hood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.58, 0.28, 16),
      palette.gunmetalMat
    );
    lamp.add(hood);
    const bulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.07, 14),
      palette.warmLampMat
    );
    bulb.position.y = -0.15;
    lamp.add(bulb);
    env.add(lamp);
  }

  // Main rear header banner shifted cleanly right of top-left HUD zone
  const plaqueFrame = new THREE.Mesh(
    new THREE.BoxGeometry(6.45, 1.04, 0.14),
    palette.gunmetalMat
  );
  plaqueFrame.position.set(1.65, 5.58, backZ + 0.34);
  env.add(plaqueFrame);

  const plaque = createWorkshopPlaque(
    bannerTitle,
    bannerSub,
    bannerAccent,
    track,
    6.25,
    0.88
  );
  plaque.position.set(1.65, 5.58, backZ + 0.43);
  env.add(plaque);

  return env;
}

export function buildBrassMasterWrench(palette: WorkshopPbrPalette): THREE.Group {
  const wrench = new THREE.Group();

  // Forged hex socket collar
  const socketOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.3, 6),
    palette.brassJumperMat
  );
  socketOuter.rotation.x = Math.PI / 2;
  wrench.add(socketOuter);

  const socketInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.32, 6),
    palette.darkChassisMat
  );
  socketInner.rotation.x = Math.PI / 2;
  wrench.add(socketInner);

  // Tapered shank & raised forged rib
  const shank = new THREE.Mesh(
    new THREE.BoxGeometry(1.44, 0.22, 0.15),
    palette.brassJumperMat
  );
  shank.position.set(0.78, 0, 0);
  wrench.add(shank);

  const rib = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.08, 0.19),
    palette.brassDarkMat
  );
  rib.position.set(0.76, 0, 0);
  wrench.add(rib);

  // Open C-jaw tail ring
  const tailRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.19, 0.065, 10, 18),
    palette.brassJumperMat
  );
  tailRing.position.set(1.56, 0, 0);
  wrench.add(tailRing);

  return wrench;
}

export function buildSixPinFuseBlock(
  palette: WorkshopPbrPalette,
  patched: boolean,
  track?: THREE.Texture[]
): {
  group: THREE.Group;
  fuses: THREE.Group[];
  jumper: THREE.Group;
} {
  const group = new THREE.Group();

  // Ceramic insulator socket bed with machined steel side rails
  const socketBed = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.36, 1.04),
    palette.darkChassisMat
  );
  group.add(socketBed);

  const trimRail = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.08, 1.1),
    palette.anodizedSteelMat
  );
  trimRail.position.y = -0.15;
  group.add(trimRail);

  // Silkscreen byte strip on front face of ceramic bed (4C 8B DC 49 89 5B)
  if (track) {
    const silkTex = createFuseBedSilkscreen(track);
    const silkStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(2.26, 0.28),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: silkTex,
        roughness: 0.32,
        metalness: 0.1,
        emissive: 0x0284c7,
        emissiveIntensity: 0.16,
      })
    );
    silkStrip.position.set(0, 0.0, 0.53);
    group.add(silkStrip);
  }

  const fuses: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const x = -0.875 + i * 0.35;
    // Brass contact socket collar
    const sock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.135, 0.09, 14),
      palette.brassDarkMat
    );
    sock.position.set(x, 0.2, 0);
    group.add(sock);

    // Composite cartridge fuse (copper bottom cap + glowing cyan filament tube + copper top cap)
    const fuse = new THREE.Group();
    fuse.position.set(x, 0.44, 0);

    const botCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 0.16, 14),
      palette.copperFuseMat
    );
    botCap.position.y = -0.18;
    fuse.add(botCap);

    const glassBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.34, 14),
      palette.cyanXrayMat
    );
    fuse.add(glassBody);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.16, 14),
      palette.copperFuseMat
    );
    topCap.position.y = 0.21;
    fuse.add(topCap);

    fuse.visible = !patched;
    fuses.push(fuse);
    group.add(fuse);
  }

  // Solid 6-pin brass U-shaped short-circuit jumper
  const jumper = new THREE.Group();
  const topBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.08, 0.28, 0.42),
    palette.brassJumperMat
  );
  topBar.position.y = 0.66;
  jumper.add(topBar);

  if (track) {
    const engraveTex = createBrassJumperEngraving(track);
    const engravePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(1.94, 0.24),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: engraveTex,
        roughness: 0.26,
        metalness: 0.2,
        emissive: 0xca8a04,
        emissiveIntensity: 0.22,
      })
    );
    engravePlate.position.set(0, 0.66, 0.22);
    jumper.add(engravePlate);
  }

  const handleGrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.13, 0.24),
    palette.crimsonThreatMat
  );
  handleGrip.position.y = 0.86;
  jumper.add(handleGrip);

  // 6 individual brass contact prongs underneath
  for (let i = 0; i < 6; i++) {
    const x = -0.875 + i * 0.35;
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.076, 0.4, 12),
      palette.brassJumperMat
    );
    pin.position.set(x, 0.36, 0);
    jumper.add(pin);
  }
  jumper.visible = patched;
  group.add(jumper);

  return { group, fuses, jumper };
}

export function buildElevatedWatchtower(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  sirenLampMat: THREE.MeshStandardMaterial;
  screenMat: THREE.MeshStandardMaterial;
  statusLampMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  // Twin bolted steel H-beam stanchions anchored to floor
  for (const sx of [-1.0, 1.0]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 3.35, 0.22),
      palette.gunmetalMat
    );
    post.position.set(sx, 1.675, 0);
    group.add(post);

    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.12, 0.46),
      palette.hazardStripeMat
    );
    foot.position.set(sx, 0.06, 0);
    group.add(foot);
  }

  // Diagonal X-brace
  const braceA = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.12, 0.12),
    palette.anodizedSteelMat
  );
  braceA.position.set(0, 1.7, 0);
  braceA.rotation.z = 0.45;
  group.add(braceA);

  const braceB = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.12, 0.12),
    palette.anodizedSteelMat
  );
  braceB.position.set(0, 1.7, 0);
  braceB.rotation.z = -0.45;
  group.add(braceB);

  // Elevated Watchtower Catwalk Deck + Safety Railing
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.28, 1.85),
    palette.gunmetalMat
  );
  deck.position.set(0, 3.38, 0);
  group.add(deck);

  // Armored corner mullions & panoramic tinted glass cabin
  for (const cx of [-1.2, 1.2]) {
    for (const cz of [-0.74, 0.74]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.38, 0.14),
        palette.anodizedSteelMat
      );
      col.position.set(cx, 4.18, cz);
      group.add(col);
    }
  }

  const glassWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.36, 1.22, 1.44),
    palette.blueSafetyGlassMat
  );
  glassWall.position.set(0, 4.15, 0);
  group.add(glassWall);

  // Interior Defender console & live monitor face
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.78,
    roughness: 0.24,
  });
  const consoleBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.66, 0.48),
    palette.darkChassisMat
  );
  consoleBox.position.set(0, 3.84, -0.16);
  group.add(consoleBox);

  const consoleFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 0.46),
    screenMat
  );
  consoleFace.position.set(0, 3.88, 0.1);
  group.add(consoleFace);

  // Armored overhang roof & rotating siren dome
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.22, 1.98),
    palette.gunmetalMat
  );
  roof.position.set(0, 4.92, 0);
  group.add(roof);

  const sirenLampMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xe11d48,
    emissiveIntensity: 0.2,
    roughness: 0.2,
  });
  const siren = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.29, 0.36, 16),
    sirenLampMat
  );
  siren.position.set(0, 5.2, 0);
  group.add(siren);

  const statusLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.8,
    roughness: 0.2,
  });
  const statusBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.13, 0.13),
    statusLampMat
  );
  statusBar.position.set(0, 3.46, 0.94);
  group.add(statusBar);

  const plaque = createWorkshopPlaque(
    'DEFENDER WATCHTOWER',
    'MPOAV.DLL · STATUS: ALL CLEAR',
    '#10b981',
    track,
    2.55,
    0.58
  );
  plaque.position.set(0, 3.04, 0.95);
  group.add(plaque);

  return { group, sirenLampMat, screenMat, statusLampMat };
}

export function buildPaperTapePrinter(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[]
): {
  group: THREE.Group;
  ribbon: THREE.Mesh;
  statusLedMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  // Floor pedestal cabinet
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(1.96, 1.18, 1.28),
    palette.gunmetalMat
  );
  stand.position.y = 0.59;
  group.add(stand);

  // Sloped teleprinter chassis
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.16, 0.94, 1.44),
    palette.anodizedSteelMat
  );
  body.position.y = 1.6;
  group.add(body);

  // Brass paper feed roller & side spool hubs
  const roller = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 1.72, 14),
    palette.brassJumperMat
  );
  roller.rotation.z = Math.PI / 2;
  roller.position.set(0, 2.12, 0.22);
  group.add(roller);

  for (const sx of [-0.94, 0.94]) {
    const spool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.1, 16),
      palette.brassDarkMat
    );
    spool.rotation.z = Math.PI / 2;
    spool.position.set(sx, 2.12, 0.22);
    group.add(spool);
  }

  // Paper ribbon rising cleanly out of printer slot
  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1.68, 0.03),
    palette.paperRibbonMat
  );
  ribbon.position.set(0, 2.6, 0.28);
  group.add(ribbon);

  const statusLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.78,
    roughness: 0.2,
  });
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.12, 0.08),
    statusLedMat
  );
  led.position.set(0.68, 1.9, 0.74);
  group.add(led);

  const frontPlaque = createWorkshopPlaque(
    'POWERSHELL EID 4104',
    'PRE-BYPASS PAPER TAPE',
    '#10b981',
    track,
    1.9,
    0.48
  );
  frontPlaque.position.set(0, 1.5, 0.75);
  group.add(frontPlaque);

  return { group, ribbon, statusLedMat };
}

export function buildPadlockedWarehouseDoorAndScale(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();

  // Heavy steel receiving doorway jambs & lintel
  const frameLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 3.25, 0.36),
    palette.gunmetalMat
  );
  frameLeft.position.set(-1.34, 1.625, -1.15);
  group.add(frameLeft);

  const frameRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 3.25, 0.36),
    palette.gunmetalMat
  );
  frameRight.position.set(1.34, 1.625, -1.15);
  group.add(frameRight);

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.34, 0.4),
    palette.hazardStripeMat
  );
  lintel.position.set(0, 3.3, -1.15);
  group.add(lintel);

  // Corrugated steel double doors (sealed shut)
  const doorSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.44, 3.08, 0.18),
    palette.anodizedSteelMat
  );
  doorSlab.position.set(0, 1.56, -1.18);
  group.add(doorSlab);

  const seam = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 3.08, 0.22),
    palette.darkChassisMat
  );
  seam.position.set(0, 1.56, -1.16);
  group.add(seam);

  // Steel security chain bar + Heavy brass padlock across doors
  const lockBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.13, 0.13),
    palette.brushedChromeMat
  );
  lockBar.position.set(0, 1.5, -1.03);
  group.add(lockBar);

  const padlockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.44, 0.18),
    palette.brassJumperMat
  );
  padlockBody.position.set(0, 1.32, -0.94);
  group.add(padlockBody);

  const padlockShackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.038, 10, 16, Math.PI),
    palette.brushedChromeMat
  );
  padlockShackle.position.set(0, 1.54, -0.94);
  group.add(padlockShackle);

  // Digital Floor Scale sitting flush on workshop floor
  const scaleBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.84, 0.16, 2.02),
    palette.gunmetalMat
  );
  scaleBase.position.set(0, 0.08, 0.32);
  group.add(scaleBase);

  const scaleDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.08, 1.78),
    palette.brushedChromeMat
  );
  scaleDeck.position.set(0, 0.19, 0.32);
  group.add(scaleDeck);

  // Grounded scale readout stanchion & clean front plaque
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.92, 10),
    palette.gunmetalMat
  );
  pole.position.set(0, 0.48, 1.34);
  group.add(pole);

  const readoutBezel = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 0.68, 0.1),
    palette.darkChassisMat
  );
  readoutBezel.position.set(0, 0.96, 1.34);
  readoutBezel.rotation.x = -0.2;
  group.add(readoutBezel);

  const readout = createWorkshopPlaque(
    'FLOOR SCALE: 0.00 KG',
    'NTFS UNTOUCHED · 0 SYSMON 11',
    '#10b981',
    track,
    2.46,
    0.58
  );
  readout.position.set(0, 0.97, 1.4);
  readout.rotation.x = -0.2;
  group.add(readout);

  return group;
}

export function buildPneumaticAirTube(palette: WorkshopPbrPalette): THREE.Group {
  const tube = new THREE.Group();

  const glassPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 2.6, 22, 1, true),
    palette.frostedGlassMat
  );
  glassPipe.position.y = 1.3;
  tube.add(glassPipe);

  // Bolted steel mounting collars & violet suction ring
  for (const ry of [0.08, 1.3, 2.52]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.075, 12, 26),
      palette.anodizedSteelMat
    );
    flange.rotation.x = Math.PI / 2;
    flange.position.y = ry;
    tube.add(flange);
  }
  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.048, 10, 26),
    palette.violetUvMat
  );
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = 0.26;
  tube.add(glowRing);

  return tube;
}

export function buildReflectiveHoverDrone(palette: WorkshopPbrPalette): {
  group: THREE.Group;
  parts: THREE.Group[];
  gearRing: THREE.Mesh;
} {
  const group = new THREE.Group();

  // Faceted titanium central core + crimson sensor band + glowing optic eye
  const coreBody = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 1),
    palette.darkChassisMat
  );
  group.add(coreBody);

  const coreBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.15, 18),
    palette.crimsonThreatMat
  );
  group.add(coreBand);

  const opticEye = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 16, 14),
    palette.crimsonThreatMat
  );
  opticEye.position.set(0, 0, 0.4);
  group.add(opticEye);

  // Spinning brass gyroscope stabilizer ring
  const gearRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.78, 0.07, 12, 28),
    palette.brassJumperMat
  );
  gearRing.rotation.x = Math.PI / 2;
  group.add(gearRing);

  // 4 modular thruster rotor arms that converge & snap onto core mid-air
  const parts: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const armGroup = new THREE.Group();

    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.09, 0.13),
      palette.anodizedSteelMat
    );
    strut.position.set(Math.cos(a) * 0.58, 0, Math.sin(a) * 0.58);
    strut.rotation.y = -a;
    armGroup.add(strut);

    const shroud = new THREE.Mesh(
      new THREE.TorusGeometry(0.25, 0.045, 10, 18),
      palette.violetUvMat
    );
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(Math.cos(a) * 0.98, 0.04, Math.sin(a) * 0.98);
    armGroup.add(shroud);

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.18, 12),
      palette.brassJumperMat
    );
    hub.position.set(Math.cos(a) * 0.98, 0.04, Math.sin(a) * 0.98);
    armGroup.add(hub);

    parts.push(armGroup);
    group.add(armGroup);
  }

  return { group, parts, gearRing };
}

export function buildCovertTechnician(palette: WorkshopPbrPalette): THREE.Group {
  const tech = new THREE.Group();

  // Grounded industrial boots & articulated legs
  for (const lx of [-0.17, 0.17]) {
    const boot = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.12, 0.28),
      palette.darkChassisMat
    );
    boot.position.set(lx, 0.06, 0.04);
    tech.add(boot);

    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.11, 0.78, 12),
      palette.gunmetalMat
    );
    leg.position.set(lx, 0.48, 0);
    tech.add(leg);
  }

  // Cleanroom tactical jacket torso + shoulder pads
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.8, 0.34),
    palette.anodizedSteelMat
  );
  torso.position.set(0, 1.28, 0);
  tech.add(torso);

  const chestPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.42, 0.37),
    palette.darkChassisMat
  );
  chestPlate.position.set(0, 1.38, 0);
  tech.add(chestPlate);

  // Amber tool belt + brass master buckle
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.12, 0.38),
    palette.amberRwxMat
  );
  belt.position.set(0, 0.94, 0);
  tech.add(belt);

  const buckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.13, 0.4),
    palette.brassJumperMat
  );
  buckle.position.set(0, 0.94, 0);
  tech.add(buckle);

  // Collared neck + safety helmet + glowing cyan optical visor
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.14, 12),
    palette.darkChassisMat
  );
  neck.position.set(0, 1.72, 0);
  tech.add(neck);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    palette.brushedChromeMat
  );
  head.position.set(0, 1.92, 0);
  tech.add(head);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.12, 0.14),
    palette.cyanXrayMat
  );
  visor.position.set(0, 1.93, 0.16);
  tech.add(visor);

  // Articulated shoulders & reaching arms
  for (const ax of [-0.38, 0.38]) {
    const shoulder = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      palette.gunmetalMat
    );
    shoulder.position.set(ax, 1.56, 0);
    tech.add(shoulder);

    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.62, 10),
      palette.gunmetalMat
    );
    arm.position.set(ax, 1.28, 0.12);
    arm.rotation.x = -0.45;
    tech.add(arm);

    const glove = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 10, 10),
      palette.amberRwxMat
    );
    glove.position.set(ax, 1.04, 0.28);
    tech.add(glove);
  }

  return tech;
}

export function disposeStepScene(
  root: THREE.Group,
  textures: THREE.Texture[]
): void {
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
