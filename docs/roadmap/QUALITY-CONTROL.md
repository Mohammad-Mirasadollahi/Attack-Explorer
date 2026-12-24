# Per-Scenario Quality Control and Mandatory Repair (`QC-500`)

> **Document ID**: `QC-500` · **Status**: Active. Built in `B00`; section 9 lists the commands.  
> **Scope**: Inspection and repair of every scenario built or rebuilt under [`ROADMAP-500`](./ROADMAP-500.md): technical data, story, 3D scenes, 2D clips, whiteboards and page.  
> **Related Standards**: [`MOD-09`](../standards/09-threejs-anime-visual-and-choreography-standard.md), [`MOD-14`](../standards/14-technical-clip-silent-lecture-standard.md), [`MOD-17`](../standards/17-bespoke-studio-redesign-pipeline-and-clean-slate-standard.md), [`MOD-18`](../standards/18-per-section-standalone-3d-diorama-and-engine-standard.md) · **Enforced By**: `/scripts/qc.mjs`, `/scripts/roadmap.mjs check` and `/lib/qc-record.test.ts`

---

## 1. Purpose

Each scenario is inspected as soon as it is built. If the inspection finds a problem, the scenario is repaired and inspected again, and this repeats until nothing is open. Only then can it be marked `DONE`.

Three rules make the repair mandatory:

1. **No waiver.** Every confirmed defect blocks `DONE`, including minor ones. Severity decides the order of repair, not whether it happens.
2. **The author cannot close a defect.** Only a new inspection can, and it needs evidence from before and after.
3. **A result belongs to one exact version.** If a scenario's files change after inspection, the result is void and the scenario goes back to `REVIEW`.

```
 BUILDING ──► REVIEW ──► no open defect ───────────────────────────► DONE
                ▲  │                                                  │
                │  └─► defects ──► FIXING ──┐            files changed │
                │                           │                          │
                └──── inspected again ◄─────┴──────────────────────────┘
                            │
                            └─ still open after round 3 ──► BLUEPRINT (new design)
                                                              └─ fails again ──► reserve topic
```

---

## 2. Roles

| Role | Does | May not |
| :--- | :--- | :--- |
| **Author** | Builds the scenario and repairs it | Review it, or close or reject a defect |
| **Automatic inspector** | Runs stations A and B and writes defects | Be skipped, even for a small repair |
| **Fact reviewer** | Compares every technical claim with the opened sources | See the author's reasoning before judging |
| **Blind reviewer** | Judges frames without title, labels or file names | Review the same scenario twice |
| **Integrator** | Merges the scenario when nothing is open | Merge with an open defect |

Each reviewer starts with a fresh context. The blind reviewer changes in every round, because someone who has already heard the answer cannot test whether the scene explains itself.

A blind reviewer must start without the project's Git log, changed files and notes, because their titles name the attacks. In Claude Code that is an agent of type `Explore`. An agent of type `general-purpose` gets the Git snapshot and must not be used. In the trial of 2026-12-22, a general agent saw a commit title that named the attack, so its answer to `D2` did not count.

---

## 3. Inspection Stations

The stations run in this order. A failure at A stops the round, because later stations would judge a broken build. B, C and D always run to the end, so the author receives the full list at once.

### Station A — Code and Content

| Check | Pass condition |
| :--- | :--- |
| `A1` Tests, lint, types | All pass. The full site build runs once per batch, because it takes minutes and finds nothing more about one scenario. |
| `A2` Content standards | `validateScenarioAgainstModularStandards` reports nothing |
| `A3` Section coverage | Every step has a 3D scene, a 2D clip and a whiteboard. Memory forensics appears only when it is grounded. The scenario has its own sources and its own affected host. The page shows the process tree as written, and each arrow of the main diagram joins two nodes that an event of its step names. Every event shows its own explanation (`ownEventTexts`). |
| `A4` Similarity | Every step scene below 0.50 against all other scenarios |
| `A5` Identifiers | CVE and technique IDs exist, are not retired, and carry the official name and tactic |
| `A6` Resource cleanup | Opening and closing the scenario 5 times leaves no extra geometry, material or texture. Measured together with station B. |

### Station B — Picture and Motion

Section by section, the scene is rendered at 5 points in time from the director camera and once from each of the other 3 cameras, at 1440×900, with and without text. Motion is measured separately by stepping `update()` through the whole timeline and reading object positions.

| Check | Pass condition |
| :--- | :--- |
| `B1` Subject visible | At least 60% of the subject's pixels are unobstructed in every frame |
| `B2` Subject size | The subject's bounding box fills 15% to 85% of the frame, or at least 45% of its height when it is tall and narrow |
| `B3` Text placement | No sign or label under the story card, the top-right buttons or the control dock, and none cut off by the frame |
| `B4` No floating | An object at rest has a support within 0.03 units, or is declared as mounted |
| `B5` No clipping | Solid objects do not pass through each other, the floor or a wall |
| `B6` No teleporting | No visible object jumps between two samples taken 1/30 second apart |
| `B7` Every movement has a cause | Each moving part declares what moves it: a hand, a motor, gravity or another part. A hand or part must be touching it. |
| `B8` Natural speed | Movements start and stop gradually. Constant speed is allowed only for motors and belts. |
| `B9` Feet and hands | A planted foot does not slide. The feet of a standing person point where the hips point, and a planted foot never points far away from the body. A hand holding an object stays on it. |
| `B10` Something happens | Each phase ends in a visibly different state than it began, measured from the camera that films this phase |
| `B11` 2D clip | Text is readable and does not overlap, at least 7.9 pixels high, and pacing respects the `clipPace.ts` floors |
| `B12` Whiteboard | Boxes and arrows do not collide, and every tooltip stays inside the board |
| `B13` Runtime | No console or WebGL error during play, camera changes, cutaway, clip and board use |

The limits were calibrated in `B00` on the planted scenes and on `process-hollowing`. Two starting values became looser. A subject of 70% was too strict for close views, and people are taller than they are wide. The font limit is the size that the benchmark uses.

A scene declares its subject and the cause of each movement with the functions in `/components/three/kit/tags.ts`. A declaration is a claim that the inspector measures, not a pass. A scene without declarations fails `B1` and `B7`.

### Station C — Facts

| Check | Pass condition |
| :--- | :--- |
| `C1` Claims | Every API, command, event ID, field, date and actor name is found in a source that was opened, with the passage noted |
| `C2` Log realism | Each sample log has the field names and structure of the real product |
| `C3` Order of events | The attack steps follow the order in the sources |
| `C4` Detection rule | The rule parses, matches the scenario's own malicious logs and does not match its normal ones |
| `C5` Picture equals text | What the 3D scene, clip and board show is what the text says, with no contradiction |

Mistakes that the pilot made and that come back easily:

- **Dates.** The story must not use a version, rule or patch before its release date.
- **End of a request.** A web server writes its access line when the request ends, so the line is later than everything the request caused.
- **Field values.** Copy them from the product's source code or documentation. Zeek 6.1 writes `ldap_tcp`, not `ldap`.
- **Place of the sensor.** A rule can only match traffic that passes its sensor. Check source and target addresses behind a proxy.
- **Shortened logs.** Show every field that the product always writes, or say that the sample is shortened.

### Station D — Blind Review

| Check | Pass condition |
| :--- | :--- |
| `D1` Explain it | From silent frames alone, the reviewer describes the mechanism correctly |
| `D2` Pick the attack | The reviewer picks the right mechanism out of five, four of them close relatives |
| `D3` Name the objects | The reviewer names the main objects correctly without text |
| `D4` Realism | No confirmed S1 or S2 defect in shape, proportion, light, place or movement. The five scores are recorded but decide nothing. |
| `D5` Compare with the benchmark | A second reviewer ranks unnamed films of the scenario, the pilot `log4shell-dfir` and `process-hollowing`, and does not call the scenario clearly weaker than the pilot |

The user decided this rule on 2026-12-24. Before, `D4` needed a score of 4 or 5 in all five fields from one reviewer. Reviewers differ by about one point, and each new one found other small faults, so the scores did not settle after repairs. What this means:

- **Small faults (S3)** of station D stay `OPEN` on record and are listed in the batch report. They do not stop `DONE`.
- **Important faults (S1, S2)** are repaired. The integrator looks at the named frame. A fault that is not there needs `reject` by a second reviewer and a written reason, and the batch report lists every such case.
- **The comparison** uses frames of both films made with the same version of the kit, and its reviewer has not seen the scenario alone.
- **Ready-made places** keep the old rule of 4 or 5 in every field, because many scenarios stand in them.

#### Which scenarios get a blind review

Since `B02` (decided by the user on 2026-12-23, to finish sooner) station D does not run for every scenario:

- **Ready-made places** in `/components/three/kit/sets/` are each judged once by a blind reviewer. The result is stored in `/docs/roadmap/qc/sets.json` with the hash of the file. A changed place is judged again.
- **A visual sample** of at least a quarter of each batch, named in `visualSample` of the queue before the batch starts, goes through station D in full.
- **Every other scenario** may leave station D as `not-run`, but only when all its places have passed with every score at 4 or 5. Its report line says "not reviewed blind".
- **When a sampled scenario fails** for a cause that others can share, the whole batch is searched for it.

Stations A, B and C stay mandatory for every scenario. What gets lost: small faults of a picture that no automatic check knows can remain in scenarios outside the sample.

Movement is judged from strips of 12 frames per phase, because a reviewer sees still images and not video. That is why `B6` to `B9` measure motion by number as well.

---

## 4. Defects

| Severity | Meaning | Examples |
| :--- | :--- | :--- |
| **S1** | Teaches something false, or does not work | Wrong event ID, the reviewer reads the wrong attack, crash |
| **S2** | Breaks realism or understanding | Floating crate, hidden subject, copied scene, prop that moves by itself |
| **S3** | Polish | Slightly early label, uneven spacing, one abrupt stop |

A defect states what is wrong, where, and how to see it again. "The animation is weak" is not a defect.

- ❌ "Step 2 does not look realistic."
- ✅ "`B7`, step 2, 6.4 s, director camera: the crate slides onto the belt while the clerk's hand is 0.9 units away. Expected: the hand pushes it."

A defect has one of three states: `OPEN`, `FIXED` or `REJECTED`. `REJECTED` means a false alarm. It needs a second reviewer who is neither the author nor the finder, and a written reason.

---

## 5. Repair Procedure

1. **Reproduce** the defect from its record. If it cannot be reproduced, it stays open and the check itself is examined.
2. **Find the cause** and name its place: content, scene, camera, model kit, motion kit or process.
3. **Repair the cause**, S1 first. Moving the camera to hide a floating crate is not a repair. Neither is deleting the crate, shortening the step, lowering a limit or marking a wrong part as "mounted".
4. **Inspect again.** The failed check runs first. When all of them pass, stations A and B run in full, together with every part of C and D that the change can affect.
5. **Run one complete final round** on the exact version that will be merged. A change to a scene always repeats station D with a new blind reviewer.

### When repair does not converge

| Situation | Action |
| :--- | :--- |
| Something is still open after round 3 | The design is the problem. The scenario returns to `BLUEPRINT` and gets a new physical mechanism. |
| Round 3 passed every picture check, and only repaired facts (station C) or a fault of the tools themselves (station A, cause `process`) are open | The **user** may grant one extra round per design with `extra-round`. All of A and B run again, and the facts are reviewed on that exact version. Nobody else can grant it. |
| The new design also fails 3 rounds | A reserve topic takes the slot, and the reason is recorded. |
| The reserve is empty | Work stops and the user decides. |

No path leads from an open defect to `DONE`, except for S3 defects of station D. If the user decides to leave a scenario as it is, it becomes `KEPT`: its batch closes, its defects stay open on record, and it never counts as finished.

### When the same cause appears twice

If two scenarios share a cause, it is repaired in the kit or the standard, not only in those two. A new automatic check is added for it, and finished scenarios are scanned with that check. Any that fail go back to `REVIEW`.

The record also lists the kit parts a scenario uses. When a kit part changes, station B runs again for every finished scenario that uses it, so a repair in one place cannot quietly break another.

---

## 6. Record

Each scenario has one file, `/docs/roadmap/qc/<scenario-id>.json`. It is written by the tools and reviewers, never by the author.

```ts
interface QcRecord {
  scenarioId: string;
  /** Hash of every file that belongs to the scenario. A mismatch voids the result. */
  inputsHash: string;
  /** Shared model and motion parts, with the version that was inspected. */
  kitParts: Record<string, string>;
  rounds: Array<{
    round: number;
    kind: 'full' | 'repair';
    design: number;
    checks: Record<string, 'pass' | 'fail' | 'not-run'>;
    blindAnswer?: string;
    realismScores?: Record<'shape' | 'proportion' | 'light' | 'place' | 'movement', number>;
    comparison?: { reviewer: string; with: string; ranking: string[]; clearlyWeaker: boolean };
    minutes: number;
  }>;
  defects: Array<{
    id: string;
    check: string;
    severity: 'S1' | 'S2' | 'S3';
    section: string;
    atSeconds?: number;
    camera?: string;
    observed: string;
    expected: string;
    state: 'OPEN' | 'FIXED' | 'REJECTED';
    cause?: 'content' | 'scene' | 'camera' | 'model-kit' | 'motion-kit' | 'process';
    repair?: string;
    foundInRound: number;
    closedInRound?: number;
    rejectedBy?: string;
    rejectionReason?: string;
  }>;
}
```

`roadmap.mjs check` accepts `DONE` only when the hash matches, the last round is `full` with every check at `pass`, and no defect is `OPEN` except S3 defects of station D. Raw frames stay on the machine in an ignored folder. The batch report carries one small sheet per scenario with the final frames, and before and after pictures of S1 and S2 repairs.

---

## 7. Checking the Inspection Itself

An inspection that always says "pass" is worthless, so it is tested first:

- **Planted defects.** `node scripts/qc.mjs selftest` runs copies of a good scene with known faults, and `/lib/qc-record.test.ts` holds the content faults: a floating crate, a hidden subject, a sign under the story card, a teleporting object, a movement without a cause, a copied scene, a wrong event ID and a swapped attack step. Every planted fault must be found before the pilot starts.
- **False alarms.** The untouched `process-hollowing` scenes go through the same checks. Each complaint is examined by hand, and either the limit is corrected or the finding is listed for the user. The benchmark itself is not edited.
- **Known bad scenes.** The Log4Shell and Kerberoasting scenes of 2026-12-22 must fail `A4` and station D.
- **Spot check.** One planted defect is hidden in every batch. If it is missed, the batch stays open until the inspection is repaired and the batch is inspected again.
- **Escaped defects.** A problem found later, by the user or anyone else, becomes a defect record and a new check.

Limits may be made stricter at any time. Making one looser needs a written reason in the batch report.

---

## 8. What the User Sees

Each batch report contains, for every scenario: number of rounds, defects found and repaired by severity, before and after pictures, realism scores and time spent. It ends with the share that passed the first round, the most common cause and what was changed because of it.

More than 20% failing the first full round triggers the stop rule of `ROADMAP-500` section 6. S3 findings alone do not count toward that 20%. They are still repaired, except those of station D, which are only listed.

---

## 9. Commands

All commands start with `node scripts/qc.mjs`. Without arguments it prints the full list.

| Step | Command | Result |
| ---: | :--- | :--- |
| 1 | `author <id> --name <who>` | Names the builder, who can then never review this scenario |
| 2 | `round <id>` | Runs stations A and B and opens a defect for each finding |
| 3 | `open <id>` | Lists the open defects |
| 4 | `repaired <id> <defect> --cause <place> --what "<repair>"` | Records the repair. The defect stays open. |
| 5 | `round <id> --repair` | Inspects again and closes the repaired defects that are gone |
| 6 | `capture <id>` | Frames with and without text, and motion strips |
| 7 | `facts <id>` | The packet for the fact reviewer |
| 8 | `blind <id> --choices <file>` | The packet for a new blind reviewer, with the answer kept elsewhere |
| 9 | `review <id> C\|D --file <answer>` | Files a reviewer's answer. With `--late`, when files changed since the round, it keeps only the defects and none of the passes. |
| 10 | `roadmap.mjs check` | Accepts or refuses `DONE` |
| – | `sets [names]` | Inspects the ready-made places and writes a contact sheet for each |

While a scenario is being built, these commands answer one question quickly and record nothing:

| Question | Command | Time |
| :--- | :--- | ---: |
| Does every hand reach what it holds? | `hands <id> [sections]` | about 15 s, no browser |
| How does the film look at certain seconds? | `glance <id> <sections> --at 1,2.5` | about 35 s |
| How does each clip or board look? | `film <id> [sections]`, with `--surface board` for boards | about 40 s |
| What would the inspection say about one surface? | `look <id> [sections] --surface 3d\|clip\|board` | 10 to 90 s |

After a change to `index.ts`, `sections.ts` or `references.ts`, run `npm run scenarios:registry` before `round`. Otherwise the prepared data is stale and `A1` fails.

The reviewers follow [`FACT-REVIEWER.md`](./reviewers/FACT-REVIEWER.md) and [`BLIND-REVIEWER.md`](./reviewers/BLIND-REVIEWER.md). `selftest`, `facts <id> --plant` and `blind-test` check the inspection itself, as described in section 7. A scenario without Windows event IDs needs named errors: `facts <id> --plant "right=wrong,right=wrong"`.

---

## 10. Acceptance Checklist per Scenario

- [ ] The last round was a full round on the merged version, and all checks passed.
- [ ] Every defect is `FIXED` with evidence, or `REJECTED` by an independent reviewer with a reason. S3 defects of station D may stay open and are listed in the batch report.
- [ ] The final blind reviewer had not seen the scenario before, or the scenario is outside the visual sample and all its places have passed.
- [ ] No limit was loosened and no content removed to pass.
- [ ] The record file is complete and its hash matches.
