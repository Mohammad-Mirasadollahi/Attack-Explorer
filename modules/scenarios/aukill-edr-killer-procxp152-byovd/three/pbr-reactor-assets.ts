import * as THREE from 'three';

export interface ReactorPbrPalette {
  concreteFloorMat: THREE.MeshStandardMaterial;
  turbineWallMat: THREE.MeshStandardMaterial;
  darkConcreteMat: THREE.MeshStandardMaterial;
  gunmetalMat: THREE.MeshStandardMaterial;
  brushedSteelMat: THREE.MeshStandardMaterial;
  hazardStripeMat: THREE.MeshStandardMaterial;
  brassWrenchMat: THREE.MeshStandardMaterial;
  brassDarkMat: THREE.MeshStandardMaterial;
  crestMedallionMat: THREE.MeshStandardMaterial;
  sapphireBeaconMat: THREE.MeshStandardMaterial;
  sapphireGlassMat: THREE.MeshPhysicalMaterial;
  darkBeaconMat: THREE.MeshStandardMaterial;
  crimsonSurgeMat: THREE.MeshStandardMaterial;
  emeraldShutterMat: THREE.MeshStandardMaterial;
  emeraldLaserMat: THREE.MeshBasicMaterial;
  skyLaserMat: THREE.MeshBasicMaterial;
  amberIndicatorMat: THREE.MeshStandardMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  steelConsoleMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  darkChassisMat: THREE.MeshStandardMaterial;
  pipeBlueMat: THREE.MeshStandardMaterial;
  pipeCopperMat: THREE.MeshStandardMaterial;
}

function createReactorFloorMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c5d0de';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const alt = ((x + y) / 64) % 2 === 0;
        ctx.fillStyle = alt ? '#bcc7d6' : '#ccd6e3';
        ctx.fillRect(x + 2, y + 2, 60, 60);
        // Subtle concrete speckle grain
        ctx.fillStyle = 'rgba(51, 65, 85, 0.05)';
        ctx.fillRect(x + 10, y + 14, 18, 8);
        ctx.fillRect(x + 34, y + 38, 16, 10);
      }
    }
    // Expansion joints & bolt studs
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.32)';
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
    ctx.fillStyle = 'rgba(30, 41, 59, 0.25)';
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
    bctx.strokeStyle = '#525252';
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

function createTurbineWallMaps(track: THREE.Texture[]): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d3dce7';
    ctx.fillRect(0, 0, 512, 512);
    // Horizontal precast industrial wall panels
    for (let y = 0; y < 512; y += 85) {
      ctx.fillStyle = y % 170 === 0 ? '#cad4e1' : '#dce4ee';
      ctx.fillRect(0, y + 3, 512, 80);
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    // Lower darker industrial safety dado stripe
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 390, 512, 122);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 384, 512, 8);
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
    bctx.fillStyle = '#d0d0d0';
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = '#606060';
    bctx.lineWidth = 3;
    for (let y = 0; y < 256; y += 42) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
    }
  }
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1);
  track.push(bumpMap);
  return { map, bumpMap };
}

function createHazardStripeTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#0f172a';
    for (let x = -64; x < 320; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 64);
      ctx.lineTo(x + 22, 64);
      ctx.lineTo(x + 54, 0);
      ctx.lineTo(x + 32, 0);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createBrushedAlloy(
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
      ctx.globalAlpha = 0.08 + (i % 5) * 0.025;
      const y = (i * 17) % 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + ((i % 3) - 1) * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 248, 248);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createEmeraldArmorTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#059669';
    ctx.fillRect(0, 0, 512, 512);
    // Reinforced horizontal armored blast ribs
    for (let y = 0; y < 512; y += 64) {
      ctx.fillStyle = '#047857';
      ctx.fillRect(0, y, 512, 16);
      ctx.fillStyle = '#34d399';
      ctx.fillRect(0, y + 16, 512, 4);
    }
    // Diagonal recall lock stripes top & bottom
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(0, 210, 512, 92);
    ctx.strokeStyle = '#a7f3d0';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 218, 476, 76);
    ctx.fillStyle = '#ecfdf5';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('HVCI RECALL SHUTTER', 256, 256);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('DRIVERSIPOLICY.P7B · 0xC0000428', 256, 284);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

function createFactoryCrestTexture(track: THREE.Texture[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 0, 256, 256);
    ctx.beginPath();
    ctx.arc(128, 128, 112, 0, Math.PI * 2);
    ctx.fillStyle = '#fef3c7';
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#92400e';
    ctx.stroke();

    // 4-pane authentic factory crest mark
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(72, 62, 50, 44);
    ctx.fillStyle = '#059669';
    ctx.fillRect(134, 62, 50, 44);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(72, 114, 50, 44);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(134, 114, 50, 44);

    ctx.fillStyle = '#451a03';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('v16.32', 128, 198);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  track.push(tex);
  return tex;
}

export function createReactorPbrPalette(
  track: THREE.Texture[],
  isSoftwareGl = false
): ReactorPbrPalette {
  const floorMaps = createReactorFloorMaps(track);
  const wallMaps = createTurbineWallMaps(track);
  const hazardTex = createHazardStripeTexture(track);
  const gunmetalTex = createBrushedAlloy('#334155', '#94a3b8', track);
  const steelTex = createBrushedAlloy('#64748b', '#e2e8f0', track);
  const brassTex = createBrushedAlloy('#d97706', '#fef08a', track);
  const emeraldTex = createEmeraldArmorTexture(track);
  const crestTex = createFactoryCrestTexture(track);

  return {
    concreteFloorMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorMaps.map,
      bumpMap: floorMaps.bumpMap,
      bumpScale: 0.018,
      roughness: 0.62,
      metalness: 0.08,
    }),
    turbineWallMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wallMaps.map,
      bumpMap: wallMaps.bumpMap,
      bumpScale: 0.014,
      roughness: 0.66,
      metalness: 0.06,
    }),
    darkConcreteMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.78,
      metalness: 0.14,
    }),
    gunmetalMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gunmetalTex,
      roughness: 0.38,
      metalness: 0.8,
    }),
    brushedSteelMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: steelTex,
      roughness: 0.28,
      metalness: 0.86,
    }),
    hazardStripeMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: hazardTex,
      roughness: 0.52,
      metalness: 0.18,
    }),
    brassWrenchMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brassTex,
      roughness: 0.22,
      metalness: 0.9,
      emissive: 0x92400e,
      emissiveIntensity: 0.22,
    }),
    brassDarkMat: new THREE.MeshStandardMaterial({
      color: 0x92400e,
      roughness: 0.34,
      metalness: 0.84,
    }),
    crestMedallionMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: crestTex,
      roughness: 0.24,
      metalness: 0.55,
      emissive: 0x78350f,
      emissiveIntensity: 0.18,
    }),
    sapphireBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.18,
      metalness: 0.32,
      emissive: 0x0284c7,
      emissiveIntensity: 0.85,
    }),
    sapphireGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.14,
      metalness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.52,
      thickness: 0.35,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.84,
      emissive: 0x0369a1,
      emissiveIntensity: 0.42,
      depthWrite: false,
    }),
    darkBeaconMat: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.35,
    }),
    crimsonSurgeMat: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      roughness: 0.26,
      metalness: 0.44,
      emissive: 0xe11d48,
      emissiveIntensity: 0.65,
    }),
    emeraldShutterMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: emeraldTex,
      roughness: 0.32,
      metalness: 0.58,
      emissive: 0x059669,
      emissiveIntensity: 0.42,
    }),
    emeraldLaserMat: new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    skyLaserMat: new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    amberIndicatorMat: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.22,
      metalness: 0.38,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
    }),
    warmLampMat: new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      roughness: 0.2,
      metalness: 0.05,
      emissive: 0xfde68a,
      emissiveIntensity: 1.0,
    }),
    steelConsoleMat: new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.42,
      metalness: 0.74,
    }),
    frostedGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.72,
      thickness: 0.28,
      transparent: true,
      opacity: isSoftwareGl ? 0.22 : 0.84,
      depthWrite: false,
    }),
    darkChassisMat: new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.48,
      metalness: 0.6,
    }),
    pipeBlueMat: new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.34,
      metalness: 0.68,
    }),
    pipeCopperMat: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.3,
      metalness: 0.82,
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
  mesh.position.y = 0.022;
  return mesh;
}

export function createReactorPlaque(
  title: string,
  subtitle: string,
  accentHex: string,
  track: THREE.Texture[],
  width = 2.6,
  height = 0.66
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 168;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090f1d';
    ctx.fillRect(0, 0, 640, 168);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 624, 152);
    ctx.fillStyle = accentHex;
    ctx.fillRect(22, 22, 10, 124);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 33px ui-monospace, monospace';
    ctx.fillText(title, 48, 72, 560);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 23px ui-monospace, monospace';
    ctx.fillText(subtitle, 48, 124, 560);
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
      emissiveIntensity: 0.14,
    })
  );
}

export function createMonitorDisplay(
  header: string,
  lines: string[],
  accentHex: string,
  track: THREE.Texture[],
  width = 1.5,
  height = 0.95
): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 52);
    ctx.fillStyle = '#090f1d';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(header, 18, 35, 476);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 504, 312);

    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#fef08a' : '#e2e8f0';
      ctx.font = idx === 0 ? 'bold 24px ui-monospace, monospace' : '600 22px ui-monospace, monospace';
      ctx.fillText(line, 20, 102 + idx * 52, 472);
    });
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
      roughness: 0.25,
      metalness: 0.1,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.18,
    })
  );
}

export function buildReactorEnvironment(
  palette: ReactorPbrPalette,
  track: THREE.Texture[],
  width = 18,
  depth = 11.5,
  bannerTitle = 'SRV-APP-09 · POWER-PLANT CONTROL HALL & RING 0 REACTOR PIT',
  bannerSub = 'PROCEXP152.SYS · IOCTL 0x8335003C / 0x83350004 · HVCI RECALL SHUTTER'
): THREE.Group {
  const env = new THREE.Group();
  const backZ = -depth / 2 + 0.14;

  // Main reinforced concrete turbine floor
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.26, depth),
    palette.concreteFloorMat
  );
  floor.position.y = -0.13;
  floor.receiveShadow = true;
  env.add(floor);

  // Recessed floor cable channel running across the hall
  const cableTrench = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.6, 0.04, 0.56),
    palette.darkChassisMat
  );
  cableTrench.position.set(0, 0.02, 1.85);
  env.add(cableTrench);

  // Yellow/black industrial safety walkway stripe
  const hazardBand = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.6, 0.03, 0.36),
    palette.hazardStripeMat
  );
  hazardBand.position.set(0, 0.025, 2.5);
  env.add(hazardBand);

  // Back precast concrete turbine hall wall
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 6.4, 0.28),
    palette.turbineWallMat
  );
  backWall.position.set(0, 3.2, backZ);
  backWall.receiveShadow = true;
  env.add(backWall);

  // Lower heavy steel bumper wainscot along the back wall
  const bumperRail = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, 0.16, 0.22),
    palette.gunmetalMat
  );
  bumperRail.position.set(0, 1.38, backZ + 0.18);
  env.add(bumperRail);

  // Horizontal high-pressure coolant & power conduit pipes across back wall
  const pipeBlue = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, width - 0.8, 14),
    palette.pipeBlueMat
  );
  pipeBlue.rotation.z = Math.PI / 2;
  pipeBlue.position.set(0, 4.18, backZ + 0.28);
  env.add(pipeBlue);

  const pipeCopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, width - 0.8, 14),
    palette.pipeCopperMat
  );
  pipeCopper.rotation.z = Math.PI / 2;
  pipeCopper.position.set(0, 3.84, backZ + 0.26);
  env.add(pipeCopper);

  // Even-count structural I-beam pilasters recessed along back wall so plaques remain unobstructed
  const pilasterXs = [-7.6, -4.6, 4.6, 7.6].filter(
    (x) => Math.abs(x) < width / 2 - 0.3
  );
  for (const px of pilasterXs) {
    const pil = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 6.4, 0.24),
      palette.gunmetalMat
    );
    pil.position.set(px, 3.2, backZ + 0.12);
    env.add(pil);

    const baseFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.34, 0.38),
      palette.darkChassisMat
    );
    baseFoot.position.set(px, 0.17, backZ + 0.18);
    env.add(baseFoot);
  }

  // Overhead steel gantry beam & industrial pendant bay lamps
  const topBeam = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.4, 0.34, 0.46),
    palette.gunmetalMat
  );
  topBeam.position.set(0, 6.1, backZ + 0.48);
  env.add(topBeam);

  const lampXs = [-5.2, 0, 5.2].filter((x) => Math.abs(x) < width / 2 - 1.2);
  for (const lx of lampXs) {
    const hood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.52, 0.26, 16),
      palette.darkChassisMat
    );
    hood.position.set(lx, 5.82, backZ + 0.82);
    env.add(hood);

    const bulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.08, 16),
      palette.warmLampMat
    );
    bulb.position.set(lx, 5.68, backZ + 0.82);
    env.add(bulb);
  }

  // Crisp header telemetry banner mounted cleanly forward on back wall
  const plaque = createReactorPlaque(
    bannerTitle,
    bannerSub,
    '#f59e0b',
    track,
    5.8,
    0.72
  );
  plaque.position.set(0, 5.18, backZ + 0.42);
  env.add(plaque);

  return env;
}

/**
 * Multi-part industrial forged brass emergency wrench (PROCEXP152.SYS v16.32)
 * with beveled ExtrudeGeometry shank, C-jaw valve head, ring collar, knurled grip,
 * and embossed Microsoft factory crest medallion.
 */
export function buildBrassEmergencyWrench(
  palette: ReactorPbrPalette
): THREE.Group {
  const wrench = new THREE.Group();

  // Beveled extruded wrench beam shank
  const shankShape = new THREE.Shape();
  shankShape.moveTo(-0.78, -0.11);
  shankShape.lineTo(0.68, -0.13);
  shankShape.lineTo(0.76, -0.05);
  shankShape.lineTo(0.76, 0.05);
  shankShape.lineTo(0.68, 0.13);
  shankShape.lineTo(-0.78, 0.11);
  shankShape.closePath();

  const shankGeo = new THREE.ExtrudeGeometry(shankShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  shankGeo.center();
  const shank = new THREE.Mesh(shankGeo, palette.brassWrenchMat);
  shank.castShadow = true;
  wrench.add(shank);

  // Recessed central spine rib on both faces
  const rib = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.07, 0.21),
    palette.brassDarkMat
  );
  rib.position.set(-0.04, 0, 0);
  wrench.add(rib);

  // Forged C-jaw valve coupler head (right end)
  const jawHead = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.095, 12, 22, Math.PI * 1.48),
    palette.brassWrenchMat
  );
  jawHead.rotation.z = Math.PI * 0.26;
  jawHead.position.set(0.92, 0, 0);
  jawHead.castShadow = true;
  wrench.add(jawHead);

  // Twin hex-grip lugs inside jaw tips
  for (const dy of [-0.22, 0.22]) {
    const lug = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.12, 0.2),
      palette.brassWrenchMat
    );
    lug.position.set(1.06, dy, 0);
    wrench.add(lug);
  }

  // Closed ring-spanner tail eye (left end)
  const tailRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.06, 10, 18),
    palette.brassWrenchMat
  );
  tailRing.position.set(-0.92, 0, 0);
  wrench.add(tailRing);

  // Knurled grip rings along shaft
  for (const gx of [-0.55, -0.35, -0.15]) {
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.06, 14),
      palette.brassDarkMat
    );
    grip.rotation.z = Math.PI / 2;
    grip.position.set(gx, 0, 0);
    wrench.add(grip);
  }

  // Authentic embossed factory-stamp crest medallion (v16.32)
  const bezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.22, 20),
    palette.brassDarkMat
  );
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(0.24, 0, 0);
  wrench.add(bezel);

  const crestFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.175, 0.175, 0.24, 20),
    palette.crestMedallionMat
  );
  crestFace.rotation.x = Math.PI / 2;
  crestFace.position.set(0.24, 0, 0);
  wrench.add(crestFace);

  return wrench;
}

/**
 * Multi-part Industrial Maintenance Tool Locker & Open Drop Crate (aukill.exe PID 5104)
 */
export function buildToolLockerAssembly(
  palette: ReactorPbrPalette,
  track: THREE.Texture[],
  compact = false
): THREE.Group {
  const group = new THREE.Group();
  group.add(createContactShadow(compact ? 1.45 : 1.7, 1.25, track, 0.42));

  // Heavy base plinth with hazard bumper
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.24, 1.65),
    palette.hazardStripeMat
  );
  base.position.y = 0.12;
  group.add(base);

  // Main gunmetal locker cabinet (tall in briefing, crate-height in step 1)
  const h = compact ? 1.15 : 2.15;
  const cabinet = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, h, 1.48),
    palette.gunmetalMat
  );
  cabinet.position.y = 0.24 + h / 2;
  cabinet.castShadow = true;
  group.add(cabinet);

  // Twin recessed front locker doors & ventilation louvers
  for (const dx of [-0.48, 0.48]) {
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, h - 0.22, 0.08),
      palette.steelConsoleMat
    );
    door.position.set(dx, 0.24 + h / 2, 0.74);
    group.add(door);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.26, 0.08),
      palette.brassWrenchMat
    );
    handle.position.set(dx > 0 ? dx - 0.3 : dx + 0.3, 0.24 + h / 2, 0.8);
    group.add(handle);
  }

  // Top amber telemetry rail / tool tray lip
  const topLip = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.12, 1.58),
    palette.darkChassisMat
  );
  topLip.position.y = 0.24 + h + 0.06;
  group.add(topLip);

  const statusStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.08, 0.06),
    palette.amberIndicatorMat
  );
  statusStrip.position.set(0, 0.24 + h + 0.06, 0.8);
  group.add(statusStrip);

  // Side crate corner braces
  for (const cx of [-1.06, 1.06]) {
    const brace = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, h + 0.06, 1.54),
      palette.darkChassisMat
    );
    brace.position.set(cx, 0.24 + h / 2, 0);
    group.add(brace);
  }

  return group;
}

export interface DseCheckpointRig {
  group: THREE.Group;
  scanCurtain: THREE.Mesh;
  statusLampMat: THREE.MeshStandardMaterial;
}

/**
 * Multi-part Crest-Only DSE Checkpoint Arch with twin solid jamb piers,
 * optical scanner lenses, overhead status beacon, translucent blue scan plane,
 * and a side gatehouse audit monitor (Sysmon EID 6 / System EID 7045).
 */
export function buildDseCheckpointArch(
  palette: ReactorPbrPalette,
  track: THREE.Texture[]
): DseCheckpointRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.9, 1.25, track, 0.44));

  // Twin solid anchored piers on concrete pedestals
  for (const sx of [-1.32, 1.32]) {
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.28, 0.92),
      palette.hazardStripeMat
    );
    foot.position.set(sx, 0.14, -0.12);
    group.add(foot);

    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 3.05, 0.62),
      palette.gunmetalMat
    );
    pier.position.set(sx, 1.8, -0.12);
    pier.castShadow = true;
    group.add(pier);

    // Optical blue crest-scanner lens bar facing inward
    const lens = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.1, 0.18),
      palette.sapphireBeaconMat
    );
    lens.position.set(sx > 0 ? sx - 0.2 : sx + 0.2, 1.75, 0.02);
    group.add(lens);
  }

  // Heavy top lintel housing spanning both piers (no floating slab)
  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(3.15, 0.48, 0.96),
    palette.darkChassisMat
  );
  lintel.position.set(0, 3.42, -0.12);
  group.add(lintel);

  const statusLampMat = palette.sapphireBeaconMat.clone();
  const topBeacon = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.14, 0.2),
    statusLampMat
  );
  topBeacon.position.set(0, 3.72, 0.18);
  group.add(topBeacon);

  // Translucent optical crest-scan curtain
  const scanCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(2.26, 2.75),
    palette.skyLaserMat
  );
  scanCurtain.position.set(0, 1.72, 0.02);
  scanCurtain.renderOrder = 3;
  group.add(scanCurtain);

  // Gatehouse log strip monitor mounted on right rear stanchion
  const monitorStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 1.25, 0.14),
    palette.brushedSteelMat
  );
  monitorStand.position.set(1.62, 0.62, 0.55);
  group.add(monitorStand);

  const monitorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.78, 0.1),
    palette.darkChassisMat
  );
  monitorFrame.position.set(1.62, 1.38, 0.58);
  monitorFrame.rotation.y = -0.35;
  group.add(monitorFrame);

  const monitorScreen = createMonitorDisplay(
    'GATEHOUSE LOG',
    ['SYSMON EID 6: LOAD', 'EID 7045: SVC 0x1', 'SIG: VALID MSFT', 'BLOCKLIST: OFF'],
    '#38bdf8',
    track,
    1.08,
    0.68
  );
  monitorScreen.position.set(1.6, 1.38, 0.64);
  monitorScreen.rotation.y = -0.35;
  group.add(monitorScreen);

  return { group, scanCurtain, statusLampMat };
}

export interface ReactorPitRig {
  group: THREE.Group;
  masterDial: THREE.Group;
  pitDome: THREE.Group;
  coreRingMat: THREE.MeshStandardMaterial;
  recallShutter: THREE.Group;
}

/**
 * Multi-part Deep Ring 0 Reactor Control Pit:
 * - Stepped reinforced steel & concrete shaft collar with hazard rim & anchor bolts
 * - Recessed glowing Ring 0 kernel core rings + radial cooling pipes
 * - Central unguarded 6-spoke brass master shutoff wheel (\\.\PROCEXP152)
 * - Liftable crystal-clear glass cutaway inspection dome with steel crown ribs
 * - Optional twin hydraulic guide towers + heavy emerald HVCI recall blast shutter
 */
export function buildReactorControlPit(
  palette: ReactorPbrPalette,
  track: THREE.Texture[],
  includeRecallShutter = true
): ReactorPitRig {
  const group = new THREE.Group();
  group.add(createContactShadow(2.55, 2.2, track, 0.48));

  // Stepped octagonal/cylindrical heavy steel collar
  const outerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.55, 0.52, 24),
    palette.darkConcreteMat
  );
  outerBase.position.y = 0.26;
  outerBase.receiveShadow = true;
  group.add(outerBase);

  const midCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(2.12, 2.26, 0.42, 24),
    palette.gunmetalMat
  );
  midCollar.position.y = 0.72;
  midCollar.castShadow = true;
  group.add(midCollar);

  // Dark recessed kernel shaft interior wall
  const pitWell = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.72, 0.65, 24),
    palette.darkChassisMat
  );
  pitWell.position.y = 0.62;
  group.add(pitWell);

  // Glowing Ring 0 kernel bus ring inside the recessed pit
  const coreRingMat = palette.sapphireBeaconMat.clone();
  const coreRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.075, 10, 32),
    coreRingMat
  );
  coreRing.rotation.x = Math.PI / 2;
  coreRing.position.y = 0.96;
  group.add(coreRing);

  // Hazard safety collar around the pit lip
  const hazardCollar = new THREE.Mesh(
    new THREE.TorusGeometry(2.08, 0.11, 10, 32),
    palette.hazardStripeMat
  );
  hazardCollar.rotation.x = Math.PI / 2;
  hazardCollar.position.y = 0.96;
  group.add(hazardCollar);

  // 8 heavy industrial bolts around the collar flange
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.12, 6),
      palette.brushedSteelMat
    );
    bolt.position.set(Math.cos(angle) * 2.22, 0.98, Math.sin(angle) * 2.22);
    group.add(bolt);
  }

  // Radial coolant/bus pipes entering the reactor shaft sides
  for (const side of [-1, 1]) {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.72, 12),
      side < 0 ? palette.pipeCopperMat : palette.pipeBlueMat
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(side * 2.45, 0.56, 0);
    group.add(pipe);
  }

  // Central Valve Stem + Unguarded 6-Spoke Master Brass Shutoff Wheel (\\.\PROCEXP152)
  const masterDial = new THREE.Group();
  masterDial.position.set(0, 1.18, 0);

  const valveStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.34, 0.52, 16),
    palette.brushedSteelMat
  );
  valveStem.position.y = -0.14;
  masterDial.add(valveStem);

  const socketHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.22, 6),
    palette.brassDarkMat
  );
  socketHub.position.y = 0.14;
  masterDial.add(socketHub);

  const wheelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.88, 0.095, 12, 28),
    palette.brassWrenchMat
  );
  wheelRim.rotation.x = Math.PI / 2;
  wheelRim.position.y = 0.12;
  masterDial.add(wheelRim);

  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.09, 0.11),
      palette.brassWrenchMat
    );
    spoke.rotation.y = (i * Math.PI) / 3;
    spoke.position.y = 0.12;
    masterDial.add(spoke);
  }
  group.add(masterDial);

  // Liftable Clear Glass Cutaway Dome framed by thin steel hoops
  const pitDome = new THREE.Group();
  pitDome.position.set(0, 1.42, 0);

  const domeWall = new THREE.Mesh(
    new THREE.CylinderGeometry(1.86, 1.9, 0.92, 28, 1, true),
    palette.frostedGlassMat
  );
  domeWall.renderOrder = 4;
  pitDome.add(domeWall);

  const domeTop = new THREE.Mesh(
    new THREE.CircleGeometry(1.86, 28),
    palette.frostedGlassMat
  );
  domeTop.rotation.x = -Math.PI / 2;
  domeTop.position.y = 0.46;
  domeTop.renderOrder = 4;
  pitDome.add(domeTop);

  for (const ry of [-0.45, 0.45]) {
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(1.88, 0.045, 8, 32),
      palette.brushedSteelMat
    );
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = ry;
    pitDome.add(hoop);
  }
  group.add(pitDome);

  // Twin vertical hydraulic guide towers + Heavy Emerald Factory-Recall Shutter
  const recallShutter = new THREE.Group();
  if (includeRecallShutter) {
    for (const gx of [-2.38, 2.38]) {
      const guideBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.34, 0.56),
        palette.darkChassisMat
      );
      guideBase.position.set(gx, 0.17, 0);
      group.add(guideBase);

      const guideTower = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 4.35, 0.3),
        palette.gunmetalMat
      );
      guideTower.position.set(gx, 2.34, 0);
      group.add(guideTower);
    }

    const headerCrossbeam = new THREE.Mesh(
      new THREE.BoxGeometry(5.1, 0.28, 0.38),
      palette.darkChassisMat
    );
    headerCrossbeam.position.set(0, 4.58, 0);
    group.add(headerCrossbeam);

    // Emerald Armored Blast Shutter slab + glowing perimeter lock frame
    recallShutter.position.set(0, 4.18, 0);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(4.45, 0.36, 3.6),
      palette.emeraldShutterMat
    );
    slab.castShadow = true;
    recallShutter.add(slab);

    const lockBar = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.12, 0.22),
      palette.brushedSteelMat
    );
    lockBar.position.set(0, 0, 1.82);
    recallShutter.add(lockBar);
    group.add(recallShutter);
  }

  return { group, masterDial, pitDome, coreRingMat, recallShutter };
}

export interface WatchtowerRig {
  group: THREE.Group;
  beaconOrb: THREE.Mesh;
  breakerLever: THREE.Group;
  orbMat: THREE.MeshStandardMaterial;
  glassMat: THREE.MeshPhysicalMaterial;
  ledMat: THREE.MeshStandardMaterial;
  radarHead: THREE.Group;
}

/**
 * Tall Armored Sapphire Security Watchtower (PPL EDR Sensor) — 10+ distinct parts:
 * - Chamfered armored plinth + hazard curb
 * - Lower PPL armored blast door with twin steel hinges & glowing shield bar
 * - Mid cantilevered observation deck collar
 * - Upper glazed sapphire observation cabin with 4 armored corner pillars
 * - Front-mounted industrial circuit-breaker box with pivoting heavy throw lever & status LED
 * - Rooftop rotating sapphire beacon turret & comms mast
 */
export function buildSapphireWatchtower(
  palette: ReactorPbrPalette,
  track: THREE.Texture[]
): WatchtowerRig {
  const group = new THREE.Group();
  group.add(createContactShadow(1.05, 1.05, track, 0.42));

  // 1. Armored plinth base + hazard curb
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.26, 1.52),
    palette.darkConcreteMat
  );
  plinth.position.y = 0.13;
  group.add(plinth);

  const hazardCurb = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.1, 1.56),
    palette.hazardStripeMat
  );
  hazardCurb.position.y = 0.3;
  group.add(hazardCurb);

  // 2. Lower armored PPL shaft body
  const lowerShaft = new THREE.Mesh(
    new THREE.BoxGeometry(1.24, 1.48, 1.24),
    palette.gunmetalMat
  );
  lowerShaft.position.y = 1.08;
  lowerShaft.castShadow = true;
  group.add(lowerShaft);

  // Armored blast door recessed on front lower face
  const blastDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.08, 0.08),
    palette.brushedSteelMat
  );
  blastDoor.position.set(0, 0.94, 0.62);
  group.add(blastDoor);

  // 3. Cantilevered mid-deck collar
  const deckCollar = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.22, 1.48),
    palette.darkChassisMat
  );
  deckCollar.position.y = 1.92;
  group.add(deckCollar);

  // 4. Upper glazed sapphire observation cabin
  const glassMat = palette.sapphireGlassMat.clone();
  const glassDeck = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.82, 1.16),
    glassMat
  );
  glassDeck.position.y = 2.44;
  glassDeck.renderOrder = 3;
  group.add(glassDeck);

  // 4 armored corner mullions around observation glass
  for (const mx of [-0.58, 0.58]) {
    for (const mz of [-0.58, 0.58]) {
      const mullion = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.86, 0.12),
        palette.gunmetalMat
      );
      mullion.position.set(mx, 2.44, mz);
      group.add(mullion);
    }
  }

  // 5. Armored roof cap
  const roofCap = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.18, 1.42),
    palette.gunmetalMat
  );
  roofCap.position.y = 2.94;
  group.add(roofCap);

  // 6. Rooftop rotating sapphire beacon + radar dish + antenna mast
  const radarHead = new THREE.Group();
  radarHead.position.set(0, 3.04, 0);

  const orbMat = palette.sapphireBeaconMat.clone();
  const beaconOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 18, 16),
    orbMat
  );
  beaconOrb.position.y = 0.24;
  radarHead.add(beaconOrb);

  const beaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.035, 8, 20),
    palette.brushedSteelMat
  );
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.y = 0.24;
  radarHead.add(beaconRing);

  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.55, 8),
    palette.brushedSteelMat
  );
  mast.position.set(0.34, 0.36, -0.22);
  radarHead.add(mast);
  group.add(radarHead);

  // 7. Heavy front circuit-breaker enclosure + status LED + throw lever
  const breakerBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.64, 0.22),
    palette.darkChassisMat
  );
  breakerBox.position.set(0, 1.24, 0.72);
  group.add(breakerBox);

  const ledMat = palette.sapphireBeaconMat.clone();
  const statusLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.08, 0.06),
    ledMat
  );
  statusLed.position.set(0, 1.48, 0.84);
  group.add(statusLed);

  const breakerLever = new THREE.Group();
  breakerLever.position.set(0, 1.18, 0.82);

  const leverBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.48, 0.1),
    palette.brushedSteelMat
  );
  leverBar.position.set(0, 0.2, 0.06);
  breakerLever.add(leverBar);

  const leverGrip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.34, 12),
    palette.amberIndicatorMat
  );
  leverGrip.rotation.z = Math.PI / 2;
  leverGrip.position.set(0, 0.44, 0.08);
  breakerLever.add(leverGrip);
  group.add(breakerLever);

  return { group, beaconOrb, breakerLever, orbMat, glassMat, ledMat, radarHead };
}

/**
 * Armored Plant Data Vault Bank (SRV-APP-09 File Vaults) for Act 4 Ransomware Staging
 */
export function buildPlantVaultBank(
  palette: ReactorPbrPalette,
  track: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createContactShadow(1.35, 1.05, track, 0.42));

  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 2.35, 1.4),
    palette.gunmetalMat
  );
  hull.position.y = 1.18;
  hull.castShadow = true;
  group.add(hull);

  // Armored circular vault door face
  const doorPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.76, 0.14, 20),
    palette.brushedSteelMat
  );
  doorPlate.rotation.x = Math.PI / 2;
  doorPlate.position.set(0, 1.18, 0.72);
  group.add(doorPlate);

  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.045, 8, 18),
    palette.brassWrenchMat
  );
  wheel.position.set(0, 1.18, 0.84);
  group.add(wheel);

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.18, 1.52),
    palette.darkChassisMat
  );
  roof.position.y = 2.44;
  group.add(roof);

  const vaultStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.1, 0.06),
    palette.crimsonSurgeMat
  );
  vaultStrip.position.set(0, 2.15, 0.72);
  group.add(vaultStrip);

  return group;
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
