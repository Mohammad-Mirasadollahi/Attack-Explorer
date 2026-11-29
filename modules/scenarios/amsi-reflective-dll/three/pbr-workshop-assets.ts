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
    ctx.fillStyle = '#d8e1ec';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#cfd9e6' : '#e0e7f1';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        ctx.fillStyle = 'rgba(51, 65, 85, 0.05)';
        ctx.fillRect(x + 12, y + 14, 16, 8);
        ctx.fillRect(x + 34, y + 36, 14, 10);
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
    ctx.fillStyle = 'rgba(30, 41, 59, 0.22)';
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
  map.repeat.set(6, 4);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#cfcfcf';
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
  bumpMap.repeat.set(6, 4);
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
    ctx.fillStyle = '#dde5ef';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 85) {
      ctx.fillStyle = y % 170 === 0 ? '#d5dfe9' : '#e3eaf3';
      ctx.fillRect(0, y, 512, 83);
      ctx.fillStyle = 'rgba(51, 65, 85, 0.2)';
      ctx.fillRect(0, y + 83, 512, 2);
    }
    // Precision cleanroom safety wainscot stripe
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 398, 512, 10);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 412, 512, 4);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 1);
  map.anisotropy = 4;
  track.push(map);

  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#d4d4d4';
    bctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#686868';
    for (let y = 0; y < 256; y += 42) {
      bctx.fillRect(0, y + 40, 256, 2);
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1);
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
    for (let i = 0; i < 160; i++) {
      ctx.globalAlpha = 0.08 + (i % 4) * 0.025;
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
  tex.repeat.set(5, 1);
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
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#334155';
    for (let x = 0; x < 256; x += 24) {
      ctx.fillRect(x, 6, 8, 116);
    }
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, 256, 5);
    ctx.fillRect(0, 123, 256, 5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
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
    ctx.fillStyle = '#94a3b8';
    for (let y = 16; y < 512; y += 26) {
      ctx.beginPath();
      ctx.arc(16, y, 5, 0, Math.PI * 2);
      ctx.arc(240, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 18px ui-monospace, monospace';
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
      ctx.fillText(ln, 32, 36 + idx * 34, 192);
    });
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
      bumpScale: 0.016,
      roughness: 0.44,
      metalness: 0.08,
    }),
    labWallMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wallMaps.map,
      bumpMap: wallMaps.bumpMap,
      bumpScale: 0.012,
      roughness: 0.56,
      metalness: 0.06,
    }),
    anodizedSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.36,
      metalness: 0.72,
    }),
    brushedChromeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: chromeTex,
      roughness: 0.22,
      metalness: 0.84,
    }),
    gunmetalMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gunmetalTex,
      roughness: 0.46,
      metalness: 0.65,
    }),
    hazardStripeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: hazardTex,
      roughness: 0.52,
      metalness: 0.14,
    }),
    conveyorBeltMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: beltTex,
      roughness: 0.76,
      metalness: 0.12,
    }),
    cyanXrayMat: new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.2,
      metalness: 0.34,
      emissive: 0x0891b2,
      emissiveIntensity: 0.72,
    }),
    copperFuseMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: copperTex,
      roughness: 0.26,
      metalness: 0.84,
      emissive: 0xc2410c,
      emissiveIntensity: 0.34,
    }),
    brassJumperMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x92400e,
      emissiveIntensity: 0.28,
    }),
    brassDarkMat: new THREE.MeshStandardMaterial({
      color: 0x854d0e,
      roughness: 0.36,
      metalness: 0.78,
    }),
    amberRwxMat: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.24,
      metalness: 0.4,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
    }),
    crimsonThreatMat: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.28,
      metalness: 0.46,
      emissive: 0xbe123c,
      emissiveIntensity: 0.56,
    }),
    violetUvMat: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.22,
      metalness: 0.44,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.7,
    }),
    emeraldSafeMat: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.24,
      metalness: 0.56,
      emissive: 0x059669,
      emissiveIntensity: 0.54,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.14,
      metalness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.62,
      thickness: 0.24,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 0.78,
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
      emissiveIntensity: 0.24,
      depthWrite: false,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.52,
      metalness: 0.52,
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
      roughness: 0.34,
      metalness: 0.68,
    }),
    pipeCopperMat: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.32,
      metalness: 0.76,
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
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 752, 176);
    ctx.fillStyle = accentHex;
    ctx.fillRect(22, 24, 12, 144);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 36px ui-monospace, monospace';
    ctx.fillText(title, 54, 82, 686);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 25px ui-monospace, monospace';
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
      roughness: 0.38,
      metalness: 0.14,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.14,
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
    new THREE.BoxGeometry(width + 0.14, height + 0.14, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.42,
      metalness: 0.62,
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
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(header, 18, 36, 476);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 292);

    ctx.font = 'bold 21px ui-monospace, monospace';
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
      roughness: 0.25,
      metalness: 0.08,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.18,
    })
  );
  screen.position.z = 0.07;
  group.add(screen);
  return group;
}

export function buildWorkshopEnvironment(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  bannerTitle = 'WKS-FIN-09 · X-RAY INSPECTION & ZERO-FLOOR WORKSHOP',
  bannerSub = 'POWERSHELL.EXE (PID 5412) · AMSISCANBUFFER 0x7FF9C2142840'
): THREE.Group {
  const env = new THREE.Group();
  const backZ = -depth / 2 + 0.14;

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.24, depth),
    palette.labFloorMat
  );
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  env.add(floor);

  // Front safety curb
  const curb = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, 0.04, 0.36),
    palette.hazardStripeMat
  );
  curb.position.set(0, 0.025, depth / 2 - 0.55);
  env.add(curb);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.4, 0.26),
    palette.labWallMat
  );
  backWall.position.set(0, 3.2, backZ);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Recessed outer pilasters only — keeps center header 100% unobstructed
  const pilasterXs = [-7.8, -4.7, 4.7, 7.8].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 6.4, 0.22),
      palette.gunmetalMat
    );
    pil.position.set(px, 3.2, backZ + 0.12);
    env.add(pil);
  }

  // Side glass-walled workshop partition panels (subtle framing)
  for (const side of [-1, 1]) {
    const frameX = side * (width / 2 - 0.16);
    const glassPane = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 4.2, depth * 0.68),
      palette.frostedGlassMat
    );
    glassPane.position.set(frameX, 2.4, -depth * 0.12);
    env.add(glassPane);

    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 4.4, 0.18),
      palette.gunmetalMat
    );
    mullion.position.set(frameX, 2.4, depth * 0.22);
    env.add(mullion);
  }

  // Overhead horizontal utility pipes
  const pipeBlue = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, width - 1.0, 12),
    palette.pipeCyanMat
  );
  pipeBlue.rotation.z = Math.PI / 2;
  pipeBlue.position.set(0, 4.35, backZ + 0.28);
  env.add(pipeBlue);

  const pipeCopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, width - 1.0, 12),
    palette.pipeCopperMat
  );
  pipeCopper.rotation.z = Math.PI / 2;
  pipeCopper.position.set(0, 4.1, backZ + 0.28);
  env.add(pipeCopper);

  // Roof steel gantry rail + 3 industrial pendant lamps
  const overheadRail = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, 0.22, 0.32),
    palette.gunmetalMat
  );
  overheadRail.position.set(0, 6.08, backZ + 0.55);
  env.add(overheadRail);

  for (const lx of [-4.4, 0, 4.4]) {
    if (Math.abs(lx) > width / 2 - 1.2) continue;
    const lamp = new THREE.Group();
    lamp.position.set(lx, 5.9, backZ + 1.05);
    const hood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.56, 0.26, 16),
      palette.gunmetalMat
    );
    lamp.add(hood);
    const bulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.06, 14),
      palette.warmLampMat
    );
    bulb.position.y = -0.14;
    lamp.add(bulb);
    env.add(lamp);
  }

  // Main header plaque mounted forward of back wall & pilasters
  const plaque = createWorkshopPlaque(
    bannerTitle,
    bannerSub,
    '#06b6d4',
    track,
    5.6,
    0.78
  );
  plaque.position.set(0, 5.32, backZ + 0.42);
  env.add(plaque);

  return env;
}

export function buildBrassMasterWrench(palette: WorkshopPbrPalette): THREE.Group {
  const wrench = new THREE.Group();

  // Forged hex socket collar
  const socketOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.28, 6),
    palette.brassJumperMat
  );
  socketOuter.rotation.x = Math.PI / 2;
  wrench.add(socketOuter);

  const socketInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.3, 6),
    palette.darkChassisMat
  );
  socketInner.rotation.x = Math.PI / 2;
  wrench.add(socketInner);

  // Tapered shank & raised rib
  const shank = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.2, 0.14),
    palette.brassJumperMat
  );
  shank.position.set(0.76, 0, 0);
  wrench.add(shank);

  const rib = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.08, 0.18),
    palette.brassDarkMat
  );
  rib.position.set(0.74, 0, 0);
  wrench.add(rib);

  // Open C-jaw tail
  const tailRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.06, 10, 18),
    palette.brassJumperMat
  );
  tailRing.position.set(1.52, 0, 0);
  wrench.add(tailRing);

  return wrench;
}

export function buildSixPinFuseBlock(
  palette: WorkshopPbrPalette,
  patched: boolean
): {
  group: THREE.Group;
  fuses: THREE.Group[];
  jumper: THREE.Group;
} {
  const group = new THREE.Group();

  // Ceramic insulator socket bed with side rails
  const socketBed = new THREE.Mesh(
    new THREE.BoxGeometry(2.34, 0.34, 0.98),
    palette.darkChassisMat
  );
  group.add(socketBed);

  const trimRail = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.08, 1.04),
    palette.anodizedSteelMat
  );
  trimRail.position.y = -0.14;
  group.add(trimRail);

  const fuses: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const x = -0.85 + i * 0.34;
    // Brass socket ring
    const sock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.08, 14),
      palette.brassDarkMat
    );
    sock.position.set(x, 0.19, 0);
    group.add(sock);

    // Composite cartridge fuse (copper bottom cap + glass barrel + copper top cap)
    const fuse = new THREE.Group();
    fuse.position.set(x, 0.42, 0);

    const botCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.16, 14),
      palette.copperFuseMat
    );
    botCap.position.y = -0.18;
    fuse.add(botCap);

    const glassBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.32, 14),
      palette.cyanXrayMat
    );
    fuse.add(glassBody);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 0.16, 14),
      palette.copperFuseMat
    );
    topCap.position.y = 0.2;
    fuse.add(topCap);

    fuse.visible = !patched;
    fuses.push(fuse);
    group.add(fuse);
  }

  // Solid 6-pin brass U-shaped short-circuit jumper
  const jumper = new THREE.Group();
  const topBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.96, 0.22, 0.36),
    palette.brassJumperMat
  );
  topBar.position.y = 0.62;
  jumper.add(topBar);

  const handleGrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.12, 0.22),
    palette.crimsonThreatMat
  );
  handleGrip.position.y = 0.78;
  jumper.add(handleGrip);

  // 6 individual brass contact pins underneath
  for (let i = 0; i < 6; i++) {
    const x = -0.85 + i * 0.34;
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.075, 0.38, 12),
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

  // Twin steel stanchions anchored to workshop floor
  for (const sx of [-0.95, 0.95]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 3.3, 0.2),
      palette.gunmetalMat
    );
    post.position.set(sx, 1.65, 0);
    group.add(post);

    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.12, 0.42),
      palette.hazardStripeMat
    );
    foot.position.set(sx, 0.06, 0);
    group.add(foot);
  }

  // Cross brace
  const brace = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.14, 0.14),
    palette.anodizedSteelMat
  );
  brace.position.set(0, 2.2, 0);
  group.add(brace);

  // Elevated Watchtower Cabin Deck
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.26, 1.7),
    palette.gunmetalMat
  );
  deck.position.set(0, 3.35, 0);
  group.add(deck);

  // Armored corner posts & panoramic glass booth
  for (const cx of [-1.15, 1.15]) {
    for (const cz of [-0.7, 0.7]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.35, 0.14),
        palette.anodizedSteelMat
      );
      col.position.set(cx, 4.12, cz);
      group.add(col);
    }
  }

  const glassWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 1.2, 1.36),
    palette.blueSafetyGlassMat
  );
  glassWall.position.set(0, 4.1, 0);
  group.add(glassWall);

  // Interior console screen
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.7,
    roughness: 0.25,
  });
  const consoleBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.65, 0.45),
    palette.darkChassisMat
  );
  consoleBox.position.set(0, 3.8, -0.15);
  group.add(consoleBox);

  const consoleFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 0.44),
    screenMat
  );
  consoleFace.position.set(0, 3.84, 0.1);
  group.add(consoleFace);

  // Roof & rotating siren dome
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.2, 1.85),
    palette.gunmetalMat
  );
  roof.position.set(0, 4.86, 0);
  group.add(roof);

  const sirenLampMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xe11d48,
    emissiveIntensity: 0.2,
    roughness: 0.2,
  });
  const siren = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.34, 16),
    sirenLampMat
  );
  siren.position.set(0, 5.12, 0);
  group.add(siren);

  const statusLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });
  const statusBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.12, 0.12),
    statusLampMat
  );
  statusBar.position.set(0, 3.42, 0.88);
  group.add(statusBar);

  const plaque = createWorkshopPlaque(
    'DEFENDER WATCHTOWER',
    'MPOAV.DLL · STATUS: ALL CLEAR',
    '#10b981',
    track,
    2.45,
    0.54
  );
  plaque.position.set(0, 3.04, 0.88);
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

  // Floor pedestal stand
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.15, 1.25),
    palette.gunmetalMat
  );
  stand.position.y = 0.575;
  group.add(stand);

  // Sloped teleprinter housing
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.92, 1.42),
    palette.anodizedSteelMat
  );
  body.position.y = 1.56;
  group.add(body);

  // Brass paper feed roller
  const roller = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 1.65, 14),
    palette.brassJumperMat
  );
  roller.rotation.z = Math.PI / 2;
  roller.position.set(0, 2.08, 0.22);
  group.add(roller);

  // Paper ribbon rising cleanly out of printer slot
  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(1.26, 1.65, 0.03),
    palette.paperRibbonMat
  );
  ribbon.position.set(0, 2.55, 0.28);
  group.add(ribbon);

  const statusLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.12, 0.08),
    statusLedMat
  );
  led.position.set(0.68, 1.85, 0.73);
  group.add(led);

  const frontPlaque = createWorkshopPlaque(
    'POWERSHELL EID 4104',
    'PRE-BYPASS PAPER TAPE',
    '#10b981',
    track,
    1.85,
    0.46
  );
  frontPlaque.position.set(0, 1.48, 0.74);
  group.add(frontPlaque);

  return { group, ribbon, statusLedMat };
}

export function buildPadlockedWarehouseDoorAndScale(
  palette: WorkshopPbrPalette,
  track: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();

  // Heavy steel receiving doorway frame against back wall
  const frameLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 3.2, 0.34),
    palette.gunmetalMat
  );
  frameLeft.position.set(-1.32, 1.6, -1.15);
  group.add(frameLeft);

  const frameRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 3.2, 0.34),
    palette.gunmetalMat
  );
  frameRight.position.set(1.32, 1.6, -1.15);
  group.add(frameRight);

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.32, 0.38),
    palette.hazardStripeMat
  );
  lintel.position.set(0, 3.26, -1.15);
  group.add(lintel);

  // Corrugated steel double doors (sealed shut)
  const doorSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 3.05, 0.18),
    palette.anodizedSteelMat
  );
  doorSlab.position.set(0, 1.54, -1.18);
  group.add(doorSlab);

  const seam = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 3.05, 0.22),
    palette.darkChassisMat
  );
  seam.position.set(0, 1.54, -1.16);
  group.add(seam);

  // Heavy brass padlock & steel chain bar across doors
  const lockBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.12, 0.12),
    palette.brushedChromeMat
  );
  lockBar.position.set(0, 1.48, -1.04);
  group.add(lockBar);

  const padlockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.42, 0.16),
    palette.brassJumperMat
  );
  padlockBody.position.set(0, 1.32, -0.96);
  group.add(padlockBody);

  const padlockShackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.035, 10, 16, Math.PI),
    palette.brushedChromeMat
  );
  padlockShackle.position.set(0, 1.52, -0.96);
  group.add(padlockShackle);

  // Digital Floor Scale sitting flush on workshop floor
  const scaleBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.16, 2.0),
    palette.gunmetalMat
  );
  scaleBase.position.set(0, 0.08, 0.35);
  group.add(scaleBase);

  const scaleDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.56, 0.08, 1.76),
    palette.brushedChromeMat
  );
  scaleDeck.position.set(0, 0.19, 0.35);
  group.add(scaleDeck);

  // Digital readout pedestal for 0.00 KG
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 1.15, 10),
    palette.gunmetalMat
  );
  pole.position.set(-1.35, 0.65, 1.05);
  group.add(pole);

  const readout = createWorkshopPlaque(
    'FLOOR SCALE: 0.00 KG',
    'NTFS UNTOUCHED · 0 SYSMON 11',
    '#10b981',
    track,
    2.45,
    0.58
  );
  readout.position.set(0, 1.18, 1.35);
  readout.rotation.x = -0.22;
  group.add(readout);

  return group;
}

export function buildPneumaticAirTube(palette: WorkshopPbrPalette): THREE.Group {
  const tube = new THREE.Group();

  const glassPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 2.5, 22, 1, true),
    palette.frostedGlassMat
  );
  glassPipe.position.y = 1.25;
  tube.add(glassPipe);

  // Steel mounting collars & violet pneumatic rings
  for (const ry of [0.06, 1.25, 2.42]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(0.5, 0.07, 12, 26),
      palette.anodizedSteelMat
    );
    flange.rotation.x = Math.PI / 2;
    flange.position.y = ry;
    tube.add(flange);
  }
  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.045, 10, 26),
    palette.violetUvMat
  );
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = 0.24;
  tube.add(glowRing);

  return tube;
}

export function buildReflectiveHoverDrone(palette: WorkshopPbrPalette): {
  group: THREE.Group;
  parts: THREE.Group[];
  gearRing: THREE.Mesh;
} {
  const group = new THREE.Group();

  // Faceted central chassis core + glowing reconnaissance lens
  const coreBody = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.44, 1),
    palette.darkChassisMat
  );
  group.add(coreBody);

  const coreBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 0.14, 18),
    palette.crimsonThreatMat
  );
  group.add(coreBand);

  const opticEye = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 14),
    palette.crimsonThreatMat
  );
  opticEye.position.set(0, 0, 0.38);
  group.add(opticEye);

  // Spinning brass clockwork gear stabilizer ring
  const gearRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.065, 12, 28),
    palette.brassJumperMat
  );
  gearRing.rotation.x = Math.PI / 2;
  group.add(gearRing);

  // 4 modular thruster rotor arms that converge & snap onto core during assembly
  const parts: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const armGroup = new THREE.Group();

    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.08, 0.12),
      palette.anodizedSteelMat
    );
    strut.position.set(Math.cos(a) * 0.56, 0, Math.sin(a) * 0.56);
    strut.rotation.y = -a;
    armGroup.add(strut);

    const shroud = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.04, 10, 18),
      palette.violetUvMat
    );
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(Math.cos(a) * 0.96, 0.04, Math.sin(a) * 0.96);
    armGroup.add(shroud);

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.16, 12),
      palette.brassJumperMat
    );
    hub.position.set(Math.cos(a) * 0.96, 0.04, Math.sin(a) * 0.96);
    armGroup.add(hub);

    parts.push(armGroup);
    group.add(armGroup);
  }

  return { group, parts, gearRing };
}

export function buildCovertTechnician(palette: WorkshopPbrPalette): THREE.Group {
  const tech = new THREE.Group();

  // Grounded boots & legs
  for (const lx of [-0.16, 0.16]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.11, 0.85, 12),
      palette.darkChassisMat
    );
    leg.position.set(lx, 0.425, 0);
    tech.add(leg);
  }

  // Workshop lab coat / torso
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.78, 0.32),
    palette.gunmetalMat
  );
  torso.position.set(0, 1.24, 0);
  tech.add(torso);

  // Amber tool belt
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.11, 0.36),
    palette.amberRwxMat
  );
  belt.position.set(0, 0.92, 0);
  tech.add(belt);

  // Head & protective visor
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 14, 14),
    palette.anodizedSteelMat
  );
  head.position.set(0, 1.84, 0);
  tech.add(head);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.11, 0.12),
    palette.cyanXrayMat
  );
  visor.position.set(0, 1.85, 0.16);
  tech.add(visor);

  // Arms
  for (const ax of [-0.36, 0.36]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.65, 10),
      palette.gunmetalMat
    );
    arm.position.set(ax, 1.22, 0.08);
    arm.rotation.x = -0.35;
    tech.add(arm);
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
