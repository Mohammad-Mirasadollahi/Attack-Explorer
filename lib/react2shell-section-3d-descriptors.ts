import type { Section3DDescriptor, Section3DKey } from './section-3d-registry';

/**
 * Bespoke 3D stage descriptors for #021 React2Shell (CVE-2025-55182)
 * (`react2shell-rsc-flight-rce-cve-2025-55182`).
 * All Story copy (`storyCue`, `callout.title`, `storyMapping.storyTerm`, `phase.storyExcerpt`)
 * uses strictly plain physical nouns with zero technical jargon.
 */
export const REACT2SHELL_SECTION_SCENES: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'briefing',
    sceneKind: 'react2shell-flight-briefing',
    stageBadge: '3D STORY · FULL 5-ACT FILM',
    mitreId: 'T1190 / T1059.007 / T1059.004',
    title: 'Glass Parcel Sorting Terminal — Intake Chute, Blueprint Rack, Press & Ownership Gate',
    storyCue:
      'Inside a frosted-glass parcel sorting terminal, a counterfeit express crate slips through the public street chute without a badge, drives a mechanical tag reader straight up the master blueprint rack to lift the chief drafting stamp, triggers the automated assembly press to cut a basement hatch into the key locker, and is finally stopped when engineers bolt an emerald ownership gate onto the sorting drum.',
    technicalCue:
      'CVE-2025-55182 (CVSS 10.0) pre-auth Next-Action multipart Flight POST traverses inherited prototypes in unpatched ReactFlightReplyServer (19.0.0–19.2.0), triggers dynamic V8 Function compilation and node -> /bin/sh execve, and is sealed by React 19.0.1 / 19.1.2 / 19.2.1 hasOwnProperty checks.',
    storyMappings: [
      {
        storyTerm: 'Public Glass Street Chute & Express Crate',
        technicalTerm: 'Pre-Auth HTTP POST + Next-Action Header + multipart/form-data Flight Stream',
        tone: 'amber',
      },
      {
        storyTerm: 'Frosted-Glass Sorting Drum & Tag Reader',
        technicalTerm: 'ReactFlightReplyServer.js Chunk Decoder (react-server-dom 19.0.0–19.2.0)',
        tone: 'sky',
      },
      {
        storyTerm: 'Master Blueprint Rack & Chief Drafting Stamp',
        technicalTerm: 'Missing hasOwnProperty -> Inherited Prototype Walk -> Function Constructor',
        tone: 'rose',
      },
      {
        storyTerm: 'Hijacked Assembly Press & Basement Hatch',
        technicalTerm: 'Node.js Worker (PID 4180) SYSCALL 59 execve Spawning /bin/sh (PID 4215)',
        tone: 'rose',
      },
      {
        storyTerm: 'Basement Key Locker & Courier Conduit',
        technicalTerm: 'Exposed Container .env Secrets, Database Credentials & Cloud IAM Tokens',
        tone: 'amber',
      },
      {
        storyTerm: 'Emerald Ownership Verification Gate',
        technicalTerm: 'Patched React 19.0.1 / 19.1.2 / 19.2.1 hasOwnProperty.call() + WAF + Falco',
        tone: 'emerald',
      },
    ],
    accentHex: '#38bdf8',
    secondaryHex: '#10b981',
    durationSec: 45,
    callouts: [
      {
        id: 'blueprint-rack',
        tag: 'MISSING OWNERSHIP CHECK',
        title: 'Master Blueprint Rack',
        subtitle: 'CVE-2025-55182 · Prototype -> Function',
        tone: 'rose',
      },
      {
        id: 'ownership-gate',
        tag: 'REACT 19.2.1 FIX',
        title: 'Emerald Ownership Gate',
        subtitle: 'hasOwnProperty.call() + WAF + Auditd',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Street Chute',
        stageTag: 'ACT 1 · PRE-AUTH INGRESS',
        title: 'Priority-Stamped Express Crate Slides Through the Public Glass Chute',
        storyExcerpt:
          'An unmarked multi-part parcel wearing a priority routing stamp rolls down the public intake conveyor without showing any staff badge.',
        technicalParallel:
          'Unauthenticated HTTP POST / carrying Next-Action and multipart/form-data reaches Next.js App Router before auth.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 9,
      },
      {
        id: 2,
        shortLabel: '2. Blueprint Rack',
        stageTag: 'ACT 2 · PROTOTYPE CLIMB',
        title: 'Tag Reader Climbs the Master Blueprint Rack to Lift the Chief Stamp',
        storyExcerpt:
          'Following a forged cross-reference sticker without verifying crate ownership, the optical reader climbs straight to the top factory stamp.',
        technicalParallel:
          'ReactFlightReplyServer omits hasOwnProperty, allowing chunk references to traverse inherited prototypes to Function.',
        accentHex: '#f43f5e',
        startSec: 9,
        endSec: 18,
      },
      {
        id: 3,
        shortLabel: '3. Press Breach',
        stageTag: 'ACT 3 · WORKER EXECVE',
        title: 'Automated Assembly Press Strikes Open a Basement Maintenance Hatch',
        storyExcerpt:
          'Commanded by the stolen drafting stamp, the heavy press swings down and punches a hidden floor hatch right into the lower corridor.',
        technicalParallel:
          'Server-side JavaScript inside Node.js PID 4180 invokes Linux SYSCALL 59 (execve) to spawn /bin/sh (PID 4215).',
        accentHex: '#a855f7',
        startSec: 18,
        endSec: 27,
      },
      {
        id: 4,
        shortLabel: '4. Key Locker',
        stageTag: 'ACT 4 · SECRET EXPOSURE',
        title: 'Dark Courier Conduit Drops Toward the Basement Key Locker',
        storyExcerpt:
          'Through the open floor hatch, a glowing crimson conduit reaches down into the basement key locker storing master building badges.',
        technicalParallel:
          'Compromised worker exposes .env credentials, database secrets, and cloud IAM tokens — caught by Auditd and Falco.',
        accentHex: '#f59e0b',
        startSec: 27,
        endSec: 36,
      },
      {
        id: 5,
        shortLabel: '5. Seal Gate',
        stageTag: 'ACT 5 · PATCH & LOCK',
        title: 'Engineers Bolt the Emerald Ownership Gate Across the Sorting Drum',
        storyExcerpt:
          'Titanium clamp arms lock an emerald glass shield onto the sorting drum so counterfeit stickers bounce harmlessly away.',
        technicalParallel:
          'React 19.0.1 / 19.1.2 / 19.2.1 enforces hasOwnProperty.call() alongside edge WAF rules and distroless containers.',
        accentHex: '#10b981',
        startSec: 36,
        endSec: 45,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.4, 5.4, 17.2], target: [0.35, 2.0, 0.3] },
      { id: 'VIEW_A', label: 'Intake & Drum', position: [-4.6, 4.1, 9.4], target: [-4.4, 1.9, 0.5] },
      { id: 'VIEW_B', label: 'Blueprint Rack', position: [1.1, 4.2, 8.6], target: [1.1, 2.2, -0.2] },
      { id: 'VIEW_C', label: 'Press & Gate', position: [6.1, 4.2, 9.2], target: [6.0, 2.0, 0.45] },
    ],
  },

  'step-1': {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'step-1',
    sceneKind: 'react2shell-step1-ingress',
    stageBadge: 'STEP #1 · GLASS INTAKE CHUTE & CONVEYOR',
    mitreId: 'T1190',
    title: 'Priority-Stamped Express Crate Glides Past the Front Chute Toward the Sorting Drum',
    storyCue:
      'On the left, a multi-part express crate wearing a bright priority routing stamp slips through the frosted-glass street chute with no employee badge. Rollers carry the parcel beneath the amber inspection arch straight into the rotating glass sorting drum on the right.',
    technicalCue:
      'Unauthenticated HTTP POST / with Next-Action header and multipart/form-data body enters default Next.js App Router builds and reaches ReactFlightReplyServer before application auth checks run; Suricata sid:202555182 flags anomalous prototype references.',
    storyMappings: [
      {
        storyTerm: 'Frosted-Glass Street Chute',
        technicalTerm: 'Internet-Facing Next.js App Router / RSC Endpoint (TCP/443)',
        tone: 'amber',
      },
      {
        storyTerm: 'Priority-Stamped Multi-Part Crate',
        technicalTerm: 'Pre-Auth HTTP POST + Next-Action Header + multipart/form-data Body',
        tone: 'rose',
      },
      {
        storyTerm: 'Overhead Amber Inspection Arch',
        technicalTerm: 'Edge WAF & Suricata 7 Inspection (sid:202555182)',
        tone: 'amber',
      },
      {
        storyTerm: 'Rotating Glass Sorting Drum',
        technicalTerm: 'React Server Components Flight Reply Decoder (19.0.0–19.2.0)',
        tone: 'sky',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'intake-chute',
        tag: 'PRE-AUTH INGRESS',
        title: 'Glass Street Chute',
        subtitle: 'POST / · Next-Action · No Login',
        tone: 'amber',
      },
      {
        id: 'sorting-drum',
        tag: 'FLIGHT PARSER',
        title: 'Glass Sorting Drum',
        subtitle: 'react-server-dom 19.0.0–19.2.0',
        tone: 'rose',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Chute Entry',
        stageTag: 'STEP 01 · PRE-AUTH',
        title: 'Unmarked Express Crate Enters the Public Street Intake Chute',
        storyExcerpt:
          'The intake gate rises smoothly for the priority-stamped parcel even though no worker badge was presented at the lobby.',
        technicalParallel:
          'Remote host 198.51.100.84 sends unauthenticated POST / with Next-Action header to default App Router.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Belt Transit',
        stageTag: 'STEP 01 · MULTIPART',
        title: 'Motorized Rollers Carry the Forged Parcel Under the Inspection Arch',
        storyExcerpt:
          'Titanium rollers speed the multi-part crate across the central bridge while the overhead arch lamp shifts from amber to crimson.',
        technicalParallel:
          'multipart/form-data Flight chunks travel straight toward ReactFlightReplyServer before user session checks.',
        accentHex: '#38bdf8',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Arch Alert',
        stageTag: 'STEP 01 · WAF / IDS',
        title: 'Inspection Arch Lamp Flashes Crimson as the Parcel Enters the Drum',
        storyExcerpt:
          'Perimeter lamps catch the unusual cross-reference stamp just as the glass sorting drum spins up to decode the parcel.',
        technicalParallel:
          'Suricata sid:202555182 and cloud WAF rules detect Next-Action + __proto__/constructor for virtual patching.',
        accentHex: '#f43f5e',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.85, 15.6], target: [0.0, 2.0, 0.4] },
      { id: 'VIEW_A', label: 'Street Chute', position: [-5.5, 3.6, 8.2], target: [-4.5, 1.7, 0.5] },
      { id: 'VIEW_B', label: 'Inspection Arch', position: [0.0, 3.7, 7.6], target: [0.0, 1.8, 0.5] },
      { id: 'VIEW_C', label: 'Sorting Drum', position: [5.5, 3.6, 8.2], target: [4.55, 1.8, 0.45] },
    ],
  },

  'step-2': {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'step-2',
    sceneKind: 'react2shell-step2-proto',
    stageBadge: 'STEP #2 · SORTING DRUM & BLUEPRINT RACK',
    mitreId: 'T1059.007',
    title: 'Mechanical Tag Reader Climbs the Master Blueprint Rack to Seize the Chief Stamp',
    storyCue:
      'On the left, the glass sorting drum swings open to reveal its spinning tag reader. Following an unverified sticker trail, the brass carriage climbs every rung of the central master blueprint rack, lifts the glowing chief drafting stamp, and ignites the drafting engine on the right.',
    technicalCue:
      'Unpatched ReactFlightReplyServer.js resolves colon-delimited chunk paths without Object.prototype.hasOwnProperty, enabling inherited prototype traversal to reach the JavaScript Function constructor inside the Node.js V8 isolate.',
    storyMappings: [
      {
        storyTerm: 'Cutaway Glass Sorting Drum',
        technicalTerm: 'ReactFlightReplyServer.js getOutlinedModel() Chunk Resolver',
        tone: 'sky',
      },
      {
        storyTerm: 'Climbing Brass Reader Carriage',
        technicalTerm: 'Unchecked Property Path Lookup (Missing hasOwnProperty Check)',
        tone: 'amber',
      },
      {
        storyTerm: 'Illuminated Master Blueprint Rungs',
        technicalTerm: 'Inherited JavaScript Prototype Chain & Synthetic Thenable Resolution',
        tone: 'rose',
      },
      {
        storyTerm: 'Chief Drafting Stamp & Engine Core',
        technicalTerm: 'Global Function Constructor & Dynamic Server-Side JS Execution (V8)',
        tone: 'rose',
      },
    ],
    accentHex: '#f43f5e',
    secondaryHex: '#38bdf8',
    durationSec: 24,
    callouts: [
      {
        id: 'drum-reader',
        tag: 'ROOT CAUSE',
        title: 'Glass Sorting Drum',
        subtitle: 'Missing hasOwnProperty Check',
        tone: 'sky',
      },
      {
        id: 'blueprint-ladder',
        tag: 'PROTOTYPE CLIMB',
        title: 'Master Blueprint Rack',
        subtitle: 'Inherited Keys -> Function Constructor',
        tone: 'rose',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Tag Read',
        stageTag: 'STEP 02 · DECODER',
        title: 'Sorting Drum Rotor Parses the Counterfeit Cross-Reference Sticker',
        storyExcerpt:
          'With its glass hatch open, the spinning drum accepts a cross-reference sticker without confirming it belongs to the parcel.',
        technicalParallel:
          'ReactFlightReplyServer parses multipart Flight chunks and begins resolving colon-delimited property names.',
        accentHex: '#38bdf8',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Rack Climb',
        stageTag: 'STEP 02 · PROTOTYPE',
        title: 'Brass Reader Carriage Ascends Every Rung of the Master Blueprint Rack',
        storyExcerpt:
          'Each steel rung flares crimson as the optical carriage climbs right past local shipping shelves onto the master factory rack.',
        technicalParallel:
          'Absence of Object.prototype.hasOwnProperty lets lookups traverse inherited prototype links inside V8.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Stamp Seized',
        stageTag: 'STEP 02 · V8 EVAL',
        title: 'Chief Drafting Stamp Lifts and Ignites the Right-Hand Drafting Engine',
        storyExcerpt:
          'At the summit of the rack, the crimson drafting stamp rises and beams power straight into the spinning drafting core.',
        technicalParallel:
          'Prototype traversal reaches Function constructor and executes arbitrary server-side JavaScript in Node.js.',
        accentHex: '#f43f5e',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.85, 15.8], target: [0.05, 2.1, 0.4] },
      { id: 'VIEW_A', label: 'Sorting Drum', position: [-5.3, 3.6, 8.0], target: [-4.35, 1.8, 0.45] },
      { id: 'VIEW_B', label: 'Blueprint Rack', position: [0.1, 4.0, 7.6], target: [0.1, 2.3, 0.35] },
      { id: 'VIEW_C', label: 'Drafting Core', position: [5.4, 3.6, 8.0], target: [4.5, 1.9, 0.45] },
    ],
  },

  'step-3': {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'step-3',
    sceneKind: 'react2shell-step3-execve',
    stageBadge: 'STEP #3 · ASSEMBLY PRESS & BASEMENT LOCKER',
    mitreId: 'T1059.004',
    title: 'Hijacked Assembly Press Punches a Floor Hatch Into the Basement Key Locker',
    storyCue:
      'On the left, the heavy brass assembly press slams down to pop open a hinged floor hatch and lower a glowing crimson conduit. In the center, the glass locker door swings wide to expose stacked golden building keys while the right-hand vibration tower flashes an urgent alarm.',
    technicalCue:
      'Hijacked Node.js worker (PID 4180) executes Linux SYSCALL 59 (execve) to spawn /bin/sh (PID 4215), exposing .env secrets, database DSNs, and cloud IAM credentials while triggering Auditd, Falco, and Sigma node-spawns-shell alerts.',
    storyMappings: [
      {
        storyTerm: 'Heavy Brass Assembly Press',
        technicalTerm: 'Compromised Node.js Application Worker Process (PID 4180)',
        tone: 'rose',
      },
      {
        storyTerm: 'Hinged Floor Hatch & Crimson Conduit',
        technicalTerm: 'Linux SYSCALL 59 (execve) Spawning Unauthorized /bin/sh (PID 4215)',
        tone: 'rose',
      },
      {
        storyTerm: 'Cutaway Basement Key Locker',
        technicalTerm: 'Container Environment Secrets (.env, Database Credentials, Cloud IAM)',
        tone: 'amber',
      },
      {
        storyTerm: 'Flashing Vibration Sensor Tower',
        technicalTerm: 'Linux Auditd, Falco & Sigma Alert on node -> /bin/sh Process Lineage',
        tone: 'sky',
      },
    ],
    accentHex: '#a855f7',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'press-hatch',
        tag: 'SYSCALL 59 EXECVE',
        title: 'Breached Floor Hatch',
        subtitle: 'PID 4180 (node) -> PID 4215 (/bin/sh)',
        tone: 'rose',
      },
      {
        id: 'key-locker',
        tag: 'AT-RISK SECRETS',
        title: 'Basement Key Locker',
        subtitle: '.env · DB DSNs · Cloud IAM Tokens',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Press Strike',
        stageTag: 'STEP 03 · EXECVE',
        title: 'Hijacked Assembly Press Drives Down Against the Floor Panel',
        storyExcerpt:
          'Under orders from the stolen drafting stamp, the industrial press head lowers sharply onto the sealed basement hatch.',
        technicalParallel:
          'Server-side JavaScript invokes child-process execution inside Node.js PID 4180 via SYSCALL 59 (execve).',
        accentHex: '#f43f5e',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Hatch Opens',
        stageTag: 'STEP 03 · SHELL',
        title: 'Basement Floor Hatch Flips Open to Drop the Courier Conduit',
        storyExcerpt:
          'The steel hatch swings wide while the center glass locker opens, exposing rows of golden master building keys.',
        technicalParallel:
          'Unexpected /bin/sh child process reads container .env secrets, cloud IAM tokens, or stages Linux payloads.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Sensor Trip',
        stageTag: 'STEP 03 · FALCO / IR',
        title: 'Runtime Vibration Tower Fires Immediate Containment Beacon',
        storyExcerpt:
          'On the right, the tall monitoring tower flashes crimson as inspectors catch the unauthorized basement conduit.',
        technicalParallel:
          'Linux Auditd, Falco, and Sigma alert on node -> sh/bash/curl/wget for immediate pod isolation and rotation.',
        accentHex: '#a855f7',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.1, 4.85, 15.8], target: [0.2, 2.0, 0.4] },
      { id: 'VIEW_A', label: 'Assembly Press', position: [-5.1, 3.6, 8.0], target: [-4.1, 1.7, 0.45] },
      { id: 'VIEW_B', label: 'Key Locker', position: [0.35, 3.5, 7.6], target: [0.35, 1.5, 0.45] },
      { id: 'VIEW_C', label: 'Sensor Tower', position: [5.5, 3.6, 8.0], target: [4.65, 1.8, 0.45] },
    ],
  },

  'step-4': {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'step-4',
    sceneKind: 'react2shell-step4-patchgate',
    stageBadge: 'STEP #4 · EMERALD OWNERSHIP VERIFICATION GATE',
    mitreId: 'T1190',
    title: 'Bolted Emerald Ownership Shield Bounces Counterfeit Parcels Away Cleanly',
    storyCue:
      'In the center, titanium clamp arms lock a luminous emerald glass shield into place across the conveyor line. When a counterfeit parcel approaches from the left, it bounces safely off the shield while the right-hand inspection console glows steady green.',
    technicalCue:
      'Upgrading react-server-dom packages to 19.0.1, 19.1.2, or 19.2.1 enforces Object.prototype.hasOwnProperty.call() inside ReactFlightReplyServer, reinforced by edge WAF rules, distroless shell-free containers, and Sentinel KQL verification.',
    storyMappings: [
      {
        storyTerm: 'Bouncing Counterfeit Express Crate',
        technicalTerm: 'Blocked Next-Action Prototype Probe (WAF HTTP 403 / Decoder Reject)',
        tone: 'amber',
      },
      {
        storyTerm: 'Bolted Emerald Ownership Shield',
        technicalTerm: 'Patched React 19.0.1 / 19.1.2 / 19.2.1 hasOwnProperty.call() Gate',
        tone: 'emerald',
      },
      {
        storyTerm: 'Locking Titanium Clamp Arms',
        technicalTerm: 'Automated CI/CD SBOM Policy Blocking Vulnerable 19.0.0–19.2.0 Bundles',
        tone: 'sky',
      },
      {
        storyTerm: 'Steady Green Verification Console',
        technicalTerm: 'Distroless Container + KQL Hunt Confirming 0 node -> /bin/sh Spawns',
        tone: 'emerald',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#38bdf8',
    durationSec: 24,
    callouts: [
      {
        id: 'emerald-shield',
        tag: 'REACT 19.2.1 FIX',
        title: 'Emerald Ownership Gate',
        subtitle: 'Object.prototype.hasOwnProperty Enforced',
        tone: 'emerald',
      },
      {
        id: 'safe-console',
        tag: 'CISA KEV PROOF',
        title: 'Verified Safe Console',
        subtitle: 'Distroless Pod · 0 execve Spawns',
        tone: 'sky',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Bolt Gate',
        stageTag: 'STEP 04 · PATCH',
        title: 'Titanium Clamp Arms Lock the Emerald Ownership Shield Into Place',
        storyExcerpt:
          'Heavy brass clamps slide inward from both pillars, sealing the glowing emerald glass barrier directly across the sorting line.',
        technicalParallel:
          'Upgrading to React 19.0.1, 19.1.2, or 19.2.1 deploys explicit hasOwnProperty validation inside Flight decoding.',
        accentHex: '#10b981',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Crate Bounce',
        stageTag: 'STEP 04 · REJECT',
        title: 'Counterfeit Priority Crate Strikes the Shield and Deflects Cleanly',
        storyExcerpt:
          'Approaching from the left tray, the forged parcel hits the emerald pane and recoils harmlessly without touching the blueprint rack.',
        technicalParallel:
          'Edge WAF returns HTTP 403 and patched ReactFlightReplyServer drops inherited prototype references safely.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Audit Seal',
        stageTag: 'STEP 04 · KQL VERIFY',
        title: 'Right-Hand Console Glows Emerald Confirming Zero Breaches',
        storyExcerpt:
          'The rotating emerald ring on the inspection console confirms the basement corridor stayed completely undisturbed.',
        technicalParallel:
          'Distroless containers plus Sentinel KQL correlation verify zero node -> /bin/sh spawns for CISA KEV closure.',
        accentHex: '#38bdf8',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.9, 15.8], target: [0.05, 2.0, 0.4] },
      { id: 'VIEW_A', label: 'Reject Tray', position: [-5.4, 3.6, 8.0], target: [-4.45, 1.4, 0.5] },
      { id: 'VIEW_B', label: 'Shield Gate', position: [0.05, 3.8, 7.6], target: [0.05, 2.0, 0.45] },
      { id: 'VIEW_C', label: 'Safe Console', position: [5.5, 3.6, 8.0], target: [4.55, 1.6, 0.45] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'react2shell-rsc-flight-rce-cve-2025-55182',
    sectionKey: 'memory-forensics',
    sceneKind: 'react2shell-memory-v8diff',
    stageBadge: 'MEMORY DIFF · THREE-CHAMBER INSPECTION',
    mitreId: 'T1059.007 / T1059.004',
    title: 'Clean Manifest Crystal vs. Unchecked Prototype Core & Patched Ownership Shield',
    storyCue:
      'An overhead brass scanner glides across three tall glass display chambers: a calm blue crystal for verified parcel manifests on the left, a spinning crimson core for unchecked prototype climbs in the center, and a steady emerald crystal on the right sealed by the ownership check.',
    technicalCue:
      'Compares V8 OldSpace clean owned RSC Flight chunks (0x1A400000) against unpatched React 19.2.0 prototype traversal gadgets (0x2B800000) and patched React 19.2.1 hasOwnProperty rejection boundaries (0x3C900000).',
    storyMappings: [
      {
        storyTerm: 'Calm Blue Glass Chamber (Left)',
        technicalTerm: '0x1A400000 V8 OldSpace Clean Owned Flight Chunk (Object.prototype Intact)',
        tone: 'sky',
      },
      {
        storyTerm: 'Spinning Crimson Core Chamber (Center)',
        technicalTerm: '0x2B800000 Unpatched 19.2.0 Prototype Traversal -> V8 Dynamic Function Eval',
        tone: 'rose',
      },
      {
        storyTerm: 'Steady Emerald Sealed Chamber (Right)',
        technicalTerm: '0x3C900000 Patched React 19.2.1 hasOwnProperty Boundary (Zero execve)',
        tone: 'emerald',
      },
      {
        storyTerm: 'Overhead Brass Optical Scanner',
        technicalTerm: 'DFIR Heap & SBOM Verification Engine Pairing V8 State With Auditd Logs',
        tone: 'amber',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'proto-chamber',
        tag: 'CVE-2025-55182 STATE',
        title: 'Crimson Prototype Core',
        subtitle: '0x2B800000 · Missing hasOwnProperty',
        tone: 'rose',
      },
      {
        id: 'patched-chamber',
        tag: 'REACT 19.2.1 GUARD',
        title: 'Emerald Sealed Chamber',
        subtitle: '0x3C900000 · Ownership Enforced',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Clean Chunk',
        stageTag: 'DIFF · BASELINE',
        title: 'Left Chamber Confirms Calm Owned Parcel Manifests With Zero Drift',
        storyExcerpt:
          'Under the blue scanner cone, the left crystal rotates steadily with every shipping tag verified against its own manifest.',
        technicalParallel:
          '0x1A400000: Normal RSC Flight chunk holds strictly own properties with Object.prototype untouched.',
        accentHex: '#38bdf8',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Proto Climb',
        stageTag: 'DIFF · EXPLOIT',
        title: 'Center Chamber Glows Crimson Under Unchecked Prototype Traversal',
        storyExcerpt:
          'Gliding to the center turns the scanner beam crimson as the unguarded crystal spins rapidly from outside blueprint links.',
        technicalParallel:
          '0x2B800000: Unpatched React 19.0.0–19.2.0 traverses inherited prototype links to invoke V8 Function eval.',
        accentHex: '#f43f5e',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Sealed Guard',
        stageTag: 'DIFF · 19.2.1 FIX',
        title: 'Right Chamber Locks Steady Emerald Under Patched Ownership Checks',
        storyExcerpt:
          'Sweeping right restores an emerald beam where every outside sticker is rejected before reaching the factory floor.',
        technicalParallel:
          '0x3C900000: Patched React 19.2.1 enforces hasOwnProperty.call() with zero dynamic eval and zero SYSCALL 59.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.75, 16.2], target: [0.0, 2.0, 0.4] },
      { id: 'VIEW_A', label: 'Clean Chunk', position: [-5.5, 3.6, 8.2], target: [-4.1, 1.9, 0.45] },
      { id: 'VIEW_B', label: 'Proto Gadget', position: [0.0, 3.7, 7.6], target: [0.0, 1.95, 0.45] },
      { id: 'VIEW_C', label: '19.2.1 Guard', position: [5.5, 3.6, 8.2], target: [4.1, 1.9, 0.45] },
    ],
  },
};
