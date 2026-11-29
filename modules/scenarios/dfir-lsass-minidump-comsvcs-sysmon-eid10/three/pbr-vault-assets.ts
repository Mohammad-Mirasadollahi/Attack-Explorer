import * as THREE from 'three';

export interface VaultPbrTextures {
  marbleFloorMap: THREE.CanvasTexture;
  marbleFloorBump: THREE.CanvasTexture;
  marbleWallMap: THREE.CanvasTexture;
  steelMap: THREE.CanvasTexture;
  steelBump: THREE.CanvasTexture;
  brassMap: THREE.CanvasTexture;
  mahoganyMap: THREE.CanvasTexture;
  kraftPaperMap: THREE.CanvasTexture;
  xrayNegativeMap: THREE.CanvasTexture;
  directoryScreenMap: THREE.CanvasTexture;
  siemBoothScreenMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface VaultPbrPalette {
  marbleFloorMat: THREE.MeshStandardMaterial;
  marbleWallMat: THREE.MeshStandardMaterial;
  slateAisleMat: THREE.MeshStandardMaterial;
  darkSteelMat: THREE.MeshStandardMaterial;
  vaultSteelMat: THREE.MeshStandardMaterial;
  brushedBrassMat: THREE.MeshStandardMaterial;
  mahoganyMat: THREE.MeshStandardMaterial;
  velvetMat: THREE.MeshStandardMaterial;
  kraftPaperMat: THREE.MeshStandardMaterial;
  darkSuitMat: THREE.MeshStandardMaterial;
  skinMat: THREE.MeshStandardMaterial;
  frostedGlassMat: THREE.MeshPhysicalMaterial;
  goldGlowMat: THREE.MeshStandardMaterial;
  cyanGlowMat: THREE.MeshStandardMaterial;
  crimsonGlowMat: THREE.MeshStandardMaterial;
  violetGlowMat: THREE.MeshStandardMaterial;
  emeraldGlowMat: THREE.MeshStandardMaterial;
  pplShieldMat: THREE.MeshPhysicalMaterial;
  warmLampMat: THREE.MeshStandardMaterial;
  contactShadowMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

function makeCanvas(width: number, height: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX > 1 || repeatY > 1) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createVaultPbrTextures(): VaultPbrTextures {
  // 1. Warm Architectural Bank Marble Floor + Grout Bump
  const floorC = makeCanvas(512, 512);
  const fctx = floorC.ctx;
  fctx.fillStyle = '#E5DEC9';
  fctx.fillRect(0, 0, 512, 512);

  const tiles = 4;
  const step = 512 / tiles;
  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const alt = (tx + ty) % 2 === 0;
      const gx = tx * step;
      const gy = ty * step;
      const grad = fctx.createLinearGradient(gx, gy, gx + step, gy + step);
      if (alt) {
        grad.addColorStop(0, '#EBE4D2');
        grad.addColorStop(1, '#DED5BF');
      } else {
        grad.addColorStop(0, '#DFD7C4');
        grad.addColorStop(1, '#D1C7B0');
      }
      fctx.fillStyle = grad;
      fctx.fillRect(gx + 2, gy + 2, step - 4, step - 4);

      // Subtle mineral marble veins
      fctx.strokeStyle = alt ? 'rgba(120, 112, 98, 0.14)' : 'rgba(102, 94, 82, 0.17)';
      fctx.lineWidth = 1.4;
      for (let v = 0; v < 4; v++) {
        fctx.beginPath();
        const sy = gy + ((v * 33 + tx * 21 + ty * 17) % (step - 16)) + 8;
        fctx.moveTo(gx + 4, sy);
        fctx.bezierCurveTo(
          gx + step * 0.35,
          sy + (v % 2 === 0 ? 14 : -12),
          gx + step * 0.7,
          sy + (v % 2 === 0 ? -10 : 14),
          gx + step - 4,
          sy + (v % 2 === 0 ? 6 : -6)
        );
        fctx.stroke();
      }
    }
  }
  // Grout seams
  fctx.strokeStyle = '#9C9281';
  fctx.lineWidth = 3;
  for (let i = 0; i <= tiles; i++) {
    fctx.beginPath();
    fctx.moveTo(i * step, 0);
    fctx.lineTo(i * step, 512);
    fctx.stroke();
    fctx.beginPath();
    fctx.moveTo(0, i * step);
    fctx.lineTo(512, i * step);
    fctx.stroke();
  }
  const marbleFloorMap = configureTexture(floorC.canvas, 6, 4, true);

  const floorBumpC = makeCanvas(512, 512);
  const fbctx = floorBumpC.ctx;
  fbctx.fillStyle = '#DFDFDF';
  fbctx.fillRect(0, 0, 512, 512);
  fbctx.strokeStyle = '#383838';
  fbctx.lineWidth = 4;
  for (let i = 0; i <= tiles; i++) {
    fbctx.beginPath();
    fbctx.moveTo(i * step, 0);
    fbctx.lineTo(i * step, 512);
    fbctx.stroke();
    fbctx.beginPath();
    fbctx.moveTo(0, i * step);
    fbctx.lineTo(512, i * step);
    fbctx.stroke();
  }
  const marbleFloorBump = configureTexture(floorBumpC.canvas, 6, 4, false);

  // 2. Architectural Bank Marble Wall Paneling with Dark Slate Dado & Brass Trim
  const wallC = makeCanvas(512, 512);
  const wctx = wallC.ctx;
  const wGrad = wctx.createLinearGradient(0, 0, 0, 512);
  wGrad.addColorStop(0, '#1B2538');
  wGrad.addColorStop(0.55, '#25324A');
  wGrad.addColorStop(0.72, '#1E293D');
  wGrad.addColorStop(1, '#121927');
  wctx.fillStyle = wGrad;
  wctx.fillRect(0, 0, 512, 512);

  // Recessed architectural wall coffers
  wctx.strokeStyle = 'rgba(203, 162, 92, 0.22)';
  wctx.lineWidth = 3;
  for (let px = 0; px < 4; px++) {
    wctx.strokeRect(px * 128 + 14, 34, 100, 290);
    wctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    wctx.strokeRect(px * 128 + 20, 40, 88, 278);
    wctx.strokeStyle = 'rgba(203, 162, 92, 0.22)';
  }
  // Brass wainscot dado rail
  wctx.fillStyle = '#B8893D';
  wctx.fillRect(0, 346, 512, 10);
  wctx.fillStyle = '#E4BE74';
  wctx.fillRect(0, 348, 512, 3);
  // Lower dark wood/stone wainscot panels
  for (let px = 0; px < 4; px++) {
    wctx.fillStyle = '#141D2D';
    wctx.fillRect(px * 128 + 12, 370, 104, 120);
    wctx.strokeStyle = 'rgba(184, 137, 61, 0.35)';
    wctx.lineWidth = 2;
    wctx.strokeRect(px * 128 + 12, 370, 104, 120);
  }
  const marbleWallMap = configureTexture(wallC.canvas, 3, 1, true);

  // 3. Brushed Vault Steel + Bump
  const steelC = makeCanvas(512, 512);
  const sctx = steelC.ctx;
  const sGrad = sctx.createLinearGradient(0, 0, 512, 512);
  sGrad.addColorStop(0, '#9DA8B8');
  sGrad.addColorStop(0.5, '#BCC6D4');
  sGrad.addColorStop(1, '#8591A4');
  sctx.fillStyle = sGrad;
  sctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const shade = (y * 19) % 24;
    sctx.fillStyle =
      y % 4 === 0
        ? `rgba(255, 255, 255, ${0.04 + shade * 0.002})`
        : `rgba(15, 23, 42, ${0.04 + shade * 0.002})`;
    sctx.fillRect(0, y, 512, 1);
  }
  // Subtle bolted armor plate seam
  sctx.strokeStyle = 'rgba(30, 41, 59, 0.35)';
  sctx.lineWidth = 2;
  sctx.strokeRect(8, 8, 496, 496);
  for (let r = 32; r < 500; r += 64) {
    sctx.fillStyle = 'rgba(30, 41, 59, 0.45)';
    sctx.beginPath();
    sctx.arc(r, 20, 3.2, 0, Math.PI * 2);
    sctx.arc(r, 492, 3.2, 0, Math.PI * 2);
    sctx.fill();
  }
  const steelMap = configureTexture(steelC.canvas, 1, 1, true);

  const steelBumpC = makeCanvas(256, 256);
  const sbctx = steelBumpC.ctx;
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    sbctx.fillStyle = y % 4 === 0 ? '#969696' : '#6A6A6A';
    sbctx.fillRect(0, y, 256, 1);
  }
  const steelBump = configureTexture(steelBumpC.canvas, 2, 2, false);

  // 4. Burnished Warm Architectural Brass
  const brassC = makeCanvas(256, 256);
  const bctx = brassC.ctx;
  const bGrad = bctx.createLinearGradient(0, 0, 256, 256);
  bGrad.addColorStop(0, '#B8842E');
  bGrad.addColorStop(0.45, '#ECC674');
  bGrad.addColorStop(0.7, '#C9963C');
  bGrad.addColorStop(1, '#9E6E22');
  bctx.fillStyle = bGrad;
  bctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    bctx.fillStyle = y % 4 === 0 ? 'rgba(255,248,220,0.08)' : 'rgba(69,26,3,0.08)';
    bctx.fillRect(0, y, 256, 1);
  }
  const brassMap = configureTexture(brassC.canvas, 1, 1, true);

  // 5. Rich Mahogany / Executive Walnut Grain
  const woodC = makeCanvas(256, 256);
  const mctx = woodC.ctx;
  mctx.fillStyle = '#4A2514';
  mctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    mctx.fillStyle =
      y % 9 === 0
        ? 'rgba(130, 68, 32, 0.25)'
        : y % 6 === 0
          ? 'rgba(34, 14, 7, 0.32)'
          : 'rgba(92, 46, 22, 0.16)';
    mctx.fillRect(0, y, 256, 2);
  }
  const mahoganyMap = configureTexture(woodC.canvas, 2, 2, true);

  // 6. Tactile Brown Kraft Courier Sleeve
  const kraftC = makeCanvas(512, 384);
  const kctx = kraftC.ctx;
  const kGrad = kctx.createLinearGradient(0, 0, 512, 384);
  kGrad.addColorStop(0, '#C69963');
  kGrad.addColorStop(0.5, '#B68750');
  kGrad.addColorStop(1, '#9E703D');
  kctx.fillStyle = kGrad;
  kctx.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 900; i++) {
    const px = (i * 97) % 512;
    const py = (i * 53) % 384;
    kctx.fillStyle = i % 2 === 0 ? 'rgba(84, 52, 20, 0.14)' : 'rgba(245, 226, 194, 0.12)';
    kctx.fillRect(px, py, 3, 2);
  }
  // Envelope fold crease & subtle courier stamp
  kctx.strokeStyle = 'rgba(72, 42, 16, 0.42)';
  kctx.lineWidth = 4;
  kctx.strokeRect(10, 10, 492, 364);
  kctx.beginPath();
  kctx.moveTo(10, 10);
  kctx.lineTo(256, 130);
  kctx.lineTo(502, 10);
  kctx.stroke();

  kctx.fillStyle = 'rgba(66, 36, 14, 0.72)';
  kctx.font = '700 22px ui-monospace, monospace';
  kctx.textAlign = 'center';
  kctx.fillText('UNLABELED COURIER SLEEVE', 256, 240);
  kctx.font = '600 18px ui-monospace, monospace';
  kctx.fillStyle = 'rgba(92, 30, 20, 0.8)';
  kctx.fillText('C:\\Windows\\Temp\\debug.dmp · 48.2 MB', 256, 276);
  const kraftPaperMap = configureTexture(kraftC.canvas, 1, 1, true);

  // 7. Printed White-Bordered Instant X-Ray Negative (MDMP 4D 44 4D 50 93 A7)
  const negC = makeCanvas(512, 512);
  const nctx = negC.ctx;
  nctx.fillStyle = '#F8FAFC';
  nctx.fillRect(0, 0, 512, 512);
  nctx.strokeStyle = '#CBD5E1';
  nctx.lineWidth = 6;
  nctx.strokeRect(6, 6, 500, 500);

  // X-ray dark exposed film frame
  const filmGrad = nctx.createRadialGradient(256, 195, 20, 256, 195, 220);
  filmGrad.addColorStop(0, '#3B0820');
  filmGrad.addColorStop(0.6, '#140B1F');
  filmGrad.addColorStop(1, '#060A14');
  nctx.fillStyle = filmGrad;
  nctx.fillRect(28, 28, 456, 336);

  // Vault X-ray outline inside negative
  nctx.strokeStyle = '#FB7185';
  nctx.lineWidth = 3;
  nctx.strokeRect(64, 54, 384, 284);
  // 6 glowing safe-deposit drawer X-rays
  const drawerLabels = [
    'lsasrv.dll',
    'LogonSession',
    'msv1_0.dll',
    'NTLM Hashes',
    'kerberos.dll',
    'TGT Keys',
  ];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const dx = 82 + c * 182;
      const dy = 74 + r * 84;
      nctx.fillStyle = 'rgba(244, 63, 94, 0.24)';
      nctx.fillRect(dx, dy, 166, 68);
      nctx.strokeStyle = '#FBBF24';
      nctx.lineWidth = 2;
      nctx.strokeRect(dx, dy, 166, 68);
      nctx.fillStyle = '#FEF08A';
      nctx.font = '700 18px ui-monospace, monospace';
      nctx.textAlign = 'center';
      nctx.fillText(drawerLabels[r * 2 + c], dx + 83, dy + 40);
    }
  }
  // White Polaroid footer metadata
  nctx.fillStyle = '#0F172A';
  nctx.font = '800 24px ui-monospace, monospace';
  nctx.textAlign = 'center';
  nctx.fillText('4D 44 4D 50 93 A7 ("MDMP")', 256, 412);
  nctx.fillStyle = '#BE123C';
  nctx.font = '700 18px ui-monospace, monospace';
  nctx.fillText('lsass.exe PID 684 · 48.2 MB FULL DUMP', 256, 446);
  nctx.fillStyle = '#475569';
  nctx.font = '600 15px ui-monospace, monospace';
  nctx.fillText('dbgcore!MiniDumpWriteDump · 0x00007FF7A8100000', 256, 478);
  const xrayNegativeMap = configureTexture(negC.canvas, 1, 1, true);

  // 8. Bank Vault Directory Console Screen (Step 1)
  const dirC = makeCanvas(768, 512);
  const dctx = dirC.ctx;
  dctx.fillStyle = '#07101F';
  dctx.fillRect(0, 0, 768, 512);
  dctx.strokeStyle = '#38BDF8';
  dctx.lineWidth = 6;
  dctx.strokeRect(10, 10, 748, 492);
  dctx.fillStyle = '#0C2442';
  dctx.fillRect(16, 16, 736, 70);
  dctx.fillStyle = '#7DD3FC';
  dctx.font = '800 28px ui-monospace, monospace';
  dctx.textAlign = 'left';
  dctx.fillText('BANK VAULT ROOM DIRECTORY · WKS-ADM-07', 36, 61);

  dctx.fillStyle = '#94A3B8';
  dctx.font = '600 20px ui-monospace, monospace';
  dctx.fillText('CMD> tasklist /fi "imagename eq lsass.exe"', 36, 126);

  const rows = [
    { pid: 'PID 4', name: 'System', room: 'CORE KERNEL', hi: false },
    { pid: 'PID 620', name: 'services.exe', room: 'LOBBY CONTROL', hi: false },
    { pid: 'PID 684', name: 'lsass.exe', room: 'VAULT #684 · PPL=0 (TARGET)', hi: true },
    { pid: 'PID 4920', name: 'cmd.exe', room: 'CORP\\adm_jchen · SeDebug', hi: false },
  ];
  rows.forEach((row, idx) => {
    const ry = 158 + idx * 72;
    dctx.fillStyle = row.hi ? 'rgba(245, 158, 11, 0.25)' : 'rgba(30, 41, 59, 0.65)';
    dctx.fillRect(32, ry, 704, 58);
    dctx.strokeStyle = row.hi ? '#F59E0B' : '#334155';
    dctx.lineWidth = row.hi ? 3 : 1.5;
    dctx.strokeRect(32, ry, 704, 58);
    dctx.fillStyle = row.hi ? '#FDE68A' : '#CBD5E1';
    dctx.font = row.hi ? '800 22px ui-monospace, monospace' : '600 20px ui-monospace, monospace';
    dctx.fillText(row.pid, 50, ry + 37);
    dctx.fillText(row.name, 190, ry + 37);
    dctx.fillStyle = row.hi ? '#FB7185' : '#7DD3FC';
    dctx.fillText(row.room, 370, ry + 37);
  });

  dctx.fillStyle = '#10B981';
  dctx.font = '700 17px ui-monospace, monospace';
  dctx.fillText('SECURITY EID 4672: SeDebugPrivilege VERIFIED (HIGH INTEGRITY)', 36, 474);
  const directoryScreenMap = configureTexture(dirC.canvas, 1, 1, true);

  // 9. Elevated Glass Security Guard Booth SIEM Monitor (Sysmon EID 10)
  const siemC = makeCanvas(768, 512);
  const smctx = siemC.ctx;
  smctx.fillStyle = '#0A081C';
  smctx.fillRect(0, 0, 768, 512);
  smctx.strokeStyle = '#A855F7';
  smctx.lineWidth = 6;
  smctx.strokeRect(10, 10, 748, 492);
  smctx.fillStyle = '#3B0764';
  smctx.fillRect(16, 16, 736, 72);
  smctx.fillStyle = '#F3E8FF';
  smctx.font = '800 28px ui-monospace, monospace';
  smctx.textAlign = 'left';
  smctx.fillText('SYSMON EVENT ID 10 · PROCESSACCESS ALERT', 34, 62);

  smctx.fillStyle = '#FDA4AF';
  smctx.font = '700 22px ui-monospace, monospace';
  smctx.fillText('SourceImage : C:\\Windows\\System32\\rundll32.exe (PID 5412)', 34, 134);
  smctx.fillStyle = '#FDE68A';
  smctx.fillText('TargetImage : C:\\Windows\\System32\\lsass.exe (PID 684)', 34, 174);
  smctx.fillStyle = '#38BDF8';
  smctx.fillText('GrantedAccess : 0x1010 (QUERY_LIMITED | VM_READ)', 34, 214);

  smctx.fillStyle = 'rgba(124, 58, 237, 0.25)';
  smctx.fillRect(30, 244, 708, 176);
  smctx.strokeStyle = '#C084FC';
  smctx.lineWidth = 2.5;
  smctx.strokeRect(30, 244, 708, 176);
  smctx.fillStyle = '#E9D5FF';
  smctx.font = '800 20px ui-monospace, monospace';
  smctx.fillText('CALLTRACE STACK PROOF (BYPASSES ORDINAL #24):', 48, 282);
  smctx.fillStyle = '#CBD5E1';
  smctx.font = '600 19px ui-monospace, monospace';
  smctx.fillText('ntdll.dll+9d504 -> KERNELBASE.dll+2c11e', 48, 322);
  smctx.fillStyle = '#FEF08A';
  smctx.font = '800 21px ui-monospace, monospace';
  smctx.fillText('-> comsvcs.dll+3e820 (#24) -> dbgcore.dll+16244', 48, 362);
  smctx.fillStyle = '#86EFAC';
  smctx.font = '700 19px ui-monospace, monospace';
  smctx.fillText('CONTAINMENT: RunAsPPL=1 + Credential Guard (LsaIso.exe)', 48, 400);

  smctx.fillStyle = '#F43F5E';
  smctx.font = '800 21px ui-monospace, monospace';
  smctx.fillText('VERDICT: CONFIRMED LSASS MINIDUMP · ISOLATE WKS-ADM-07', 34, 472);
  const siemBoothScreenMap = configureTexture(siemC.canvas, 1, 1, true);

  // 10. Soft Radial Contact Shadow Texture
  const shadowC = makeCanvas(128, 128);
  const shctx = shadowC.ctx;
  const shGrad = shctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  shGrad.addColorStop(0, 'rgba(6, 10, 18, 0.52)');
  shGrad.addColorStop(0.55, 'rgba(6, 10, 18, 0.24)');
  shGrad.addColorStop(1, 'rgba(6, 10, 18, 0.0)');
  shctx.fillStyle = shGrad;
  shctx.fillRect(0, 0, 128, 128);
  const contactShadowMap = configureTexture(shadowC.canvas, 1, 1, true);

  const all = [
    marbleFloorMap,
    marbleFloorBump,
    marbleWallMap,
    steelMap,
    steelBump,
    brassMap,
    mahoganyMap,
    kraftPaperMap,
    xrayNegativeMap,
    directoryScreenMap,
    siemBoothScreenMap,
    contactShadowMap,
  ];

  return {
    marbleFloorMap,
    marbleFloorBump,
    marbleWallMap,
    steelMap,
    steelBump,
    brassMap,
    mahoganyMap,
    kraftPaperMap,
    xrayNegativeMap,
    directoryScreenMap,
    siemBoothScreenMap,
    contactShadowMap,
    dispose: () => {
      all.forEach((t) => t.dispose());
    },
  };
}

export function createVaultPbrPalette(
  textures: VaultPbrTextures,
  isSoftwareGl = false
): VaultPbrPalette {
  const marbleFloorMat = new THREE.MeshStandardMaterial({
    map: textures.marbleFloorMap,
    bumpMap: textures.marbleFloorBump,
    bumpScale: 0.025,
    roughness: 0.22,
    metalness: 0.06,
  });

  const marbleWallMat = new THREE.MeshStandardMaterial({
    map: textures.marbleWallMap,
    roughness: 0.56,
    metalness: 0.08,
  });

  const slateAisleMat = new THREE.MeshStandardMaterial({
    color: 0x162033,
    roughness: 0.62,
    metalness: 0.14,
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x263245,
    bumpMap: textures.steelBump,
    bumpScale: 0.015,
    roughness: 0.36,
    metalness: 0.82,
  });

  const vaultSteelMat = new THREE.MeshStandardMaterial({
    map: textures.steelMap,
    bumpMap: textures.steelBump,
    bumpScale: 0.02,
    roughness: 0.28,
    metalness: 0.88,
  });

  const brushedBrassMat = new THREE.MeshStandardMaterial({
    map: textures.brassMap,
    roughness: 0.24,
    metalness: 0.9,
  });

  const mahoganyMat = new THREE.MeshStandardMaterial({
    map: textures.mahoganyMap,
    roughness: 0.32,
    metalness: 0.08,
  });

  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0x14332b,
    roughness: 0.92,
    metalness: 0.02,
  });

  const kraftPaperMat = new THREE.MeshStandardMaterial({
    map: textures.kraftPaperMap,
    roughness: 0.86,
    metalness: 0.02,
  });

  const darkSuitMat = new THREE.MeshStandardMaterial({
    color: 0x1a2233,
    roughness: 0.78,
    metalness: 0.06,
  });

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xd9ad8b,
    roughness: 0.68,
    metalness: 0.02,
  });

  const frostedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbfe8ff,
    roughness: 0.14,
    metalness: 0.05,
    transmission: isSoftwareGl ? 0 : 0.58,
    thickness: 0.3,
    transparent: true,
    opacity: isSoftwareGl ? 0.34 : 0.84,
  });

  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.86,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.2,
  });

  const crimsonGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.88,
    roughness: 0.24,
    metalness: 0.18,
  });

  const violetGlowMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.82,
    roughness: 0.26,
    metalness: 0.18,
  });

  const emeraldGlowMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.7,
    roughness: 0.28,
    metalness: 0.16,
  });

  const pplShieldMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0369a1,
    emissiveIntensity: 0.55,
    roughness: 0.14,
    metalness: 0.28,
    transmission: isSoftwareGl ? 0 : 0.42,
    thickness: 0.24,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.84,
  });

  const warmLampMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.9,
    roughness: 0.3,
    metalness: 0.05,
  });

  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.82,
  });

  const all: THREE.Material[] = [
    marbleFloorMat,
    marbleWallMat,
    slateAisleMat,
    darkSteelMat,
    vaultSteelMat,
    brushedBrassMat,
    mahoganyMat,
    velvetMat,
    kraftPaperMat,
    darkSuitMat,
    skinMat,
    frostedGlassMat,
    goldGlowMat,
    cyanGlowMat,
    crimsonGlowMat,
    violetGlowMat,
    emeraldGlowMat,
    pplShieldMat,
    warmLampMat,
    contactShadowMat,
  ];

  return {
    marbleFloorMat,
    marbleWallMat,
    slateAisleMat,
    darkSteelMat,
    vaultSteelMat,
    brushedBrassMat,
    mahoganyMat,
    velvetMat,
    kraftPaperMat,
    darkSuitMat,
    skinMat,
    frostedGlassMat,
    goldGlowMat,
    cyanGlowMat,
    crimsonGlowMat,
    violetGlowMat,
    emeraldGlowMat,
    pplShieldMat,
    warmLampMat,
    contactShadowMat,
    dispose: () => {
      all.forEach((m) => m.dispose());
    },
  };
}

export function addContactShadow(
  parent: THREE.Object3D,
  palette: VaultPbrPalette,
  width: number,
  depth: number,
  x = 0,
  z = 0
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    palette.contactShadowMat
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.015, z);
  parent.add(mesh);
  return mesh;
}

export function createPlaqueCanvasMesh(
  text: string,
  subtext: string,
  width: number,
  height: number,
  accentHex = '#F59E0B',
  bgHex = '#0D1729'
): { mesh: THREE.Mesh; texture: THREE.CanvasTexture } {
  const { canvas, ctx } = makeCanvas(1024, 256);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 1004, 236);

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 980, 212);

  const drawFittedCenteredText = (
    str: string,
    y: number,
    maxPx: number,
    minPx: number,
    weight: string,
    color: string
  ) => {
    const maxWidth = 936;
    let size = maxPx;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    while (size > minPx) {
      ctx.font = `${weight} ${size}px ui-monospace, monospace`;
      if (ctx.measureText(str).width <= maxWidth) break;
      size -= 2;
    }
    ctx.font = `${weight} ${size}px ui-monospace, monospace`;
    ctx.fillText(str, 512, y, maxWidth);
  };

  drawFittedCenteredText(
    text,
    subtext ? 98 : 128,
    48,
    22,
    '800',
    '#F8FAFC'
  );

  if (subtext) {
    drawFittedCenteredText(subtext, 174, 28, 16, '700', accentHex);
  }

  const texture = configureTexture(canvas, 1, 1, true);
  const mat = new THREE.MeshStandardMaterial({
    map: texture,
    emissive: new THREE.Color(accentHex),
    emissiveMap: texture,
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.22,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  return { mesh, texture };
}

export function buildVaultHallEnvironment(
  root: THREE.Group,
  palette: VaultPbrPalette,
  headerTitle: string,
  headerSubtitle = 'WKS-ADM-07 · ARMORED MARBLE BANK SAFE-DEPOSIT VAULT HALL'
): { dispose: () => void } {
  const disposables: THREE.CanvasTexture[] = [];

  // Marble Floor Slab
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    palette.marbleFloorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Dark Slate Center Aisle Runner with Brushed Brass Border Strips
  const aisle = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 0.03, 3.6),
    palette.slateAisleMat
  );
  aisle.position.set(0, 0.015, 0.3);
  aisle.receiveShadow = true;
  root.add(aisle);

  for (const sz of [-1.52, 2.12]) {
    const brassRail = new THREE.Mesh(
      new THREE.BoxGeometry(15.8, 0.045, 0.08),
      palette.brushedBrassMat
    );
    brassRail.position.set(0, 0.025, sz);
    root.add(brassRail);
  }

  // Architectural Marble & Wainscot Back Wall
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(24, 8.6, 0.35),
    palette.marbleWallMat
  );
  backWall.position.set(0, 4.3, -4.45);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Mahogany Baseboard & Upper Cornice Molding
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.42, 0.48),
    palette.mahoganyMat
  );
  baseboard.position.set(0, 0.21, -4.32);
  root.add(baseboard);

  const brassDado = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.1, 0.5),
    palette.brushedBrassMat
  );
  brassDado.position.set(0, 2.18, -4.32);
  root.add(brassDado);

  const upperCornice = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.34, 0.65),
    palette.darkSteelMat
  );
  upperCornice.position.set(0, 7.2, -4.22);
  root.add(upperCornice);

  const corniceBrass = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.08, 0.72),
    palette.brushedBrassMat
  );
  corniceBrass.position.set(0, 7.02, -4.18);
  root.add(corniceBrass);

  // Outer Fluted Architectural Bank Columns (strictly outside [-5.0, 5.0] so center stays open)
  for (const cx of [-8.6, -5.6, 5.6, 8.6]) {
    const colGroup = new THREE.Group();
    colGroup.position.set(cx, 0, -3.95);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.7, 0.95),
      palette.darkSteelMat
    );
    plinth.position.y = 0.35;
    colGroup.add(plinth);

    const plinthBrass = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.09, 0.86),
      palette.brushedBrassMat
    );
    plinthBrass.position.y = 0.74;
    colGroup.add(plinthBrass);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 6.0, 16),
      palette.marbleWallMat
    );
    shaft.position.y = 3.75;
    colGroup.add(shaft);

    const capitalBrass = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.12, 0.88),
      palette.brushedBrassMat
    );
    capitalBrass.position.y = 6.76;
    colGroup.add(capitalBrass);

    const capital = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.28, 1.02),
      palette.darkSteelMat
    );
    capital.position.y = 6.96;
    colGroup.add(capital);

    root.add(colGroup);
  }

  // Coffered Ceiling Beams & Warm Bank Chandelier Globes (framing the marquee cleanly, never obstructing it)
  for (const bx of [-5.8, 5.8]) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.35, 11.2),
      palette.darkSteelMat
    );
    beam.position.set(bx, 7.55, 0.4);
    root.add(beam);
  }
  for (const lx of [-5.8, 5.8]) {
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.92, 8),
      palette.brushedBrassMat
    );
    rod.position.set(lx, 7.0, 0.45);
    root.add(rod);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.26, 0.14, 14),
      palette.brushedBrassMat
    );
    cap.position.set(lx, 6.56, 0.45);
    root.add(cap);

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 12),
      palette.warmLampMat
    );
    globe.position.set(lx, 6.36, 0.45);
    root.add(globe);
  }

  // Forward-Mounted Architectural Hall Header Plaque
  const plaqueBacking = new THREE.Mesh(
    new THREE.BoxGeometry(7.9, 1.06, 0.12),
    palette.brushedBrassMat
  );
  plaqueBacking.position.set(0, 6.18, -3.96);
  root.add(plaqueBacking);

  const plaque = createPlaqueCanvasMesh(
    headerTitle,
    headerSubtitle,
    7.7,
    0.92,
    '#F59E0B',
    '#0B1324'
  );
  plaque.mesh.position.set(0, 6.18, -3.89);
  root.add(plaque.mesh);
  disposables.push(plaque.texture);

  // Brass Stanchions with Velvet Ropes Framing Outer Sides
  for (const side of [-1, 1]) {
    const sx = side * 7.1;
    for (const sz of [-1.2, 2.2]) {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.24, 0.08, 16),
        palette.brushedBrassMat
      );
      base.position.set(sx, 0.04, sz);
      root.add(base);

      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.045, 0.92, 12),
        palette.brushedBrassMat
      );
      post.position.set(sx, 0.5, sz);
      root.add(post);

      const finial = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 12, 10),
        palette.brushedBrassMat
      );
      finial.position.set(sx, 0.99, sz);
      root.add(finial);
    }
    const ropeCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(sx, 0.9, -1.2),
      new THREE.Vector3(sx, 0.62, 0.5),
      new THREE.Vector3(sx, 0.9, 2.2)
    );
    const rope = new THREE.Mesh(
      new THREE.TubeGeometry(ropeCurve, 18, 0.036, 8, false),
      palette.crimsonGlowMat
    );
    root.add(rope);
  }

  // Rich Museum-Bank Lighting Rig
  const hemi = new THREE.HemisphereLight(0xf6efe2, 0x1e293b, 0.92);
  root.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.55);
  keyLight.position.set(4.5, 9.5, 8.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 28;
  keyLight.shadow.camera.left = -10;
  keyLight.shadow.camera.right = 10;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -5;
  keyLight.shadow.bias = -0.0005;
  root.add(keyLight);

  const coolFill = new THREE.DirectionalLight(0x7dd3fc, 0.58);
  coolFill.position.set(-7.5, 5.5, 4.5);
  root.add(coolFill);

  const warmVaultAccent = new THREE.PointLight(0xfbbf24, 1.6, 14, 1.8);
  warmVaultAccent.position.set(2.5, 4.6, 2.5);
  root.add(warmVaultAccent);

  return {
    dispose: () => {
      disposables.forEach((t) => t.dispose());
    },
  };
}

export interface SafeDepositVaultRig {
  group: THREE.Group;
  doorPivot: THREE.Group;
  wheelGroup: THREE.Group;
  drawers: THREE.Group[];
  drawerGlowMats: THREE.MeshStandardMaterial[];
  pplShieldGroup?: THREE.Group;
  dispose: () => void;
}

export function buildSafeDepositVault(
  palette: VaultPbrPalette,
  options: {
    label?: string;
    subtitle?: string;
    accentHex?: string;
    includePplShield?: boolean;
    scale?: number;
  } = {}
): SafeDepositVaultRig {
  const {
    label = 'VAULT #684 · lsass.exe',
    subtitle = 'SYSTEM · UNPROTECTED (PPL = 0)',
    accentHex = '#F59E0B',
    includePplShield = false,
    scale = 1,
  } = options;

  const group = new THREE.Group();
  group.scale.setScalar(scale);
  const disposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  addContactShadow(group, palette, 4.2, 3.0, 0, 0);

  // Granite & Steel Beveled Base Plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 0.34, 2.35),
    palette.darkSteelMat
  );
  plinth.position.y = 0.17;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const plinthTrim = new THREE.Mesh(
    new THREE.BoxGeometry(3.52, 0.07, 2.42),
    palette.brushedBrassMat
  );
  plinthTrim.position.y = 0.35;
  group.add(plinthTrim);

  // Armored Steel Vault Shell (open on -X / front-facing +Z? Let's orient the vault face along +Z so we can rotate the whole group cleanly!)
  // Convention: Vault front faces +Z! That makes rotating the whole vault to face -X or angled toward the camera trivial.
  const shellW = 3.15;
  const shellH = 3.25;
  const shellD = 2.05;
  const baseY = 0.38;

  // Back wall, left wall, right wall, top cap, bottom floor (strict non-coplanar offsets prevent WebGL z-fighting)
  const backSlab = new THREE.Mesh(
    new THREE.BoxGeometry(shellW - 0.66, shellH - 0.36, 0.28),
    palette.vaultSteelMat
  );
  backSlab.position.set(0, baseY + (shellH - 0.36) / 2 + 0.02, -shellD / 2 + 0.14);
  backSlab.castShadow = true;
  group.add(backSlab);

  for (const sx of [-1, 1]) {
    const sideSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, shellH - 0.34, shellD),
      palette.vaultSteelMat
    );
    sideSlab.position.set(sx * (shellW / 2 - 0.16), baseY + (shellH - 0.34) / 2, 0);
    sideSlab.castShadow = true;
    group.add(sideSlab);

    // Side structural brass reinforcing bands
    for (const ry of [1.1, 2.05, 3.0]) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.12, shellD + 0.06),
        palette.brushedBrassMat
      );
      rib.position.set(sx * (shellW / 2 + 0.01), ry, 0);
      group.add(rib);
    }
  }

  const topSlab = new THREE.Mesh(
    new THREE.BoxGeometry(shellW + 0.12, 0.34, shellD + 0.12),
    palette.vaultSteelMat
  );
  topSlab.position.set(0, baseY + shellH - 0.17, 0);
  topSlab.castShadow = true;
  group.add(topSlab);

  const bottomSlab = new THREE.Mesh(
    new THREE.BoxGeometry(shellW - 0.66, 0.24, shellD - 0.3),
    palette.darkSteelMat
  );
  bottomSlab.position.set(0, baseY + 0.12, 0.14);
  group.add(bottomSlab);

  // Dark Interior Chamber Lining
  const chamberBack = new THREE.Mesh(
    new THREE.PlaneGeometry(shellW - 0.66, shellH - 0.62),
    palette.slateAisleMat
  );
  chamberBack.position.set(0, baseY + shellH / 2, -shellD / 2 + 0.3);
  group.add(chamberBack);

  // Front Beveled Steel Frame Ring Around Vault Aperture
  const bezelRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.11, 14, 36),
    palette.brushedBrassMat
  );
  bezelRing.position.set(0, baseY + shellH / 2 - 0.04, shellD / 2 + 0.02);
  group.add(bezelRing);

  // 6 Numbered Golden Safety-Deposit Boxes Inside Recessed Chamber
  const drawers: THREE.Group[] = [];
  const drawerGlowMats: THREE.MeshStandardMaterial[] = [];

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const dg = new THREE.Group();
      const dx = (col - 0.5) * 1.12;
      const dy = baseY + 0.72 + row * 0.78;
      dg.position.set(dx, dy, -0.05);

      const boxBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.96, 0.6, 1.18),
        palette.darkSteelMat
      );
      dg.add(boxBody);

      const glowMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.85,
      });
      drawerGlowMats.push(glowMat);
      disposables.push(glowMat);

      const facePlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.52, 0.08),
        glowMat
      );
      facePlate.position.z = 0.6;
      dg.add(facePlate);

      // Recessed dark nameplate & brass pull handle
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.07, 0.12),
        palette.brushedBrassMat
      );
      handle.position.set(0, -0.08, 0.67);
      dg.add(handle);

      const keySlot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12),
        palette.darkSteelMat
      );
      keySlot.rotation.x = Math.PI / 2;
      keySlot.position.set(0.28, 0.12, 0.65);
      dg.add(keySlot);

      // Glowing credential bar indicator
      const ledStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.06, 0.05),
        palette.cyanGlowMat
      );
      ledStrip.position.set(-0.14, 0.12, 0.65);
      dg.add(ledStrip);

      group.add(dg);
      drawers.push(dg);
    }
  }

  // Heavy Circular Steel Vault Door on Hinged Crane Pivot (swings open smoothly on cutaway)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(1.28, baseY + shellH / 2 - 0.04, shellD / 2 + 0.08);

  const doorBodyGroup = new THREE.Group();
  doorBodyGroup.position.set(-1.28, 0, 0);

  const doorDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 1.16, 0.24, 32),
    palette.vaultSteelMat
  );
  doorDisc.rotation.x = Math.PI / 2;
  doorDisc.castShadow = true;
  doorBodyGroup.add(doorDisc);

  const doorBrassRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.055, 12, 32),
    palette.brushedBrassMat
  );
  doorBrassRim.position.z = 0.12;
  doorBodyGroup.add(doorBrassRim);

  // 8 Radial Hardened Steel Locking Bolts
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.32, 10),
      palette.vaultSteelMat
    );
    bolt.position.set(Math.cos(ang) * 1.12, Math.sin(ang) * 1.12, 0);
    bolt.rotation.z = ang + Math.PI / 2;
    doorBodyGroup.add(bolt);
  }

  // Heavy Hinged Crane Arm
  const craneArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.18, 0.14),
    palette.darkSteelMat
  );
  craneArm.position.set(1.02, 0, 0.15);
  doorBodyGroup.add(craneArm);

  // 8-Spoke Brushed Brass Vault Locking Wheel
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(0, 0, 0.22);

  const wheelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.055, 12, 28),
    palette.brushedBrassMat
  );
  wheelGroup.add(wheelRim);

  const wheelHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.18, 0.16, 16),
    palette.brushedBrassMat
  );
  wheelHub.rotation.x = Math.PI / 2;
  wheelGroup.add(wheelHub);

  for (let s = 0; s < 4; s++) {
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.1, 8),
      palette.brushedBrassMat
    );
    spoke.rotation.z = (s / 4) * Math.PI;
    wheelGroup.add(spoke);
  }
  doorBodyGroup.add(wheelGroup);
  doorPivot.add(doorBodyGroup);
  group.add(doorPivot);

  // Overhead Brass Vault Header Plaque
  const plaqueFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.62, 0.1),
    palette.brushedBrassMat
  );
  plaqueFrame.position.set(0, baseY + shellH + 0.34, 0.45);
  group.add(plaqueFrame);

  const plaque = createPlaqueCanvasMesh(label, subtitle, 2.84, 0.52, accentHex, '#0B1324');
  plaque.mesh.position.set(0, baseY + shellH + 0.34, 0.51);
  group.add(plaque.mesh);
  disposables.push(plaque.texture);

  // Optional Armored RunAsPPL Glowing Cyan Blast Shield
  let pplShieldGroup: THREE.Group | undefined;
  if (includePplShield) {
    pplShieldGroup = new THREE.Group();
    pplShieldGroup.position.set(0, baseY + shellH / 2 - 0.04, shellD / 2 + 0.48);

    const frameTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.84, 0.16, 0.14),
      palette.darkSteelMat
    );
    frameTop.position.y = 1.32;
    pplShieldGroup.add(frameTop);

    const frameBot = new THREE.Mesh(
      new THREE.BoxGeometry(2.84, 0.16, 0.14),
      palette.darkSteelMat
    );
    frameBot.position.y = -1.32;
    pplShieldGroup.add(frameBot);

    for (const sx of [-1.36, 1.36]) {
      const sideFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 2.74, 0.14),
        palette.darkSteelMat
      );
      sideFrame.position.x = sx;
      pplShieldGroup.add(sideFrame);
    }

    const shieldPane = new THREE.Mesh(
      new THREE.BoxGeometry(2.58, 2.48, 0.08),
      palette.pplShieldMat
    );
    pplShieldGroup.add(shieldPane);

    // Glowing cyan reinforcement ribs
    for (const ry of [-0.65, 0, 0.65]) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(2.52, 0.05, 0.11),
        palette.cyanGlowMat
      );
      rib.position.y = ry;
      pplShieldGroup.add(rib);
    }

    const shieldPlaque = createPlaqueCanvasMesh(
      'RUNASPPL = 1 · LSA-LIGHT',
      'VBS CREDENTIAL GUARD · STATUS_ACCESS_DENIED',
      2.4,
      0.42,
      '#38BDF8',
      '#041B2D'
    );
    shieldPlaque.mesh.position.set(0, 0.96, 0.07);
    pplShieldGroup.add(shieldPlaque.mesh);
    disposables.push(shieldPlaque.texture);

    group.add(pplShieldGroup);
  }

  return {
    group,
    doorPivot,
    wheelGroup,
    drawers,
    drawerGlowMats,
    pplShieldGroup,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export interface PhotographerCartRig {
  group: THREE.Group;
  wheels: THREE.Mesh[];
  irisRing: THREE.Mesh;
  lensGlow: THREE.Mesh;
  flashLamp: THREE.Mesh;
  xrayCone: THREE.Group;
  xrayCoreMat: THREE.MeshBasicMaterial;
  xrayHaloMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function buildPhotographerCart(
  palette: VaultPbrPalette,
  options: { scale?: number; coneLength?: number } = {}
): PhotographerCartRig {
  const { scale = 1, coneLength = 3.2 } = options;
  const group = new THREE.Group();
  group.scale.setScalar(scale);
  const disposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  addContactShadow(group, palette, 2.2, 1.5, 0, 0);

  // Rolling Mahogany & Brass Trolley Deck (faces +X toward the vault)
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.12, 0.98),
    palette.mahoganyMat
  );
  deck.position.y = 0.34;
  deck.castShadow = true;
  group.add(deck);

  const deckBrassRim = new THREE.Mesh(
    new THREE.BoxGeometry(1.54, 0.07, 1.04),
    palette.brushedBrassMat
  );
  deckBrassRim.position.y = 0.34;
  group.add(deckBrassRim);

  // 4 Spoked Brass & Rubber Caster Wheels
  const wheels: THREE.Mesh[] = [];
  for (const wx of [-0.54, 0.54]) {
    for (const wz of [-0.36, 0.36]) {
      const fork = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.16, 0.12),
        palette.brushedBrassMat
      );
      fork.position.set(wx, 0.22, wz);
      group.add(fork);

      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16),
        palette.darkSteelMat
      );
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.14, wz);
      group.add(wheel);
      wheels.push(wheel);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.1, 12),
        palette.brushedBrassMat
      );
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.14, wz);
      group.add(hub);
    }
  }

  // Rear Brass Push Handle Bar
  for (const hz of [-0.36, 0.36]) {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.82, 10),
      palette.brushedBrassMat
    );
    strut.position.set(-0.74, 0.78, hz);
    strut.rotation.z = 0.16;
    group.add(strut);
  }
  const handleBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.82, 10),
    palette.brushedBrassMat
  );
  handleBar.rotation.x = Math.PI / 2;
  handleBar.position.set(-0.81, 1.18, 0);
  group.add(handleBar);

  // Side Bank-Certified Plaque
  const cartPlaque = createPlaqueCanvasMesh(
    'CERTIFIED CAMERA · #24',
    'rundll32.exe · comsvcs.dll',
    1.28,
    0.34,
    '#F59E0B',
    '#0E172A'
  );
  cartPlaque.mesh.position.set(0, 0.62, 0.51);
  group.add(cartPlaque.mesh);
  disposables.push(cartPlaque.texture);

  // Brass Tripod Column & 3 Braced Legs
  const centerCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.11, 1.32, 14),
    palette.brushedBrassMat
  );
  centerCol.position.set(0.05, 1.05, 0);
  group.add(centerCol);

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.036, 1.08, 10),
      palette.brushedBrassMat
    );
    leg.position.set(
      0.05 + Math.cos(ang) * 0.22,
      0.86,
      Math.sin(ang) * 0.22
    );
    leg.rotation.z = Math.cos(ang) * 0.34;
    leg.rotation.x = -Math.sin(ang) * 0.34;
    group.add(leg);
  }

  // Vintage Brass-Framed Box X-Ray Camera Body (at y = 1.98)
  const camY = 1.98;
  const cameraBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.1, 0.78),
    palette.brushedBrassMat
  );
  cameraBase.position.set(0.08, camY - 0.34, 0);
  group.add(cameraBase);

  const camRearBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.66, 0.72),
    palette.mahoganyMat
  );
  camRearBox.position.set(-0.18, camY, 0);
  camRearBox.castShadow = true;
  group.add(camRearBox);

  // Brass corner brackets around rear camera housing
  const rearTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.7, 0.76),
    palette.brushedBrassMat
  );
  rearTrim.position.set(-0.18, camY, 0);
  rearTrim.scale.set(0.92, 0.94, 0.94);
  group.add(rearTrim);

  // Pleated Dark Accordion Bellows (3 stepped ribs)
  for (let p = 0; p < 3; p++) {
    const pleat = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.56 - p * 0.04, 0.62 - p * 0.05),
      palette.darkSteelMat
    );
    pleat.position.set(0.18 + p * 0.13, camY, 0);
    group.add(pleat);
  }

  // Front Lens Standard & Stamped Ordinal #24 Side Dial
  const frontStandard = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.6, 0.58),
    palette.brushedBrassMat
  );
  frontStandard.position.set(0.56, camY, 0);
  group.add(frontStandard);

  const dial24 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16),
    palette.goldGlowMat
  );
  dial24.rotation.x = Math.PI / 2;
  dial24.position.set(-0.08, camY + 0.04, 0.39);
  group.add(dial24);

  // Rear Negative Ejection Slot
  const ejectSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.14, 0.54),
    palette.darkSteelMat
  );
  ejectSlot.position.set(-0.48, camY - 0.1, 0);
  group.add(ejectSlot);

  // Roof Parabolic Crimson X-Ray Flash Reflector Hood
  const flashStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.04, 0.34, 10),
    palette.brushedBrassMat
  );
  flashStem.position.set(0.12, camY + 0.48, 0);
  group.add(flashStem);

  const flashDish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.08, 0.18, 20),
    palette.brushedBrassMat
  );
  flashDish.rotation.z = -Math.PI / 2;
  flashDish.position.set(0.18, camY + 0.68, 0);
  group.add(flashDish);

  const flashMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xe11d48,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.1,
  });
  disposables.push(flashMat);
  const flashLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 14, 12),
    flashMat
  );
  flashLamp.position.set(0.27, camY + 0.68, 0);
  group.add(flashLamp);

  // Extendable Brass Lens Barrel + Animated 0x1010 Aperture Iris Ring
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.24, 0.46, 22),
    palette.brushedBrassMat
  );
  barrel.rotation.z = -Math.PI / 2;
  barrel.position.set(0.82, camY, 0);
  group.add(barrel);

  const irisRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.23, 0.048, 12, 24),
    palette.crimsonGlowMat
  );
  irisRing.rotation.y = Math.PI / 2;
  irisRing.position.set(0.98, camY, 0);
  group.add(irisRing);

  const lensGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.85,
    roughness: 0.15,
    metalness: 0.2,
  });
  disposables.push(lensGlowMat);
  const lensGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20),
    lensGlowMat
  );
  lensGlow.rotation.z = -Math.PI / 2;
  lensGlow.position.set(1.04, camY, 0);
  group.add(lensGlow);

  // Volumetric Dual-Layer Crimson X-Ray Projection Cone (emanating from +X lens tip)
  const xrayCone = new THREE.Group();
  xrayCone.position.set(1.06, camY, 0);

  const xrayHaloMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const xrayCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfda4af,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  disposables.push(xrayHaloMat, xrayCoreMat);

  const haloGeo = new THREE.ConeGeometry(1.18, coneLength, 24, 1, true);
  haloGeo.rotateZ(Math.PI / 2);
  haloGeo.translate(coneLength / 2, 0, 0);
  xrayCone.add(new THREE.Mesh(haloGeo, xrayHaloMat));

  const coreGeo = new THREE.ConeGeometry(0.52, coneLength * 0.96, 20, 1, true);
  coreGeo.rotateZ(Math.PI / 2);
  coreGeo.translate((coneLength * 0.96) / 2, 0, 0);
  xrayCone.add(new THREE.Mesh(coreGeo, xrayCoreMat));

  group.add(xrayCone);

  return {
    group,
    wheels,
    irisRing,
    lensGlow,
    flashLamp,
    xrayCone,
    xrayCoreMat,
    xrayHaloMat,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export interface GlassGuardBoothRig {
  group: THREE.Group;
  beaconGroup: THREE.Group;
  beaconMat: THREE.MeshStandardMaterial;
  callTraceBeam: THREE.Mesh;
  callTraceMat: THREE.MeshBasicMaterial;
  spotlightTargetRing: THREE.Mesh;
  dispose: () => void;
}

export function buildGlassGuardBooth(
  palette: VaultPbrPalette,
  textures: VaultPbrTextures,
  options: { elevationY?: number; scale?: number } = {}
): GlassGuardBoothRig {
  const { elevationY = 2.35, scale = 1 } = options;
  const group = new THREE.Group();
  group.scale.setScalar(scale);
  const disposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  // Steel I-Beam Gantry Stanchions Supporting the Elevated Booth
  for (const sx of [-1.7, 1.7]) {
    for (const sz of [-0.72, 0.72]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, elevationY, 0.14),
        palette.darkSteelMat
      );
      col.position.set(sx, elevationY / 2, sz);
      group.add(col);

      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.08, 0.28),
        palette.brushedBrassMat
      );
      foot.position.set(sx, 0.04, sz);
      group.add(foot);
    }
  }

  // Elevated Gantry Deck & Safety Railings
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 0.18, 1.95),
    palette.darkSteelMat
  );
  deck.position.y = elevationY;
  deck.castShadow = true;
  group.add(deck);

  const deckBrassTrim = new THREE.Mesh(
    new THREE.BoxGeometry(4.06, 0.06, 2.02),
    palette.brushedBrassMat
  );
  deckBrassTrim.position.y = elevationY - 0.08;
  group.add(deckBrassTrim);

  // Multi-Pane Glass Observation Cabin
  const cabinY = elevationY + 1.05;
  const cabinW = 3.4;
  const cabinH = 1.9;
  const cabinD = 1.5;

  const glassPaneFront = new THREE.Mesh(
    new THREE.BoxGeometry(cabinW, cabinH, 0.06),
    palette.frostedGlassMat
  );
  glassPaneFront.position.set(0, cabinY, cabinD / 2);
  group.add(glassPaneFront);

  for (const sx of [-cabinW / 2, cabinW / 2]) {
    const sideGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, cabinH, cabinD),
      palette.frostedGlassMat
    );
    sideGlass.position.set(sx, cabinY, 0);
    group.add(sideGlass);
  }

  // Dark Steel Corner & Center Mullions
  for (const mx of [-cabinW / 2, -0.58, 0.58, cabinW / 2]) {
    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, cabinH + 0.06, 0.09),
      palette.darkSteelMat
    );
    mullion.position.set(mx, cabinY, cabinD / 2 + 0.02);
    group.add(mullion);
  }

  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(cabinW + 0.1, cabinH, 0.12),
    palette.darkSteelMat
  );
  backPanel.position.set(0, cabinY, -cabinD / 2);
  group.add(backPanel);

  // Sloped Visor Roof & Fascia Plaque
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 0.18, 1.85),
    palette.darkSteelMat
  );
  roof.position.set(0, elevationY + cabinH + 0.14, 0.08);
  group.add(roof);

  const roofPlaque = createPlaqueCanvasMesh(
    'SYSMON EID 10 · GUARD BOOTH',
    'KERNEL PROCESSACCESS · CALLTRACE MONITOR',
    3.15,
    0.36,
    '#A855F7',
    '#140826'
  );
  roofPlaque.mesh.position.set(0, elevationY + cabinH + 0.14, 1.02);
  group.add(roofPlaque.mesh);
  disposables.push(roofPlaque.texture);

  // Interior Curved SIEM Console Desk & Glowing Sysmon EID 10 Display
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.55, 0.56),
    palette.slateAisleMat
  );
  desk.position.set(0, elevationY + 0.36, 0.18);
  group.add(desk);

  const siemMat = new THREE.MeshStandardMaterial({
    map: textures.siemBoothScreenMap,
    emissive: 0xa855f7,
    emissiveMap: textures.siemBoothScreenMap,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.1,
  });
  disposables.push(siemMat);

  const monitor = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 1.24), siemMat);
  monitor.position.set(0, elevationY + 1.18, -0.35);
  group.add(monitor);

  // Roof-Mounted Rotating Violet Alert Beacon
  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(0, elevationY + cabinH + 0.44, 0.15);

  const beaconBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.14, 16),
    palette.darkSteelMat
  );
  beaconBase.position.y = -0.12;
  beaconGroup.add(beaconBase);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.9,
    roughness: 0.15,
    metalness: 0.1,
  });
  disposables.push(beaconMat);

  const beaconDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.2, 0.28, 16),
    beaconMat
  );
  beaconGroup.add(beaconDome);

  const beaconRotator = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.14, 0.08),
    palette.warmLampMat
  );
  beaconGroup.add(beaconRotator);
  group.add(beaconGroup);

  // Violet CallTrace Spotlight Beam (positioned & oriented per scene!)
  const callTraceMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  disposables.push(callTraceMat);

  const beamGeo = new THREE.CylinderGeometry(0.14, 1.05, 1.0, 20, 1, true);
  beamGeo.translate(0, -0.5, 0);
  const callTraceBeam = new THREE.Mesh(beamGeo, callTraceMat);
  callTraceBeam.position.set(0, elevationY + 0.1, 0.72);
  group.add(callTraceBeam);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc084fc,
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide,
  });
  disposables.push(ringMat);
  const spotlightTargetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.82, 1.06, 32),
    ringMat
  );
  spotlightTargetRing.rotation.x = -Math.PI / 2;
  spotlightTargetRing.position.set(0, 0.04, 2.2);
  group.add(spotlightTargetRing);

  return {
    group,
    beaconGroup,
    beaconMat,
    callTraceBeam,
    callTraceMat,
    spotlightTargetRing,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export interface MahoganyDeskRig {
  group: THREE.Group;
  lidPivot: THREE.Group;
  badgeGroup: THREE.Group;
  badgeGlowMat: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function buildMahoganyDesk(
  palette: VaultPbrPalette,
  options: { scale?: number; plaqueText?: string; plaqueSub?: string } = {}
): MahoganyDeskRig {
  const {
    scale = 1,
    plaqueText = 'ADMIN DESK · SeDebugPrivilege',
    plaqueSub = 'CORP\\adm_jchen · cmd.exe (PID 4920)',
  } = options;
  const group = new THREE.Group();
  group.scale.setScalar(scale);
  const disposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  addContactShadow(group, palette, 3.2, 1.9, 0, 0);

  // Executive Desk Pedestals & Center Modesty Panel
  for (const px of [-1.02, 1.02]) {
    const ped = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 1.08, 1.18),
      palette.mahoganyMat
    );
    ped.position.set(px, 0.54, 0);
    ped.castShadow = true;
    group.add(ped);

    for (const dy of [0.3, 0.64, 0.94]) {
      const pull = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.04, 0.05),
        palette.brushedBrassMat
      );
      pull.position.set(px, dy, 0.61);
      group.add(pull);
    }
  }

  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.94, 0.14),
    palette.mahoganyMat
  );
  frontPanel.position.set(0, 0.54, 0.45);
  group.add(frontPanel);

  // Beveled Tabletop & Dark Velvet Blotter
  const topSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.14, 1.38),
    palette.mahoganyMat
  );
  topSlab.position.y = 1.14;
  topSlab.castShadow = true;
  group.add(topSlab);

  const brassEdge = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.04, 1.42),
    palette.brushedBrassMat
  );
  brassEdge.position.y = 1.14;
  group.add(brassEdge);

  const blotter = new THREE.Mesh(
    new THREE.BoxGeometry(1.64, 0.03, 0.88),
    palette.velvetMat
  );
  blotter.position.set(0, 1.22, 0.04);
  group.add(blotter);

  // Velvet Presentation Tray & Hinged Glass Hood
  const trayBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.12, 0.82),
    palette.mahoganyMat
  );
  trayBase.position.set(0, 1.28, 0.04);
  group.add(trayBase);

  const trayVelvet = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.04, 0.72),
    palette.velvetMat
  );
  trayVelvet.position.set(0, 1.35, 0.04);
  group.add(trayVelvet);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 1.36, -0.36);

  const lidGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.34, 0.76),
    palette.frostedGlassMat
  );
  lidGlass.position.set(0, 0.18, 0.38);
  lidPivot.add(lidGlass);

  const lidRim = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.05, 0.8),
    palette.brushedBrassMat
  );
  lidRim.position.set(0, 0.35, 0.38);
  lidPivot.add(lidRim);
  group.add(lidPivot);

  // Detailed Multi-Layered Hexagonal Golden Inspector Badge
  const badgeGroup = new THREE.Group();
  badgeGroup.position.set(0, 1.56, 0.04);

  const badgeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.65,
    roughness: 0.18,
    metalness: 0.92,
  });
  disposables.push(badgeGlowMat);

  const hexBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.09, 6),
    badgeGlowMat
  );
  hexBody.rotation.x = Math.PI / 2;
  badgeGroup.add(hexBody);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.032, 10, 24),
    palette.brushedBrassMat
  );
  innerRing.position.z = 0.05;
  badgeGroup.add(innerRing);

  const enamelDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.05, 24),
    palette.crimsonGlowMat
  );
  enamelDisc.rotation.x = Math.PI / 2;
  enamelDisc.position.z = 0.03;
  badgeGroup.add(enamelDisc);

  const starCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11, 0),
    badgeGlowMat
  );
  starCore.scale.set(1, 1, 0.45);
  starCore.position.z = 0.075;
  badgeGroup.add(starCore);

  group.add(badgeGroup);

  // Front Desk Brass Nameplate
  const plaque = createPlaqueCanvasMesh(
    plaqueText,
    plaqueSub,
    2.2,
    0.42,
    '#F59E0B',
    '#0E172A'
  );
  plaque.mesh.position.set(0, 0.68, 0.56);
  group.add(plaque.mesh);
  disposables.push(plaque.texture);

  return {
    group,
    lidPivot,
    badgeGroup,
    badgeGlowMat,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export interface PackingTableRig {
  group: THREE.Group;
  negativeGroup: THREE.Group;
  envelopeGroup: THREE.Group;
  envelopeFlap: THREE.Group;
  dispose: () => void;
}

export function buildPackingTableAndEnvelope(
  palette: VaultPbrPalette,
  textures: VaultPbrTextures,
  options: { scale?: number } = {}
): PackingTableRig {
  const { scale = 1 } = options;
  const group = new THREE.Group();
  group.scale.setScalar(scale);
  const disposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  addContactShadow(group, palette, 2.6, 1.5, 0, 0);

  // Corridor Mahogany Packing Table
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.1, 1.24),
    palette.mahoganyMat
  );
  top.position.y = 1.04;
  top.castShadow = true;
  group.add(top);

  const matPad = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 0.025, 1.02),
    palette.slateAisleMat
  );
  matPad.position.y = 1.1;
  group.add(matPad);

  for (const lx of [-1.02, 1.02]) {
    for (const lz of [-0.48, 0.48]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.042, 1.0, 10),
        palette.mahoganyMat
      );
      leg.position.set(lx, 0.5, lz);
      group.add(leg);

      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, 0.1, 10),
        palette.brushedBrassMat
      );
      foot.position.set(lx, 0.05, lz);
      group.add(foot);
    }
  }

  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.06, 0.92),
    palette.mahoganyMat
  );
  shelf.position.y = 0.34;
  group.add(shelf);

  // Instant White-Bordered X-Ray Photo Negative (MDMP 4D 44 4D 50 93 A7)
  const negativeGroup = new THREE.Group();
  negativeGroup.position.set(0.42, 1.17, 0.04);

  const negMat = new THREE.MeshStandardMaterial({
    map: textures.xrayNegativeMap,
    emissive: 0xf43f5e,
    emissiveMap: textures.xrayNegativeMap,
    emissiveIntensity: 0.28,
    roughness: 0.25,
    metalness: 0.05,
  });
  disposables.push(negMat);

  const negCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.03, 0.76),
    negMat
  );
  negativeGroup.add(negCard);
  group.add(negativeGroup);

  // Unlabeled Brown Kraft Courier Sleeve
  const envelopeGroup = new THREE.Group();
  envelopeGroup.position.set(-0.48, 1.15, 0.04);

  const envBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.055, 0.84),
    palette.kraftPaperMat
  );
  envelopeGroup.add(envBody);

  // Hinged Envelope Flap
  const envelopeFlap = new THREE.Group();
  envelopeFlap.position.set(0.48, 0.03, 0);
  const flapMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.02, 0.82),
    palette.kraftPaperMat
  );
  flapMesh.position.set(-0.16, 0, 0);
  envelopeFlap.add(flapMesh);
  envelopeGroup.add(envelopeFlap);

  // Brass String-Tie Clasp Button
  const clasp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.03, 12),
    palette.brushedBrassMat
  );
  clasp.position.set(-0.08, 0.04, 0);
  envelopeGroup.add(clasp);

  group.add(envelopeGroup);

  // Front Packing Table Plaque
  const plaque = createPlaqueCanvasMesh(
    'DEBUG.DMP · 4D 44 4D 50',
    '48.2 MB MDMP · SYSMON EID 11',
    1.88,
    0.34,
    '#F43F5E',
    '#140A16'
  );
  plaque.mesh.position.set(0, 0.74, 0.56);
  group.add(plaque.mesh);
  disposables.push(plaque.texture);

  return {
    group,
    negativeGroup,
    envelopeGroup,
    envelopeFlap,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export function buildInsiderFigure(palette: VaultPbrPalette): THREE.Group {
  const fig = new THREE.Group();
  addContactShadow(fig, palette, 1.1, 0.9, 0, 0);

  for (const lx of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.07, 0.82, 10),
      palette.darkSuitMat
    );
    leg.position.set(lx, 0.44, 0);
    fig.add(leg);

    const shoe = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.09, 0.24),
      palette.darkSteelMat
    );
    shoe.position.set(lx, 0.045, 0.04);
    fig.add(shoe);
  }

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.19, 0.68, 12),
    palette.darkSuitMat
  );
  torso.position.y = 1.18;
  torso.castShadow = true;
  fig.add(torso);

  const collar = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.26, 0.22),
    palette.warmLampMat
  );
  collar.position.set(0, 1.38, 0.14);
  fig.add(collar);

  // Glowing Golden Inspector Badge Lanyard on Chest
  const lapelBadge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.03, 6),
    palette.goldGlowMat
  );
  lapelBadge.rotation.x = Math.PI / 2;
  lapelBadge.position.set(0.12, 1.3, 0.22);
  fig.add(lapelBadge);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 14, 12),
    palette.skinMat
  );
  head.position.y = 1.72;
  head.castShadow = true;
  fig.add(head);

  for (const ax of [-0.28, 0.28]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.055, 0.58, 10),
      palette.darkSuitMat
    );
    arm.position.set(ax, 1.16, 0.06);
    arm.rotation.z = ax < 0 ? 0.18 : -0.18;
    arm.rotation.x = -0.22;
    fig.add(arm);
  }

  return fig;
}

export function aimSpotlightBeam(
  beam: THREE.Mesh,
  originWorld: THREE.Vector3,
  targetWorld: THREE.Vector3
): void {
  const dir = new THREE.Vector3().subVectors(targetWorld, originWorld);
  const len = Math.max(0.25, dir.length());
  beam.position.copy(originWorld);
  beam.scale.set(1, len, 1);
  const down = new THREE.Vector3(0, -1, 0);
  beam.quaternion.setFromUnitVectors(down, dir.clone().normalize());
}

export function disposeStepScene(
  root: THREE.Object3D,
  textures?: VaultPbrTextures,
  palette?: VaultPbrPalette
): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
    }
  });
  palette?.dispose();
  textures?.dispose();
}
