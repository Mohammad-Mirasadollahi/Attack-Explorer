# Photorealistic PBR 3D Benchmark, Anti-Washout Lighting & Multi-Act Authoring Guide (`MOD-19`)

> **Module ID**: `MOD-19` · **Parent Index**: [`/docs/standards/README.md`](./README.md) · **Peer 3D Standards**: [`MOD-09`](./09-threejs-visual-and-choreography-standard.md), [`MOD-10`](./10-scenario-adaptive-3d-storytelling-and-rollout-playbook.md), [`MOD-16`](./16-dynamic-real-world-environment-and-screenplay-standard.md), [`MOD-18`](./18-per-section-standalone-3d-diorama-and-engine-standard.md)  
> **Scope**: Reusable engineering benchmark and authoring manual for building **photorealistic, natural, physically grounded Three.js 3D animations** (and matching natural 2D animations) across all Attack Explorer scenarios—covering Overview (`briefing`), standalone Step-by-Step (`step-1..N`), and Memory Forensics (`memory-forensics`) stages.  
> **Status**: Mandatory Permanent Reusable Benchmark · **Reference Implementation**: Scenario `#039` (`dfir-dcsync-drsuapi-replication-eid4662`, MITRE `T1003.006`) under `/modules/scenarios/dfir-dcsync-drsuapi-replication-eid4662/three/**` and `/components/three/AnimeSection3DStage.tsx`.

---

## 1. Purpose & Core Design Mandate

This standard codifies the exact visual craft, lighting calibration, procedural PBR material recipes, readable timeline pacing, multi-element physical choreography, spatial sightline discipline, and real-browser QA workflow proven on Scenario `#039` (**Active Directory DCSync**). Every future scenario author MUST use this guide as the reusable engineering playbook so every new or upgraded scenario achieves the same crisp, lifelike, readable quality.

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                     MOD-19 · PHOTOREALISTIC PBR 3D AUTHORING PIPELINE                    │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│  1. Domain Story -> Literal Physical World (Zero Fixed Template, Zero Cartoon/Anime)     │
│  2. Shared Domain PBR Library (`pbr-<domain>-assets.ts`) -> CanvasTextures + Materials   │
│  3. Anti-Washout Calibration -> Balanced Exposure, Low IBL, Crisp Fog, Selective Bloom   │
│  4. Readable Multi-Act Motion -> Overview >= 40s (45s), Step/Memory >= 20-24s            │
│  5. Sightline & HUD Safety -> Rear Gantries, Plaque Z-Offset, maxWidth Fit, HUD Margin   │
│  6. Real-Browser Playwright QA (1440x900) -> Every Act/Phase Verified + Zero Errors      │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### Non-Negotiable Principles

1. **Most Natural & Realistic Visual Form Possible**: Every 3D diorama and 2D technical animation MUST depict real-world architecture, vehicles, instruments, hardware, lighting, and physical mechanics with believable proportions, surface grain, material contrast, and grounded contact shadows. Never use flat untextured primitive boxes, cel-shading, manga ink outlines, cartoon exaggerations, or neon-soaked cyber-slop.
2. **Zero Fixed Structural Template**: Photorealistic PBR craft is a *quality bar*, never a rigid spatial layout. Each scenario chooses the exact environment, architecture, camera staging, phase count, and physical props that literally embody its own technical mechanism (`MOD-16`).
3. **Reusable Scenario-Local PBR Asset Library**: Put procedural `CanvasTexture` generators, shared PBR material palettes, architectural details, signage factories, and articulated hero actors into a dedicated domain module (for example `/modules/scenarios/<id>/three/pbr-<domain>-assets.ts`) while keeping every `briefing`, `step-1..N`, and `memory-forensics` stage set 100% standalone (`MOD-18`).

---

## 2. Anti-Washout Lighting, Exposure, IBL, Fog & Bloom Calibration

A primary failure mode in Three.js daylight scenes is **white-out glare**: combining high tone-mapping exposure (`>= 1.1`), strong `RoomEnvironment` IBL (`>= 0.7`), bright hemisphere + directional lights (`>= 2.0`), thick white fog, and low-threshold `UnrealBloomPass` (`threshold <= 0.9`) washes masonry, pavement, glass, and plaques into an unreadable milky haze.

All shared stages (`/components/three/AnimeSection3DStage.tsx`) and bespoke scenario scenes MUST adhere to the verified **Anti-Washout Calibration Table** below:

| Parameter | Light Mode (Verified Target) | Dark Mode (Verified Target) | Engineering Rationale |
| :--- | :--- | :--- | :--- |
| `renderer.toneMapping` | `THREE.ACESFilmicToneMapping` | `THREE.ACESFilmicToneMapping` | Filmic highlight roll-off preserves midtone saturation without clipping white stone or steel. |
| `renderer.toneMappingExposure` | **`0.84`** (allowed `0.80–0.88`) | **`0.94`** (allowed `0.90–1.00`) | Prevents bright stone, glass, and sunlit pavements from blowing out to `#FFFFFF`. |
| `scene.environmentIntensity` (`RoomEnvironment`) | **`0.28`** (allowed `0.22–0.34`) | **`0.45`** (allowed `0.38–0.52`) | Gives realistic metallic reflections on brass/steel/paint without flooding diffuse stone in grey-white IBL. |
| `HemisphereLight` intensity | **`0.48`** (`0xcce2f8` / `0x475569`) | **`0.42`** (`0x3b82f6` / `0x0f172a`) | Keeps shadow sides deeply modeled so bevels, fluted columns, and recessed doors remain legible. |
| Primary `DirectionalLight` (Key) | **`1.16`** (`0xfff3e0`, warm sun) | **`1.10`** (`0xa5b4fc`, cool moonlight) | Crisp directional form shading with clear warm/cool separation. |
| Secondary `DirectionalLight` (Rim) | **`0.34`** (subtle accent) | **`0.72`** (controlled silhouette rim) | Separates vehicles and towers from backdrop without washing foreground geometry. |
| `FogExp2` color & density | `0xcbdced`, density **`0.0038`** | `0x0b1024`, density **`0.0055`** | Subtle atmospheric depth on distant skyline while keeping mid-ground props 100% sharp. |
| `UnrealBloomPass` `threshold` | **`1.42`** (strict HDR-only) | **`1.08`** (strict HDR-only) | Guarantees regular diffuse/albedo surfaces (`<= 1.0`) NEVER bloom; only intentional emissive indicators (`emissiveIntensity > 1.4`) glow. |
| `UnrealBloomPass` `strength` / `radius` | **`0.12`** / **`0.20`** | **`0.28`** / **`0.32`** | Restrains halation to pinpoint LED beacons, lasers, and forge cores. |

### Per-Scene Local Light & Emissive Discipline

- **Cap local `PointLight` / `SpotLight` intensities** to short decay distances (`distance: 6–12`, `intensity: 0.6–2.4`) so local pools highlight specific mechanisms (for example a smelter crucible, scanner head, or streetlamp) without over-lighting neighboring plaques or walls.
- **Avoid pure white albedo (`#FFFFFF`) on large surfaces**: Cap light stone, concrete, and plaster base hexes at mid-bright tonal values (`#C4BEB2`–`#D8D1C4`) with procedural surface grain so sunlit faces still carry rich texture.
- **Keep emissive intensities disciplined**: Use `0.25–0.85` for readable screens and status strips; reserve `1.3–2.2` strictly for tiny focal sparks, laser filaments, or active furnace cores.

---

## 3. Procedural PBR Materials, CanvasTextures & Grounded Asset Recipes

Every bespoke scenario should construct a dedicated `pbr-<domain>-assets.ts` helper providing reusable procedural `CanvasTexture` maps (diffuse + bump/roughness) and calibrated `MeshStandardMaterial` / `MeshPhysicalMaterial` definitions.

### 3.1 Verified Material Calibration Recipes

| Real-World Surface | Material Class | Procedural Texture Strategy | Calibrated PBR Parameters |
| :--- | :--- | :--- | :--- |
| **Cut Ashlar Stone / Masonry** | `MeshStandardMaterial` | Staggered block courses, mortar joints, micro-speckle grain, paired grayscale bump map | `roughness: 0.84–0.90`, `metalness: 0.04`, `bumpScale: 0.05–0.08`, mid-warm limestone `#C8C0B2` |
| **Weathered Asphalt Roadway** | `MeshStandardMaterial` | Aggregate mineral noise, tire wear tracks, crisp double-yellow or dashed lane markings | `roughness: 0.88–0.94`, `metalness: 0.03`, charcoal `#2A3038`, `bumpScale: 0.04` |
| **Sidewalk Concrete & Granite Curbs** | `MeshStandardMaterial` | Expansion joints, paving slabs, bevel curb edge contrast | `roughness: 0.82–0.88`, `metalness: 0.04`, neutral warm grey `#9299A2` |
| **Brushed Brass / Cast Bronze / Gold Seal** | `MeshStandardMaterial` | Fine directional brush streaks or turned-metal radial grain | `metalness: 0.82–0.92`, `roughness: 0.24–0.34`, warm gold `#C99D44` or bronze `#8E6B38` |
| **Painted Vehicle / Chassis Body** | `MeshPhysicalMaterial` | Deep automotive pigment (e.g., burgundy `#7C1D28`, slate blue `#2B4666`) with crisp panel seams | `metalness: 0.28–0.38`, `roughness: 0.30–0.38`, `clearcoat: 0.72`, `clearcoatRoughness: 0.18` |
| **Armored Architectural Glass** | `MeshPhysicalMaterial` | Clean transparent panes framed inside solid steel mullions (never floating glass sheets) | `transparent: true`, `opacity: 0.24–0.34`, `roughness: 0.08–0.14`, `metalness: 0.08`, `clearcoat: 0.85` |
| **Rubber Tires & Seals** | `MeshStandardMaterial` | Matte vulcanized rubber with tread ribs and brushed alloy wheel hubs | `roughness: 0.88`, `metalness: 0.05`, dark charcoal `#1B1F26` |
| **Grounded Radial Contact Shadows** | `MeshBasicMaterial` | Procedural soft radial alpha gradient on a ground-hugging plane (`y = 0.012`) | `transparent: true`, `depthWrite: false`, `opacity: 0.42–0.58`; eliminates floating look in software WebGL where shadow maps are disabled |

### 3.2 Mandatory Text Auto-Fitting on 3D Plaques & LED Boards

Every `CanvasTexture` used for engraved brass plaques, license plates, architectural signage, or forensic LED screens MUST enforce **horizontal `maxWidth` auto-fitting** so long technical titles (such as `EXPOSED DACL · 0x7FF9D1100000` or `HARDENED DACL · 0x7FF9D1280000`) never touch or clip their decorative frame:

```ts
// Canonical MOD-19 Canvas2D text safety pattern
const padX = 24;
const maxTextWidth = canvas.width - padX * 2; // e.g. 512 - 48 = 464px
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(title, canvas.width / 2, yTitle, maxTextWidth);
ctx.fillText(subtitle, canvas.width / 2, ySubtitle, maxTextWidth);
```

- **Plaque Framing**: Always include a dark metallic backing bezel (`depth >= 0.05`) and inner hairline border with at least `18–24px` padding between the border stroke and `maxTextWidth`.
- **High Contrast**: Use dark charcoal/navy engraved text (`#1E170C`) on brushed champagne brass (`#D9BE7B`) or luminous crisp cyan/emerald/amber monospace text on deep slate LED panels (`#0A111D`).

---

## 4. Readable Pacing & Continuous Multi-Element Physical Motion

Viewers need ample time to read the active Story/Technical card while watching every physical cause-and-effect interaction unfold clearly on stage. Rushed 12-second cycles make mechanisms unreadable.

### 4.1 Mandatory Duration Floors

| Section Type | Minimum Duration (`durationSec`) | Recommended Structure | Pacing Goal |
| :--- | :--- | :--- | :--- |
| **Overview (`briefing`)** | **`>= 40` seconds** (benchmark **`45s`**) | 4–5 distinct acts (`~8.5–10s` per act) | Full end-to-end attack + containment arc with unhurried reading time and visible scene-wide life. |
| **Step-by-Step (`step-1..N`)** | **`>= 20` seconds** (benchmark **`24s`**) | 3 distinct cause-and-effect phases (`~8s` per phase) | Phase 1 Setup → Phase 2 Technical Mutation → Phase 3 Forensic Consequence / Remediation. |
| **Memory Forensics (`memory-forensics`)** | **`>= 20` seconds** (benchmark **`24s`**) | 3 distinct inspection phases (`~8s` per phase) | Phase 1 Baseline vs. Tampered Architecture → Phase 2 Active Sweep / Diff → Phase 3 Hardened Verification. |

### 4.2 Continuous Multi-Element Physical Interaction Checklist

Every Overview and Step scene MUST contain **multiple synchronized, physically accurate moving elements** driven deterministically from `timeSec` (never static dioramas and never trivial single-object `Math.sin` bobbing):

- **Rolling Vehicles & True Wheel Rotation**: Compute wheel spin directly from horizontal displacement (`wheel.rotation.z = -distanceTraveled / wheelRadius`), dip chassis suspension subtly during braking, and illuminate crimson brake lights while decelerating/parked.
- **Articulated Barriers, Gates & Hatches**: Physically slide blast doors into armored wall pockets, lower/raise hydraulic steel bollards out of floor sleeves, swing security gates open/closed, and open inspection hatches or vault doors during cutaway or transfer beats.
- **Visible Transfer & Duplication Mechanics**: Show courier pods gliding back and forth between peer structures, laser/optical scanners sweeping across registers, physical ribbons/credentials flashing or unhooking and dropping into evidence trays, and forged/duplicated artifacts emerging visibly from stamping presses or memory banks.
- **Containment & Forensic State Transitions**: Show dual-pass remediation waves (such as two distinct `krbtgt` / Crown Seal recasting cycles), LED screens transitioning cleanly between baseline green/cyan → alert crimson/amber → verified emerald, and compromised artifacts visibly tarnishing or becoming voided (`opacity` / roughness / tint shifts).
- **Cutaway Mode Support (`AUTO` / `OPEN` / `SEALED`)**: Respect `cutawayMode` in `update(timeSec, phaseIndex, isDark, cutawayMode)` so switching to `OPEN` reveals interior shafts, vault cores, or DACL registers smoothly without z-fighting.

---

## 5. Spatial Sightlines, HUD Safe Zones & Floating Callout Clearance

Real-browser visual audits at `1440×900` uncovered six recurring 3D layout defects. Every future scene MUST satisfy all six **Spatial Engineering Laws** at design time:

| Law | Failure Mode to Prevent | Mandatory Engineering Fix |
| :--- | :--- | :--- |
| **1. Zero Foreground Pillar Occlusion** | Two-post arches, lamp poles, or gantries placed on the camera side (`+Z`) block the hero vehicle, cab, or key mechanism. | Build overhead scanners and license-plate gantries as **rear-supported cantilevered L-arms** anchored on the far curb (`z < 0`) reaching forward over the lane, leaving the foreground camera sightline 100% open. |
| **2. Plaque `Z`-Offset Clearance** | Architectural wall plaques flush with a facade get clipped on their left/right edges by adjacent fluted pilasters or portico column capitals. | Mount facade plaques proud of column depth (for example `z = facadeZ + columnRadius + 0.12`) with a solid recessed mounting plinth so zero stone geometry intersects the plaque frame. |
| **3. Top-Left HUD Safe Zone** | Tall moving gantries, cranes, or towers parked in the upper-left screen quadrant get partially covered by the Storyboard HUD card (`top-left`). | Start overhead moving carriages centered (`x = 0.0`) or slightly right-of-center during Phase 1 (`t = 0.04`) before sweeping left and right during Phases 2–3; keep critical titles inside the unobstructed middle/lower-center frame. |
| **4. Floating Callout vs. 3D Signage Separation** | Projected `.anime-floating-callout-card` pills (`primaryAnchor`, `secondaryAnchor`) land directly on top of in-world brass plaques or blue/red LED monitors. | Place `primaryAnchor` and `secondaryAnchor` above rooflines (`y >= plaqueTopY + 0.8`) or laterally offset into open sky/air space so floating HTML callouts NEVER overlap 3D text boards or hero silhouettes. |
| **5. Vertical Tier Separation on Facades** | Glass cases, banners, and blast doorways stacked too tightly on the same elevation overlap vertically. | Enforce explicit vertical clearance gaps (`>= 0.25` world units) between doorway lintels, mounted display cabinets, and upper facade cornices. |
| **6. Disjoint Floor & Decal Elevations** | Road asphalt, curb tops, contact shadows, crosswalk markings, and floor grates placed at identical `y = 0` shimmer with z-fighting. | Assign strictly monotonic `y` layers: base ground (`0.00`), asphalt deck (`0.015`), lane markings (`0.024`), contact shadows (`0.032`), raised curbs/plinths (`>= 0.14`). |

---

## 6. Standalone `MOD-18` Module Architecture & Deterministic Contracts

Every scenario adopting `MOD-19` MUST organize its 3D subsystem into clean, focused files under `/modules/scenarios/<id>/`:

```text
/modules/scenarios/<id>/
├── choreography.ts                # Pure deterministic math for Overview + Steps + Memory
├── choreography.test.ts           # Fast node:test assertions covering every act/phase & cutaway
└── three/
    ├── pbr-<domain>-assets.ts     # Shared procedural CanvasTextures, PBR palette, plaques, LEDs, hero props
    ├── briefing-<domain>-scene.ts # Standalone >= 40s (45s) Overview master diorama
    ├── step-1-scene.ts            # Standalone >= 20s (24s) Step #1 bespoke stage
    ├── step-2-scene.ts            # Standalone >= 20s (24s) Step #2 bespoke stage
    ├── ...
    ├── step-N-scene.ts            # Standalone >= 20s (24s) Step #N bespoke stage
    ├── memory-diff-scene.ts       # Standalone >= 20s (24s) Memory Forensics comparison stage
    ├── step-scene-builders.ts     # Factory router forwarding (sceneKind, materials, isSoftwareGl)
    └── index.ts                   # Lazy dynamic import entry registered in three-registry.ts
```

### Mandatory `BespokeSection3DScene` Return Contract

Every scene builder MUST accept `(materials, isSoftwareGl)` and return the exact `BespokeSection3DScene` interface:

- `root`: `THREE.Group` containing all scene objects.
- `defaultCameraPos` & `defaultCameraTarget`: Initial balanced three-quarter framing matching `cameraPresets[0]`.
- `primaryAnchor` & `secondaryAnchor`: Live `THREE.Vector3` coordinates updated inside `update(...)` and positioned clear of 3D plaques/LEDs.
- `particleCenter`: `THREE.Vector3` focal center.
- `update(timeSec, phaseIndex, isDark, cutawayMode)`: Pure deterministic frame evaluator returning `{ glitchIntensity, magicDustIntensity, stasisIntensity, brakeReleaseBoost }` (zero React state mutations, zero per-frame `new THREE.Geometry()` or `new THREE.Material()` allocations).
- `dispose()`: Calls shared `disposeStepScene(root, ...)` and explicitly disposes every procedural `CanvasTexture`, `Geometry`, and `Material` created by the builder so switching scenarios leaks zero WebGL memory.

---

## 7. Mandatory Real-Browser Visual QA Protocol (`1440×900`)

Compilation alone never guarantees visual readability. Before marking any scenario complete under `MOD-19`, execute this exact verification loop in headless Chromium via `playwright-cli`:

1. **Run Fast Unit Tests First**: Verify `choreography.test.ts`, `lib/section-3d-registry.test.ts`, `lib/documentation-standards.test.ts`, and `lib/technical-clips.test.ts` pass (`0` failures).
2. **Compile & Restart Dev Server**: Because HMR is disabled, run `compile_applet` and `restart_dev_server` before opening the browser so screenshots reflect fresh code.
3. **Inspect Every Stage & Multi-Act Motion at `1440×900`**:
   - Open `http://localhost:3000/scenarios/<id>` with a guaranteed `trap 'playwright-cli close' EXIT` cleanup guard.
   - Verify **Overview Acts 1 through N**: click each phase button (and confirm the active Act badge / timeline scrubber advances) so every act's physical motion (vehicle arrival, transfer, audit/detection, lockdown, remediation) is visually inspected.
   - Verify **every standalone Step (`step-1..N`)** and **Memory Forensics (`memory-forensics`)** stage after scrolling and ensuring WebGL canvas activation.
   - Check `playwright-cli console` for `0` runtime/WebGL errors.
4. **Critique & Micro-Polish**: Inspect every screenshot directly against the 6 Spatial Sightline Laws and Anti-Washout Lighting Table. Fix any clipped plaque text, foreground pillar occlusion, callout overlap, HUD occlusion, or lighting washout, then rebuild and re-verify the fixed frames.
5. **Final Clean Gates**: Delete temporary verification directories, re-run unit tests, and co-execute final `compile_applet` + `lint_applet`.

---

## 8. Reusable Pre-Merge Acceptance Checklist (`MOD-19`)

- [ ] **Natural PBR Craft**: Scene uses procedural `CanvasTexture` + PBR materials (`roughness`/`metalness`/`bump`/`clearcoat`) and grounded contact shadows; zero flat cartoon/anime blocks and zero fixed structural template.
- [ ] **Anti-Washout Calibration**: Light/Dark exposure, `RoomEnvironment` IBL intensity, hemisphere/key/rim lights, fog density, and HDR-only `UnrealBloomPass` threshold stay within the Section 2 target table with crisp contrast and zero white-out glare.
- [ ] **Readable Durations**: Overview `durationSec >= 40` (recommended `45s`) and every standalone Step / Memory Forensics `durationSec >= 20` (recommended `24s`).
- [ ] **Rich Physical Interactions**: Multiple synchronized physical elements animate continuously (rolling wheels `dx / R`, brake lights, sliding gates/hatches, bollards, peer transit, scanning beams, detaching artifacts, remediation cycles) and respond to `cutawayMode`.
- [ ] **Zero Text Clipping**: All 3D brass plaques and LED boards enforce Canvas2D `maxWidth` text auto-fitting with `>= 18–24px` frame padding.
- [ ] **Unobstructed Sightlines & HUD Clearance**: Zero foreground pillars blocking hero actors (rear-cantilevered gantries), plaques `z`-offset ahead of columns, starting overhead carriages clear of the top-left HUD card, and floating callout anchors clear of 3D signage.
- [ ] **Standalone Architecture & Clean Disposal**: Separate `pbr-<domain>-assets.ts` + per-section `step-1..N-scene.ts` + `memory-diff-scene.ts` implementing `BespokeSection3DScene` and `disposeStepScene()` (`MOD-18`), backed by passing `choreography.test.ts`.
- [ ] **Real-Browser Verification**: All Overview acts, Step stages, and Memory Forensics rendered cleanly in headless Chromium (`1440×900`) with `0` console errors and visual inspection completed.
