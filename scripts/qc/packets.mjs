/** Material for the two reviewers. Neither packet carries the author's reasoning; the blind one carries no name. */
import { createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './record.mjs';
import { describeScenario } from './station-a.mjs';

const BASE = path.join(ROOT, '.tmp/qc');
const newDir = (kind) => {
  const code = randomBytes(4).toString('hex');
  const dir = path.join(BASE, kind, code);
  fs.mkdirSync(dir, { recursive: true });
  return { code, dir };
};
const saveKey = (code, key) => {
  fs.mkdirSync(path.join(BASE, 'answers'), { recursive: true });
  fs.writeFileSync(path.join(BASE, 'answers', `${code}.json`), `${JSON.stringify(key, null, 2)}\n`);
};

/** Known content faults for testing the fact reviewer: a wrong event ID and two attack steps in the wrong order. */
function plantFaults(d) {
  const text = JSON.stringify(d.scenario);
  const wrong = [['EID 10', 'EID 13'], ['EID 1 ', 'EID 23 '], ['4769', '4771'], ['4662', '4670'], ['4104', '4106']].find(([a]) => text.includes(a));
  if (!wrong) throw new Error('no known event ID to falsify in this scenario: name the wrong facts with --plant "right=wrong,right=wrong"');
  d.scenario = JSON.parse(text.split(wrong[0]).join(wrong[1]));
  const s = d.scenario.stages;
  const words = (x) => ({ title: x.title, mitreTechniqueId: x.mitreTechniqueId, mitreTechniqueName: x.mitreTechniqueName, description: x.description });
  const [one, two] = [words(s[1]), words(s[2])];
  Object.assign(s[1], two);
  Object.assign(s[2], one);
  return [`event ID "${wrong[0]}" was changed to "${wrong[1]}"`, 'the contents of attack steps 2 and 3 were swapped'];
}

export async function factPacket(id, plant = false) {
  const d = await describeScenario(id);
  if (!d) throw new Error(`${id} is not in the catalog`);
  // Pairs chosen by the author are changed everywhere in the packet, so that only a source gives them away.
  const pairs = typeof plant === 'string' ? plant.split(',').map((p) => p.split('=')) : [];
  const faults = pairs.length ? pairs.map(([right, wrong]) => `"${right}" was changed to "${wrong}"`) : plant ? plantFaults(d) : [];
  const { code, dir } = newDir('facts');
  const s = d.scenario;
  const json = (x) => `\`\`\`json\n${JSON.stringify(x, null, 1)}\n\`\`\``;
  const pictures = Object.entries(d.media.sections).map(([key, x]) => ({
    section: key, title: x.title, story: x.storyCue, technical: x.technicalCue, mappings: x.storyMappings,
    phases: x.phases.map((p) => ({ shows: p.storyExcerpt, means: p.technicalParallel })),
    board: { title: d.media.boards[key]?.title, texts: d.media.boards[key]?.skeletons.map((k) => k.text ?? k.label?.text).filter(Boolean), tooltips: d.media.boards[key]?.tooltips },
  }));
  const clipDir = path.join(ROOT, 'components/technical-clip/clips', id);
  const clips = fs.existsSync(clipDir) ? fs.readdirSync(clipDir).filter((f) => f.endsWith('Clip.tsx')).map((f) => `### ${f}\n\n\`\`\`tsx\n${fs.readFileSync(path.join(clipDir, f), 'utf8')}\`\`\``) : [];
  const { stages, telemetry, nodes, processTree, ...rest } = s;
  fs.writeFileSync(
    path.join(dir, 'claims.md'),
    [
      `# Claims to check\n\n${s.name}`,
      `## Attack steps, in order\n\n${json(stages)}`,
      `## Sample logs\n\n${json(telemetry)}`,
      `## Machines and processes\n\n${json({ nodes, processTree })}`,
      `## Everything else\n\n${json(rest)}`,
      `## Step guide\n\n${json(d.guide)}`,
      `## What the pictures and boards say\n\n${json(pictures)}`,
      `## What the 2D clips show and say (their source code)\n\n${clips.join('\n\n')}`,
      `## Sources the scenario names\n\n${json({ attribution: d.attribution, intel: d.intel })}`,
    ].join('\n\n') + '\n'
  );
  const file = path.join(dir, 'claims.md');
  for (const [right, wrong] of pairs) {
    const text = fs.readFileSync(file, 'utf8');
    if (!right || !wrong || !text.includes(right)) throw new Error(`cannot plant "${right}=${wrong}": the packet does not contain it`);
    fs.writeFileSync(file, text.replaceAll(right, wrong));
  }
  saveKey(code, { id, faults });
  return { code, dir, file };
}

function copySilent(frames) {
  const { code, dir } = newDir('blind');
  const silent = path.join(frames, 'silent');
  for (const f of fs.readdirSync(silent)) fs.copyFileSync(path.join(silent, f), path.join(dir, f));
  return { code, dir };
}

export function blindTestPacket(faults, frames) {
  const { code, dir } = copySilent(frames);
  saveKey(code, { faults: Object.fromEntries(faults.map((f, i) => [`scene${i + 1}`, f])) });
  return { code, dir };
}

/**
 * `choices` is { answer, others: [4 close relatives] }, one sentence each.
 * Frames come from "qc.mjs capture"; only the silent ones are handed over.
 */
export function blindPacket(id, choices, frames) {
  if (choices.others?.length !== 4 || !choices.answer) throw new Error('choices needs one answer and four others');
  if (!fs.existsSync(frames)) throw new Error(`no frames; run "node scripts/qc.mjs capture ${id}" first`);
  const { code, dir } = copySilent(frames);
  const order = [choices.answer, ...choices.others].sort((a, b) => {
    const h = (x) => createHash('sha256').update(code + x).digest('hex');
    return h(a) < h(b) ? -1 : 1;
  });
  fs.writeFileSync(path.join(dir, 'choices.txt'), `${order.map((x, i) => `${'ABCDE'[i]}. ${x}`).join('\n')}\n`);
  saveKey(code, { id, correct: 'ABCDE'[order.indexOf(choices.answer)], answer: choices.answer });
  return { code, dir };
}
