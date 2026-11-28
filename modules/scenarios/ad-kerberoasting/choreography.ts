export type KerbCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export interface KerbStoryAct {
  id: number;
  startNorm: number;
  endNorm: number;
  label: string;
}

export const KERB_TIMELINE_DURATION_SEC = 45;

export const KERB_STORY_ACTS: readonly KerbStoryAct[] = [
  { id: 1, startNorm: 0.0, endNorm: 0.2, label: 'Act 1 · Bellboard SPN Scan' },
  { id: 2, startNorm: 0.2, endNorm: 0.4, label: 'Act 2 · Bronze RC4 Voucher' },
  { id: 3, startNorm: 0.4, endNorm: 0.6, label: 'Act 3 · Basement Safecracker' },
  { id: 4, startNorm: 0.6, endNorm: 0.8, label: 'Act 4 · Master Keycard Pivot' },
  { id: 5, startNorm: 0.8, endNorm: 1.0, label: 'Act 5 · Lobby Audit & AES Shield' },
];

export interface KerbChoreographyFrame {
  actIndex: number;
  guestWalkToBoard: number;
  bellboardGlow: number;
  bellboardScanY: number;
  guestWalkToDesk: number;
  tubePacketProgress: number;
  stampArmStrike: number;
  voucherIssued: number;
  cutawayOpen: number;
  tumblerSpin: number;
  keycardPivot: number;
  doorBreachOpen: number;
  auditLanternBeam: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smooth(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  const x = clamp01((t - start) / (end - start));
  return x * x * (3 - 2 * x);
}

export function evaluateKerbChoreography(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbChoreographyFrame {
  const t = clamp01(tNormRaw);
  const actIndex = KERB_STORY_ACTS.findIndex((a) => t >= a.startNorm && t < a.endNorm);
  const resolvedAct = actIndex === -1 ? KERB_STORY_ACTS.length - 1 : actIndex;

  // Act 1 (0.00 - 0.20): Guest walks up to mahogany VIP bellboard and scans private suite plaques
  const guestWalkToBoard = smooth(t, 0.01, 0.09);
  const bellboardGlow = smooth(t, 0.05, 0.18);
  const bellboardScanY = smooth(t, 0.06, 0.19);

  // Act 2 (0.20 - 0.40): Guest steps to concierge pneumatic station, fires brass capsule, press stamps soft-bronze voucher
  const guestWalkToDesk = smooth(t, 0.19, 0.26);
  const tubePacketProgress = smooth(t, 0.22, 0.31);
  const stampDown = smooth(t, 0.30, 0.34);
  const stampUp = smooth(t, 0.34, 0.38);
  const stampArmStrike = clamp01(stampDown - stampUp * 0.92);
  const voucherIssued = smooth(t, 0.32, 0.40);

  // Act 3 (0.40 - 0.60): Cutaway basement workshop opens; three brass tumblers spin relentlessly until seal fractures
  const autoCutaway = smooth(t, 0.39, 0.46);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  const tumblerSpin = smooth(t, 0.42, 0.59);

  // Act 4 (0.60 - 0.80): Golden master keycard rises & glides upstairs to open the restricted finance suite door
  const keycardPivot = smooth(t, 0.60, 0.76);
  const doorBreachOpen = smooth(t, 0.71, 0.80) * (1 - smooth(t, 0.83, 0.90));

  // Act 5 (0.80 - 1.00): Lobby security auditors activate emerald verification beam & lower armored AES-256 gMSA shield
  const auditLanternBeam = smooth(t, 0.81, 0.96);

  return {
    actIndex: resolvedAct,
    guestWalkToBoard,
    bellboardGlow,
    bellboardScanY,
    guestWalkToDesk,
    tubePacketProgress,
    stampArmStrike,
    voucherIssued,
    cutawayOpen,
    tumblerSpin,
    keycardPivot,
    doorBreachOpen,
    auditLanternBeam,
  };
}

export const KERB_STEP_DURATION_SEC = 24;

export interface KerbStep1Frame {
  phaseIndex: number;
  badgeApproach: number;
  ldapScanSweep: number;
  targetHighlight: number;
  canaryAuditPulse: number;
  cutawayOpen: number;
}

export function evaluateKerbStep1State(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbStep1Frame {
  const t = clamp01(tNormRaw);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const badgeApproach = smooth(t, 0.03, 0.30);
  const ldapScanSweep = smooth(t, 0.26, 0.66);
  const targetHighlight = smooth(t, 0.36, 0.65);
  const canaryAuditPulse = smooth(t, 0.68, 0.94);
  const autoCut = smooth(t, 0.28, 0.42);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    badgeApproach,
    ldapScanSweep,
    targetHighlight,
    canaryAuditPulse,
    cutawayOpen,
  };
}

export interface KerbStep2Frame {
  phaseIndex: number;
  capsuleTravel: number;
  stampStrike: number;
  voucherSlide: number;
  eid4769Flash: number;
  cutawayOpen: number;
}

export function evaluateKerbStep2State(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbStep2Frame {
  const t = clamp01(tNormRaw);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const capsuleTravel = smooth(t, 0.04, 0.33);
  const stampDown = smooth(t, 0.36, 0.50);
  const stampUp = smooth(t, 0.54, 0.66);
  const stampStrike = clamp01(stampDown - stampUp * 0.85);
  const voucherSlide = smooth(t, 0.48, 0.78);
  const eid4769Flash = smooth(t, 0.67, 0.94);
  const autoCut = smooth(t, 0.32, 0.46);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    capsuleTravel,
    stampStrike,
    voucherSlide,
    eid4769Flash,
    cutawayOpen,
  };
}

export interface KerbStep3Frame {
  phaseIndex: number;
  voucherLoad: number;
  tumblerRpm: number;
  sealFracture: number;
  keycardRise: number;
  cutawayOpen: number;
}

export function evaluateKerbStep3State(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbStep3Frame {
  const t = clamp01(tNormRaw);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const voucherLoad = smooth(t, 0.04, 0.30);
  const tumblerRpm = smooth(t, 0.28, 0.66);
  const sealFracture = smooth(t, 0.54, 0.74);
  const keycardRise = smooth(t, 0.66, 0.94);
  const autoCut = smooth(t, 0.14, 0.28);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    voucherLoad,
    tumblerRpm,
    sealFracture,
    keycardRise,
    cutawayOpen,
  };
}

export interface KerbStep4Frame {
  phaseIndex: number;
  keycardGlide: number;
  doorBreach: number;
  serviceInstall: number;
  emeraldShieldDrop: number;
  cutawayOpen: number;
}

export function evaluateKerbStep4State(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbStep4Frame {
  const t = clamp01(tNormRaw);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const keycardGlide = smooth(t, 0.04, 0.35);
  const doorBreach = smooth(t, 0.34, 0.62);
  const serviceInstall = smooth(t, 0.48, 0.68);
  const emeraldShieldDrop = smooth(t, 0.68, 0.94);
  const autoCut = smooth(t, 0.30, 0.44);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    keycardGlide,
    doorBreach,
    serviceInstall,
    emeraldShieldDrop,
    cutawayOpen,
  };
}

export interface KerbMemoryDiffFrame {
  phaseIndex: number;
  rc4CrackIntensity: number;
  auditSweepProgress: number;
  aesVaultPulse: number;
  cutawayOpen: number;
}

export function evaluateKerbMemoryDiffState(
  tNormRaw: number,
  cutawayMode: KerbCutawayMode = 'AUTO'
): KerbMemoryDiffFrame {
  const t = clamp01(tNormRaw);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const rc4CrackIntensity = smooth(t, 0.04, 0.34);
  const auditSweepProgress = smooth(t, 0.30, 0.72);
  const aesVaultPulse = smooth(t, 0.66, 0.95);
  const autoCut = smooth(t, 0.12, 0.26);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    rc4CrackIntensity,
    auditSweepProgress,
    aesVaultPulse,
    cutawayOpen,
  };
}
