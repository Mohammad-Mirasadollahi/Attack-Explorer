import type { Section3DDescriptor, Section3DKey } from './section-3d-registry';

/**
 * Bespoke 3D stage descriptors for #020 MalwareMustDie MMD-072-2026 ARTEX
 * (`mmd-072-2026-artex-multi-agent-detection`).
 * All Story copy (`storyCue`, `callout.title`, `storyMapping.storyTerm`, `phase.storyExcerpt`)
 * uses strictly plain physical nouns with zero technical jargon.
 */
export const ARTEX_SECTION_SCENES: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'briefing',
    sceneKind: 'artex-dispatch-briefing',
    stageBadge: '3D STORY · FULL 5-ACT FILM',
    mitreId: 'T1595.003 / T1098.001 / T1505.003 / T1071.001',
    title: 'Automated Dispatch Exchange — Scout Drones, Vault Arm, Basement Hatch & 8-Gate Tower',
    storyCue:
      'Inside a slate-and-brass telegraph exchange, clockwork scout drones launch along the dispatch rail to spin a rapid keycard dialer, a self-correcting brass arm opens a jammed executive vault while a contractor badge stamps spare master keys, a marked brass relay pops from beneath the floorboards, and an eight-gate sorting tower locks onto the unmistakable chain.',
    technicalCue:
      'ARTEX LLM multi-agent runner chains B1–B3 source-map/SSO recon and ~1s sprays, B4 28–80s ARM self-correction and B6 internal-IPv6 vendor SP Global Admin escalation, B5/B7–B10 webshells/artx5v/CI-CD pivots, and MMD-072-2026 G1–G8 T1–T4 correlation across 7 formats.',
    storyMappings: [
      {
        storyTerm: 'Clockwork Scout Drones & Revolving Keycard Dialer',
        technicalTerm: 'ARTEX B1–B3 Recon (.js.map -> OpenAPI -> >=60 SSO) & ~1s Spray',
        tone: 'amber',
      },
      {
        storyTerm: 'Self-Correcting Brass Vault Arm',
        technicalTerm: 'Rule B4 Agentic Cloud Retry (ARM 4xx -> 28–80s Fixed api-version)',
        tone: 'amber',
      },
      {
        storyTerm: 'Inner Glass Corridor & Contractor Master Badge',
        technicalTerm: 'Rule B6 Storm-0940 Vendor SP -> Global Admin (Internal IPv6) + 2028 Secret',
        tone: 'rose',
      },
      {
        storyTerm: 'Hidden Basement Relay Hatch & Crawlspace',
        technicalTerm: 'Rules B5 & B7–B10 (zzartx01.php, ProgramData\\artx5v, K8s hostPath)',
        tone: 'rose',
      },
      {
        storyTerm: 'Rooftop Courier Signal Mast',
        technicalTerm: 'Tier T3 LLM Gateway & OAST Callbacks (xcai.pro, *.oast.me, webhook.site)',
        tone: 'sky',
      },
      {
        storyTerm: 'Eight-Gate Brass Inspection Sorting Tower',
        technicalTerm: 'MMD-072-2026 G1–G8 Pipeline (T3 + T2 -> T1) · Zeek/KQL/Sigma/osquery/YARA',
        tone: 'emerald',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#10b981',
    durationSec: 45,
    callouts: [
      {
        id: 'dialer-swarm',
        tag: 'MACHINE-SPEED SWARM',
        title: 'Revolving Keycard Dialer',
        subtitle: 'B1–B3 · ~1s Spray & 60+ SSO Routes',
        tone: 'amber',
      },
      {
        id: 'eight-gate-tower',
        tag: 'BEHAVIOR-FIRST LOCK',
        title: 'Eight-Gate Sorting Tower',
        subtitle: 'MMD-072-2026 · T3 + T2 -> T1',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Scout Swarm',
        stageTag: 'ACT 1 · RECON & SPRAY',
        title: 'Clockwork Scout Drones Sweep Blueprints & Spin the Keycard Dialer',
        storyExcerpt:
          'Brass scout drones skim across the lobby racks and spin a rapid keycard wheel clicking once every second across staff lockers.',
        technicalParallel:
          'ARTEX chains .js.map -> OpenAPI -> unseen admin APIs (B1), >=60 SSO routes/120s (B2), and ~1s rotating sprays (B3).',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 9,
      },
      {
        id: 2,
        shortLabel: '2. Vault Arm',
        stageTag: 'ACT 2 · CLOUD ESCALATION',
        title: 'Self-Correcting Brass Arm & Contractor Badge Open the Executive Vault',
        storyExcerpt:
          'After a short pause to read a red rejection slip, the mechanical arm adjusts its grip and opens the safe while a contractor pass prints master keys.',
        technicalParallel:
          'B4 self-corrects Azure ARM 4xx in 28–80s; B6 vendor SP grants Global Admin from internal IPv6 and mints 2028 secrets.',
        accentHex: '#f43f5e',
        startSec: 9,
        endSec: 18,
      },
      {
        id: 3,
        shortLabel: '3. Floor Hatch',
        stageTag: 'ACT 3 · FOOTHOLD & PIVOT',
        title: 'Marked Brass Relay Drops Through the Basement Floorboard Hatch',
        storyExcerpt:
          'A hidden floorboard swings up to reveal a glowing crimson relay box copying ledgers and tunneling into the workshop annex.',
        technicalParallel:
          'B5 writes zzartx01.php (?k=x9f3c2b7e) and C:\\ProgramData\\artx5v\\ staging while B7–B10 pivot via CI/CD and K8s hostPath.',
        accentHex: '#a855f7',
        startSec: 18,
        endSec: 27,
      },
      {
        id: 4,
        shortLabel: '4. Courier Mast',
        stageTag: 'ACT 4 · T3 CORROBORATION',
        title: 'Rooftop Signal Flashes Corroborate the Automated Dispatch Rhythm',
        storyExcerpt:
          'Even after every drone nameplate is painted over, periodic flashes from the rooftop courier mast match the floor activity.',
        technicalParallel:
          'Zeek DNS/SNI logs Tier T3 egress to xcai.pro, artex[.]lol, webhook.site, and *.oast.me alongside T2 behaviors.',
        accentHex: '#38bdf8',
        startSec: 27,
        endSec: 36,
      },
      {
        id: 5,
        shortLabel: '5. 8-Gate Lock',
        stageTag: 'ACT 5 · CONTAINMENT',
        title: 'Eight-Gate Brass Sorting Tower Snaps Confirmed Crimson Shutters',
        storyExcerpt:
          'All eight inspection arches light in sequence, holding noisy envelopes aside while slamming crimson shutters over the verified chain.',
        technicalParallel:
          'MMD-072-2026 G1–G8 auto-escalates T3 + T2 -> T1 across Zeek, Sentinel KQL, Sigma, Suricata, osquery, YARA, and STIX 2.1.',
        accentHex: '#10b981',
        startSec: 36,
        endSec: 45,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.4, 5.4, 16.8], target: [0.25, 2.05, 0.3] },
      { id: 'VIEW_A', label: 'Scout & Dialer', position: [-5.6, 4.2, 9.2], target: [-5.8, 2.0, 0.65] },
      { id: 'VIEW_B', label: 'Vault & Hatch', position: [0.5, 4.3, 8.8], target: [0.4, 1.9, 0.7] },
      { id: 'VIEW_C', label: '8-Gate Tower', position: [6.2, 4.4, 9.2], target: [5.8, 2.2, 0.35] },
    ],
  },

  'step-1': {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'step-1',
    sceneKind: 'artex-step1-swarm',
    stageBadge: 'STEP #1 · SCOUT SWARM & REVOLVING DIALER',
    mitreId: 'T1595.003',
    title: 'Clockwork Scout Drones Strip Blueprint Racks & Spin the Keycard Dialer',
    storyCue:
      'Twin brass scout drones glide from the left blueprint scroll rack across the revolving keycard dialer toward the employee door bank. As the brass wheel accelerates, amber and crimson door lamps flash in steady one-second rhythm across rows of staff lockers.',
    technicalCue:
      'ARTEX orchestrator (ports 8787/5435) executes B1 (.js.map -> OpenAPI -> unseen admin APIs), B2 (>=60 SSO routes in 120s, alg:none JWT), and B3 (~1s-cadence rotating spray calibrated on Storm-0940 ~2,900 failures/min).',
    storyMappings: [
      {
        storyTerm: 'Public Blueprint Scroll Rack',
        technicalTerm: 'Exposed *.js.map, env.js, config.json & swagger/openapi Specs (B1)',
        tone: 'amber',
      },
      {
        storyTerm: 'Clockwork Scout Drone Pair',
        technicalTerm: 'ARTEX Autonomous Recon & Auth-Probing Sub-Agents',
        tone: 'amber',
      },
      {
        storyTerm: 'Revolving Brass Keycard Wheel',
        technicalTerm: 'Rule B3 ~1-Second Distributed Password Spray Rotating UAs/IPs',
        tone: 'rose',
      },
      {
        storyTerm: 'Flashing Employee Locker Bank',
        technicalTerm: 'Rule B2 >=60 SSO Routes/120s & Storm-0940 (>151k Failed Logons)',
        tone: 'sky',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'blueprint-rack',
        tag: 'RULE B1 RECON',
        title: 'Blueprint Scroll Rack',
        subtitle: '.js.map -> OpenAPI -> Admin API',
        tone: 'amber',
      },
      {
        id: 'keycard-dialer',
        tag: 'RULES B2 & B3',
        title: 'Revolving Keycard Dialer',
        subtitle: '~1s Cadence · ~2,900 Failures/min',
        tone: 'rose',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Blueprint Sweep',
        stageTag: 'STEP 01 · RULE B1',
        title: 'Scout Drones Extract Unlisted Backroom Doors From Public Scrolls',
        storyExcerpt:
          'Hovering brass drones inspect unguarded paper rolls on the left rack to map quiet backroom entrances.',
        technicalParallel:
          'ARTEX fetches *.js.map / config.json -> swagger/openapi -> undocumented /api/v2/internal/admin routes.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Rapid Turnstiles',
        stageTag: 'STEP 01 · RULE B2',
        title: 'Revolving Brass Wheel Accelerates Across Dozens of Entrance Locks',
        storyExcerpt:
          'The central brass keycard wheel picks up speed, rattling sixty turnstiles in rapid sequence with counterfeit passes.',
        technicalParallel:
          'Rule B2 detects >=60 distinct SSO/OAuth route variants inside 120s, alg:none JWT tests, and ~25k enumeration.',
        accentHex: '#38bdf8',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Cadence Spray',
        stageTag: 'STEP 01 · RULE B3',
        title: 'Employee Locker Lamps Flash Crimson Under One-Second Spray Cadence',
        storyExcerpt:
          'Every locker lamp on the right flashes crimson as the spinning dialer tests rotating keys once per second.',
        technicalParallel:
          'Rule B3 flags ~1s distributed sprays (Storm-0940: 327 accounts, 8 orgs, >151k failures) via Zeek SumStats.',
        accentHex: '#f43f5e',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.8, 15.6], target: [0.0, 2.0, 0.35] },
      { id: 'VIEW_A', label: 'Blueprint Rack', position: [-5.6, 3.6, 8.2], target: [-4.3, 1.6, 0.55] },
      { id: 'VIEW_B', label: 'Keycard Dialer', position: [0.2, 3.6, 7.6], target: [0.15, 1.9, 0.45] },
      { id: 'VIEW_C', label: 'Locker Bank', position: [5.6, 3.6, 8.2], target: [4.4, 1.7, 0.45] },
    ],
  },

  'step-2': {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'step-2',
    sceneKind: 'artex-step2-vaultsp',
    stageBadge: 'STEP #2 · VAULT RETRY ARM & MASTER BADGE HUB',
    mitreId: 'T1098.001',
    title: 'Self-Correcting Brass Arm & Inner-Corridor Contractor Badge Mint Spare Vault Keys',
    storyCue:
      'On the left, an articulated brass arm meets a crimson rejection lamp on the safe, pauses to adjust its dial, and swings the vault door open. On the right, a trusted contractor badge glides inside an inner glass corridor, elevates itself to Chief Director, and dispenses three multi-year spare keys.',
    technicalCue:
      'Rule B4 tracks No-MFA SP -> ARM 4xx -> 28–80s LLM self-corrected api-version -> Key Vault read; Rule B6 captures Storm-0940 / ConnectWise vendor SP granting itself Global Admin across ~50 tenants from internal IPv6 and minting 2028 secrets via Python-urllib/3.12.',
    storyMappings: [
      {
        storyTerm: 'Articulated Brass Retry Arm',
        technicalTerm: 'Rule B4 LLM Error-Correction Loop (ARM 4xx -> 28–80s Fixed Retry)',
        tone: 'amber',
      },
      {
        storyTerm: 'Inner Glass Corridor Arch',
        technicalTerm: 'Microsoft-Internal Private IPv6 Origin Defeating IP Allow-Lists (B6)',
        tone: 'sky',
      },
      {
        storyTerm: 'Rising Contractor-to-Director Badge',
        technicalTerm: 'Compromised Vendor SP Assigning Self Global / Exchange Administrator',
        tone: 'rose',
      },
      {
        storyTerm: 'Multi-Year Spare Vault Keys',
        technicalTerm: 'Python-urllib/3.12 Adding 2028 Client Secrets & Sorted-GUID Graph Sweep',
        tone: 'rose',
      },
    ],
    accentHex: '#f43f5e',
    secondaryHex: '#f59e0b',
    durationSec: 24,
    callouts: [
      {
        id: 'vault-arm',
        tag: 'RULE B4 · 28-80s',
        title: 'Self-Correcting Vault Arm',
        subtitle: 'ARM 4xx -> Fixed api-version -> Key Vault',
        tone: 'amber',
      },
      {
        id: 'badge-hub',
        tag: 'RULE B6 · STORM-0940',
        title: 'Inner Glass Badge Hub',
        subtitle: 'Vendor SP Global Admin + 2028 Secret',
        tone: 'rose',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Arm Retry',
        stageTag: 'STEP 02 · RULE B4',
        title: 'Mechanical Brass Arm Recalibrates After Reading the Safe Rejection Lamp',
        storyExcerpt:
          'When the vault flashes red, the brass arm pauses briefly, adjusts its grip angle, and swings the safe door open smoothly.',
        technicalParallel:
          'No-MFA SP hits ARM 400 InvalidApiVersion, LLM corrects api-version in 28–80s, and reads Key Vault secrets.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Role Elevate',
        stageTag: 'STEP 02 · RULE B6',
        title: 'Contractor Badge Promotes Itself Inside the Inner Glass Corridor',
        storyExcerpt:
          'Moving quietly through an internal glass hallway bypassed by outdoor guards, the contractor pass elevates itself to Chief Director.',
        technicalParallel:
          'Compromised multi-tenant vendor SP assigns Global/Exchange Admin across ~50 tenants from internal MSFT IPv6.',
        accentHex: '#f43f5e',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Mint Keys',
        stageTag: 'STEP 02 · KQL JOIN',
        title: 'Dispenser Stamps Multi-Year Spare Vault Keys Caught by Role-Secret Audit',
        storyExcerpt:
          'Three long-term crimson spare keys slide out of the badge hub within minutes—exposed only when auditors link promotion and minting.',
        technicalParallel:
          'Python-urllib/3.12 adds 2028 client secrets; Sentinel KQL B6 joins role grants + secret adds IP-agnostically.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.9, 15.8], target: [0.0, 2.0, 0.35] },
      { id: 'VIEW_A', label: 'Vault Arm', position: [-4.6, 3.6, 8.0], target: [-3.4, 1.8, 0.45] },
      { id: 'VIEW_B', label: 'Badge Hub', position: [4.6, 3.6, 8.0], target: [3.25, 1.9, 0.45] },
      { id: 'VIEW_C', label: 'Audit Screen', position: [0.0, 4.5, 8.4], target: [0.0, 3.9, -2.5] },
    ],
  },

  'step-3': {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'step-3',
    sceneKind: 'artex-step3-hatch',
    stageBadge: 'STEP #3 · BASEMENT HATCH, CLOSET & CRAWLSPACE',
    mitreId: 'T1505.003',
    title: 'Hidden Floorboard Relay, Numbered Utility Closet & Maintenance Crawlspace Pivot',
    storyCue:
      'A hinged brass floorboard hatch swings up on the left to lift a glowing crimson relay box, the center utility closet opens to expose numbered staging toolkits, and a courier capsule speeds right through a bronze maintenance crawlspace into the factory workshop annex.',
    technicalCue:
      'Rule B5 drops prefixed webshells (^zzartx\\d+\\.php$, ?k=x9f3c2b7e, ### ARTX-AGENT), Windows hosts show Sophos-confirmed C:\\ProgramData\\artx5v\\ & MARKER123 alongside .claude/.codex ports 8787/5435, and Rules B7–B10 track CI/CD secret theft & Kubernetes hostPath/nsenter escapes.',
    storyMappings: [
      {
        storyTerm: 'Hinged Floorboard Hatch & Crimson Relay',
        technicalTerm: 'Rule B5 Prefixed Webshell (zzartx01.php, ### ARTX-AGENT, SQL INTO OUTFILE)',
        tone: 'rose',
      },
      {
        storyTerm: 'Utility Closet With Numbered Toolkits',
        technicalTerm: 'Sophos C:\\ProgramData\\artx5v\\ + MARKER123 & .claude/.codex (8787/5435)',
        tone: 'amber',
      },
      {
        storyTerm: 'Bronze Maintenance Crawlspace Tunnel',
        technicalTerm: 'nsenter Container Escape & Kubernetes hostPath Mount (Rule B8)',
        tone: 'rose',
      },
      {
        storyTerm: 'Factory Workshop Annex',
        technicalTerm: 'CI/CD sink-* Runner, Secret Encoding, GCP & GitLab->DB Pivot (B7, B9, B10)',
        tone: 'sky',
      },
    ],
    accentHex: '#a855f7',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'floor-hatch',
        tag: 'RULE B5 FOOTHOLD',
        title: 'Basement Relay Hatch',
        subtitle: 'zzartx01.php · ### ARTX-AGENT',
        tone: 'rose',
      },
      {
        id: 'workshop-annex',
        tag: 'RULES B7–B10 PIVOT',
        title: 'Maintenance Crawlspace',
        subtitle: 'sink-* Runner · K8s hostPath / nsenter',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Floor Hatch',
        stageTag: 'STEP 03 · RULE B5',
        title: 'Floorboard Hatch Lifts to Expose the Marked Brass Relay Box',
        storyExcerpt:
          'Beneath the main floor tiles, a hinged brass lid flips open so a compact crimson relay box can take root inside the lobby.',
        technicalParallel:
          'SQL INTO OUTFILE writes zzartx01.php (?k=x9f3c2b7e, ### ARTX-AGENT) and spawns qa_* / ArtexProbe accounts.',
        accentHex: '#f43f5e',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Utility Kits',
        stageTag: 'STEP 03 · HOST & OPS',
        title: 'Cutaway Utility Closet Reveals Numbered Staging Kits & Operator Bench',
        storyExcerpt:
          'Swinging open the steel utility closet exposes numbered staging boxes tucked beside the hidden dispatch bench.',
        technicalParallel:
          'YARA & osquery catch C:\\ProgramData\\artx5v\\i402_enum.ps1 (MARKER123) and .claude/.codex + ports 8787/5435.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Crawlspace',
        stageTag: 'STEP 03 · B7–B10',
        title: 'Courier Capsule Tunnels Through the Crawlspace Into the Workshop Annex',
        storyExcerpt:
          'A crimson capsule races through the bronze maintenance duct to ignite the workshop annex beacon on the right.',
        technicalParallel:
          'Rules B7–B10 cover CI/CD secret encoding, sink-* GitHub runners, Kubernetes hostPath/nsenter, GCP, and GitLab->DB.',
        accentHex: '#a855f7',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.85, 15.6], target: [0.1, 2.0, 0.4] },
      { id: 'VIEW_A', label: 'Relay Hatch', position: [-5.2, 3.6, 7.8], target: [-4.1, 1.2, 0.65] },
      { id: 'VIEW_B', label: 'Utility Closet', position: [0.2, 3.6, 7.6], target: [0.15, 1.6, 0.45] },
      { id: 'VIEW_C', label: 'Workshop Duct', position: [5.4, 3.6, 7.8], target: [4.35, 1.8, 0.45] },
    ],
  },

  'step-4': {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'step-4',
    sceneKind: 'artex-step4-eightgate',
    stageBadge: 'STEP #4 · EIGHT-GATE SORTING TOWER',
    mitreId: 'T1071.001',
    title: 'Eight-Gate Brass Sorting Tower Holds Noisy Envelopes & Locks Verified Chains',
    storyCue:
      'On the left, a lone generic envelope settles quietly into the amber holding bin. On the right, the rooftop courier dish pulses a signal beam into the eight-gate brass sorting tower, lighting all eight arches and snapping the crimson lockdown shutter across the hall.',
    technicalCue:
      'MalwareMustDie MMD-072-2026 enforces 8 gates (G1 Intake -> G8 90d IP decay / FP test): T4 strings stay in HOLD, while T3 LLM/OAST egress (xcai.pro, *.oast.me) + T2 behaviors (B1–B10) auto-escalate to Tier T1 across 7 detection formats.',
    storyMappings: [
      {
        storyTerm: 'Amber Holding Bin (Left)',
        technicalTerm: 'Gate G4/G5 Tier T4 Generic Strings (Enrich Only — Zero Standalone Page)',
        tone: 'amber',
      },
      {
        storyTerm: 'Rooftop Courier Signal Dish (Right)',
        technicalTerm: 'Tier T3 LLM Gateway & OAST Domains (xcai.pro, artex.lol, *.oast.me)',
        tone: 'sky',
      },
      {
        storyTerm: 'Eight Illuminated Inspection Arches',
        technicalTerm: 'MMD-072-2026 Gates G1–G8 (V1–V4 Validation, Class A–F, 90d IP Decay)',
        tone: 'emerald',
      },
      {
        storyTerm: 'Descending Crimson Lockdown Shutter',
        technicalTerm: 'Gate G7 Auto-Escalation (T3 + T2 -> T1) Across 7 Sensor Formats',
        tone: 'rose',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 't4-bin',
        tag: 'GATE G4 · NOISE CONTROL',
        title: 'Amber Holding Bin',
        subtitle: 'Tier T4 Generic Strings · No Page',
        tone: 'amber',
      },
      {
        id: 'eight-gates',
        tag: 'GATES G1–G8 · T1 LOCK',
        title: 'Eight-Gate Sorting Tower',
        subtitle: 'T3 + T2 -> T1 · 7 Detection Formats',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Hold Noise',
        stageTag: 'STEP 04 · GATES G1–G4',
        title: 'Lone Generic Envelopes Drop Quietly Into the Amber Holding Bin',
        storyExcerpt:
          'Ordinary unverified slips drop softly into the left observation bin without ringing false alarms across the exchange.',
        technicalParallel:
          'Gates G1–G4 validate sources (V1–V4), classify A–F, and route generic T4 keywords into enrichment-only HOLD.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Link Signal',
        stageTag: 'STEP 04 · GATES G5–G7',
        title: 'Rooftop Signal Beam Joins Floor Behaviors Inside the Sorting Tower',
        storyExcerpt:
          'When the rooftop courier dish flashes alongside floor intrusions, a crimson beam connects straight into the eight-gate arches.',
        technicalParallel:
          'Gate G7 correlates T3 egress (xcai.pro, webhook.site, *.oast.me) with T2 behaviors (B1–B10) to trigger escalation.',
        accentHex: '#38bdf8',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Lock Gates',
        stageTag: 'STEP 04 · GATE G8 & 7 FORMATS',
        title: 'Crimson Lockdown Shutter Drops Across All Seven Inspection Lines',
        storyExcerpt:
          'The emerald crown ignites and the crimson shutter locks down the sorting tower while expired route cards rotate off automatically.',
        technicalParallel:
          'T3 + T2 auto-escalates to T1 across Zeek, KQL, Sigma, Suricata, Snort, osquery, YARA, and STIX with 90d IP decay.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.95, 16.0], target: [0.1, 2.1, 0.35] },
      { id: 'VIEW_A', label: 'Holding Bin', position: [-5.4, 3.6, 7.8], target: [-4.65, 1.3, 0.55] },
      { id: 'VIEW_B', label: '8-Gate Tower', position: [0.2, 3.8, 7.6], target: [0.15, 2.1, 0.35] },
      { id: 'VIEW_C', label: 'Signal Mast', position: [5.6, 3.8, 7.8], target: [4.85, 2.2, 0.55] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
    sectionKey: 'memory-forensics',
    sceneKind: 'artex-memory-tierdiff',
    stageBadge: 'TELEMETRY DIFF · THREE-CHAMBER TRIAGE',
    mitreId: 'T1595.003 / T1098.001',
    title: 'Clean Operator Chamber vs. Held T4 Generic Noise & Correlated T1 Chain Lock',
    storyCue:
      'An overhead brass scanner glides across three glass display chambers: a steady emerald crystal for normal human work on the left, a held amber crystal for noisy generic slips in the center, and a blazing crimson core on the right where multiple verified intrusion gears interlock.',
    technicalCue:
      'Compares clean human-paced baseline traffic (0x10000B000) against held Tier T4 generic strings (0x20000T400, zero standalone page) and confirmed Tier T1 multi-signal behavioral locks (0x30000T100: B1–B6 + T3 xcai.pro + zzartx01.php).',
    storyMappings: [
      {
        storyTerm: 'Steady Emerald Crystal Chamber (Left)',
        technicalTerm: 'Clean Baseline: Human-Paced Known APIs & MFA-Verified Admin',
        tone: 'emerald',
      },
      {
        storyTerm: 'Held Amber Crystal Chamber (Center)',
        technicalTerm: 'Uncorrelated Tier T4 Generic Strings (HOLD / Enrich Only — No Page)',
        tone: 'amber',
      },
      {
        storyTerm: 'Blazing Crimson Interlocked Core (Right)',
        technicalTerm: 'Correlated Tier T1 Lock (B1–B6 Behavioral Chain + T3 Egress + B5 Shell)',
        tone: 'rose',
      },
      {
        storyTerm: 'Overhead Brass Optical Scanner',
        technicalTerm: 'MMD-072-2026 Gate G4/G5/G7 Multi-Sensor Correlation Engine',
        tone: 'sky',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 't4-chamber',
        tag: 'ENRICH ONLY · NO FATIGUE',
        title: 'Held Amber Chamber',
        subtitle: 'Tier T4 Generic Noise · Gate G4 HOLD',
        tone: 'amber',
      },
      {
        id: 't1-chamber',
        tag: 'CONFIRMED INCIDENT',
        title: 'Crimson Interlocked Core',
        subtitle: 'Tier T1 · B1–B6 + T3 Multi-Signal Lock',
        tone: 'rose',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Clean Work',
        stageTag: 'DIFF · BASELINE',
        title: 'Left Glass Chamber Confirms Steady Human-Paced Baseline Operations',
        storyExcerpt:
          'Under the emerald scanner beam, the left crystal rotates evenly with zero rogue badge prints or rapid keycard wheels.',
        technicalParallel:
          'Normal enterprise baseline: documented API paths, interactive MFA sessions, zero anomalous SP role or secret adds.',
        accentHex: '#10b981',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Held Noise',
        stageTag: 'DIFF · TIER T4 HOLD',
        title: 'Center Chamber Isolates Noisy Generic Slips Without Waking Guards',
        storyExcerpt:
          'The scanner shifts amber over the center glass case, tagging lone generic envelopes for background context only.',
        technicalParallel:
          'Class F / Tier T4 generic strings ("claude", "codex", lone 404s) stay in Gate G4 HOLD to prevent SOC alert fatigue.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. T1 Lock',
        stageTag: 'DIFF · TIER T1 LOCK',
        title: 'Right Chamber Fires Confirmed Crimson Lock on Chained Multi-Plane Proof',
        storyExcerpt:
          'Sweeping right turns the scanner crimson as chained scout cadence, vault retry, badge minting, and rooftop flashes lock together.',
        technicalParallel:
          'Gate G7 auto-escalates T3 + T2 (B1–B6 + xcai.pro/oast.me + zzartx01.php) to Tier T1 across Zeek, KQL, Sigma & YARA.',
        accentHex: '#f43f5e',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.75, 16.2], target: [0.0, 2.0, 0.35] },
      { id: 'VIEW_A', label: 'Clean Baseline', position: [-5.6, 3.6, 8.2], target: [-4.1, 1.9, 0.45] },
      { id: 'VIEW_B', label: 'T4 HOLD', position: [0.0, 3.7, 7.6], target: [0.0, 1.95, 0.45] },
      { id: 'VIEW_C', label: 'T1 Lock', position: [5.6, 3.6, 8.2], target: [4.1, 1.9, 0.45] },
    ],
  },
};
