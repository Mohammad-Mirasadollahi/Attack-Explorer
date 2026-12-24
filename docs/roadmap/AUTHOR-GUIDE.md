# Guide for the Author of One Scenario (`ROADMAP-500-AUTHOR`)

> **Document ID**: `ROADMAP-500-AUTHOR` · **Status**: Active since `B02`.  
> **Scope**: How one author builds or rebuilds one scenario with ready-made places, while other authors work at the same time.  
> **Related Standards**: [`ROADMAP-500`](./ROADMAP-500.md), [`QC-500`](./QUALITY-CONTROL.md), [`MOD-18`](../standards/18-per-section-standalone-3d-diorama-and-engine-standard.md)

---

## 1. Your Workspace

You work in your own copy of the project, `.tmp/authors/<id>/`. Run every command there and set `QC_WORKERS=3`, because other authors render on the same machine. You may change only:

- `modules/scenarios/<id>/**`
- `components/technical-clip/clips/<id>/**`
- `docs/screenplays/bespoke/<number>-<id>.md` and `docs/roadmap/qc/<id>.json`

If a shared file must change (kit, `lib`, tests), do not change it. Report the file, the fault and the change you need. Never run Git commands that write.

---

## 2. Order of Work

| Step | What | Done when |
| ---: | :--- | :--- |
| 1 | **Sources.** Open at least 3 primary sources (vendor documentation, original research, advisory) and vendor source code for log fields. | You noted the passage for every event ID, field, command, version and date |
| 2 | **Plan.** One page in the blueprint file: the story, and for each section the place, the people, the props, what each phase changes and what causes it. | Each step shows its own mechanism, in another place than the step before |
| 3 | **Text.** `index.ts`, `telemetry.ts`, `references.ts`, `sections.ts` | `npm run -s scenarios:registry` runs |
| 4 | **Scenes.** `three/overview-scene.ts`, `three/step-<n>-scene.ts`, `three/memory-diff-scene.ts` | `hands` is clean and `glance` shows what the plan says |
| 5 | **Clips and boards.** | `film` for both shows readable, separate items |
| 6 | **Inspection.** `look <id>`, `hands <id>` and `code <id>`, then repair | All three report nothing. The integrator then has the facts reviewed and runs `round <id> --all` |

Repair every finding at its cause. Never lower a limit, delete content or declare a moving part "mounted" to pass.

The scenario `log4shell-dfir` is the pattern for the structure of every file. Copy its structure, not its story: a scene that repeats another one fails `A4`. Old files of a rebuilt scenario (`choreography.ts`, its test, `scene-builders.ts`, `step-scene-builders.ts`) are deleted. Their texts are unverified: check each fact again.

---

## 3. Places

`Stage` in `/components/three/kit/stage.ts` holds one scene. The places in `/components/three/kit/sets/` build architecture and furniture into it and return their furniture, `spots` (where a person stands and where the hands work) and `views` (four camera presets that suit the empty place).

```ts
const s = new Stage(materials);
const room = office(s, { wall: 0xd9e2ea });
const clerk = s.person({ name: 'clerk', top: 'shirt', hair: 'bun' }, room.spots.desk.stand);
const play = new Choreography().add(clerk);
// props, walks, carries, reaches …
markSubject(clerk.root, [0, 1, 2]);
return s.scene(play, [s.anchor(0, 1.2, 0), s.anchor(1, 1.4, 0)], (t) => { /* lamps, screens */ });
```

| Place | Use it for |
| :--- | :--- |
| `office` | Someone works at a desk, a visitor in front, window to the street |
| `counter-hall` | Asking for something and getting it over a counter, pigeon-holes behind |
| `workshop` | Making, copying, forcing something on a bench |
| `archive` | Looking something up, copying records, comparing files |
| `server-room` | Machines, racks, plugging and unplugging |
| `gatehouse` | Checking who may enter, sliding door, room behind it |
| `mail-room` | Things that travel on a belt, sorting, packing |
| `corridor` | Choosing or trying doors, cabinets behind them |
| `control-room` | Watching, alarms, responding |
| `evidence-lab` | Comparing two objects side by side (memory forensics) |

- Import a place from its own file. The record then depends only on the places you use.
- Use at least four different places in one scenario. A place may return with another task and other props.
- Change colours with the options, and add the props that make the place belong to your story.
- The mechanism must be yours: at least two props per step that no other scenario has, and a movement that shows what is swapped, forged, copied or fooled.
- Move the cameras closer to the action than the default views. A subject of 25% to 60% of the frame reads best.

---

## 4. Mistakes of the Pilot

- Choose the story so that the silent pictures mean this attack and not a related one. Ask: what else could these pictures show?
- Avoid telephones and pens. They cost more rounds than anything else. Carry boxes, cards, keys, folders, stamps and levers instead.
- Nobody wears a headscarf, a hijab, a hood or cloth around head or neck, nor anything that looks like one. The attacker is known by a red jacket and a dark red cap.
- Two to three people per scene are enough. A person has about 38,000 triangles, and a scene stays below 300,000.
- Hands work within 0.5 m of the body and between 0.7 and 1.4 m height. Read the rules under "Scenes Built With the Kit" in `MOD-18` before the first scene.
- The log story must fit together: a time, address, process ID or name is the same in text, log, clip and board.
- Every event has its own explanation (`ownEventTexts: true`), and every arrow of the main diagram has an event between the same two nodes.
- Section stories contain no technical words. Texts are in plain English with short sentences.


### Mistakes of `B02`

- **Rounds.** Run `look` and `hands` after your first finished scene, not after the last one. Do not start or stop `round` yourself: the integrator runs it in the main project once the facts are approved, because only three rounds exist.
- **Node roles.** The main diagram takes icon, name and zone from the `role` of each of the six nodes. Choose the role that is true for the node.
- **CVE numbers.** Name a CVE only when the attack uses that flaw. Many attacks use none; then `cves` stays empty.
- **Explanations in brackets.** Write a real sentence of your own. Nothing is generated from other fields any more.
- **Counters and identifiers.** Packet counters, record numbers, logon IDs, process IDs and connection IDs must grow or repeat as the product does it. Read the source code of the tool for this.
- **Time windows.** Counted values must belong to the window that the rule produces, and the threshold is the same in rule, text and board.
- **State of a computer.** A computer that was isolated cannot make the next log entry. A stolen account cannot do the repair.
- **Version of the system.** A field value must fit the Windows version that writes it, not only the newest documentation page.
- **Rules.** Bind a name to its field. A bare keyword also matches the computer name in every event header.
- **Corrections.** After a correction search text, log, board, clip, picture phases and screenplay for the old value.
- **Cameras.** Heads and working hands stay in the picture in every view, also in `VIEW_A` to `VIEW_C`. Name the person as part of the subject instead of moving closer.

### What Blind Reviewers Reject

- **Distance.** A person stands close to the work. A trunk that leans more than 25 degrees, or a wrist that folds sharply, reads as wrong.
- **Holds.** The kit chooses the hold. Give the grip point on the thing itself, use both hands for anything larger than a book, and check each hold enlarged.
- **Hidden hands.** Leave free space around everything that a hand grips. A hand must not vanish behind the next object.
- **Real sizes.** A key is as long as a finger. If a thing is too small to see, move the camera closer and leave the thing as it is.
- **Visible result.** Show the outcome of each phase: the lock hangs open, the lamp is on, the box is empty. A change of a few centimetres is not seen.
- **Idle people.** Someone who waits or works beside the action does something small: turns a page, looks up, moves a hand. Nobody stares into the camera at the end of a phase.
- **Lamps.** A lamp has a socket and shading. A flat bright disc looks pasted on.
- **Shadows and walls.** No shadow without a visible source, and no empty room that only consists of walls.
- **Clocks.** Hands of a clock do not race while a person moves at normal speed.
- **Walks.** Start and end a phase in a normal step, and keep the person whole in the picture.

---

## 5. Report

End with: rounds and what failed in each, open points, shared changes you need, and the minutes spent on sources, text, scenes, clips and boards, and repair.
