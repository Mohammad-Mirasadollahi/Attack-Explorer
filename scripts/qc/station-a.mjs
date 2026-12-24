/** Station A of docs/roadmap/QUALITY-CONTROL.md: code and content. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';
import { checkIdentifiers } from './identifiers.mjs';
import { ROOT, scenarioFiles } from './record.mjs';
import { SIMILARITY_LIMIT, sceneSimilarity } from './similarity.mjs';

const TMP = path.join(ROOT, '.tmp/qc');
const run = (cmd, args) =>
  new Promise((done) => {
    let out = '';
    const p = spawn(cmd, args, { cwd: ROOT, env: { ...process.env, FORCE_COLOR: '0' } });
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => done({ code, out }));
  });
const testFiles = () => {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  return ['lib', 'modules'].flatMap((d) => walk(path.join(ROOT, d))).filter((f) => f.endsWith('.test.ts')).map((f) => path.relative(ROOT, f));
};

export async function describeScenario(id) {
  const outfile = path.join(TMP, `station-a-source-${process.pid}.mjs`);
  fs.mkdirSync(TMP, { recursive: true });
  await esbuild.build({ entryPoints: [path.join(ROOT, 'scripts/qc/station-a-source.ts')], bundle: true, format: 'esm', platform: 'node', outfile, alias: { '@': ROOT }, logLevel: 'error' });
  const { describe } = await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
  fs.rmSync(outfile, { force: true });
  return describe(id);
}

const f = (check, severity, observed, expected, section) => ({ check, severity, observed, expected, section: section ?? 'package' });

async function a1(id) {
  const own = scenarioFiles(id).filter((x) => /\.tsx?$/.test(x)).map((x) => path.relative(ROOT, x));
  const [tests, lint, types] = await Promise.all([
    run('npx', ['--no-install', 'tsx', '--test', ...testFiles()]),
    run('npx', ['--no-install', 'eslint', ...own]),
    run('npx', ['--no-install', 'tsc', '--noEmit', '-p', '.']),
  ]);
  const out = [];
  if (tests.code) for (const m of tests.out.matchAll(/^\s*not ok \d+ - (.*)$/gm)) out.push(f('A1', 'S1', `test fails: ${m[1]}`, 'All tests pass.'));
  if (lint.code) out.push(f('A1', 'S2', `eslint: ${lint.out.trim().split('\n').slice(0, 4).join(' ').slice(0, 300)}`, 'No lint finding.'));
  // Test files are not part of the site; the tests themselves already ran above.
  for (const l of types.out.split('\n').filter((x) => x.includes('error TS') && !/\.test\.tsx?\(/.test(x))) out.push(f('A1', 'S1', l.slice(0, 220), 'The type check passes.'));
  return out;
}

function a4(id, steps) {
  const rows = sceneSimilarity([id]);
  const out = rows
    .filter((r) => r.score >= SIMILARITY_LIMIT)
    .map((r) => {
      const file = path.basename(r.scene);
      return f('A4', 'S2', `${file} is ${r.score.toFixed(2)} similar to ${r.other}`, 'Below 0.50: a set and mechanism of its own.', file.startsWith('memory') ? 'memory-forensics' : file.replace('-scene.ts', ''));
    });
  // A scene under another file name would escape the comparison. The benchmark keeps all scenes in one file.
  const named = rows.filter((r) => /step-\d+-scene/.test(r.scene)).length;
  if (named < steps && id !== 'process-hollowing') out.push(f('A4', 'S2', `only ${named} of ${steps} steps have a three/step-<n>-scene.ts file`, 'One file per step, so it can be compared.'));
  return out;
}

function a3(d) {
  const out = [];
  const need = d.scenario.stages.map((_, i) => `step-${i + 1}`);
  for (const key of ['briefing', ...need]) {
    if (!d.media.sections[key]) out.push(f('A3', 'S1', `${key} has no 3D scene`, 'Every step has one.', key));
    if (!d.media.boards[key]) out.push(f('A3', 'S1', `${key} has no whiteboard`, 'Every step has one.', key));
    if (key !== 'briefing' && !d.media.clips.includes(key)) out.push(f('A3', 'S1', `${key} has no 2D clip`, 'Every step has one.', key));
  }
  // The page prepares the data. These three must reach the reader as they were written.
  const shown = d.shownTree.filter((x) => !d.authoredTree.includes(x));
  if (shown.length) out.push(f('A3', 'S1', `the page shows another process tree than the scenario defines: ${shown.join(', ')}`, 'The real parents, on three levels at least (for example systemd, service, shell).'));
  for (const a of d.arrows) {
    if (!a.named.some(([from, to]) => from === a.from && to === a.to)) out.push(f('A3', 'S1', `arrow ${a.step} of the main diagram joins "${a.from}" and "${a.to}", which no event of step ${a.step} names`, 'Each step has one event between two nodes that no earlier step has joined.', `step-${a.step}`));
  }
  if (!d.scenario.affectedHost && d.scenario.id !== 'process-hollowing') out.push(f('A3', 'S1', 'affectedHost is missing, so the page names the host of another scenario', 'Name, address, system and kind of the affected host.'));
  const texts = d.scenario.telemetry.map((e) => e.explanation);
  if (new Set(texts).size < texts.length && d.scenario.id !== 'process-hollowing') out.push(f('A3', 'S2', 'several events show the same explanation', 'Each event explains itself. Set ownEventTexts and write one text per event.'));
  if (d.borrowedSources) out.push(f('A3', 'S1', 'the scenario shows the sources of another scenario', 'It has its own references.ts.'));
  return out;
}

function a5(id, d) {
  const texts = scenarioFiles(id).map((x) => [path.relative(ROOT, x), fs.readFileSync(x, 'utf8')]);
  texts.push(['sources', JSON.stringify({ a: d.attribution, i: d.intel })]);
  const seen = new Set();
  return texts
    .flatMap(([name, text]) => checkIdentifiers(text, name))
    .filter((x) => !seen.has(x.observed) && seen.add(x.observed))
    .map((x) => ({ ...x, section: 'package' }));
}

/** All station A findings except A6, which needs the rendered scene and runs with station B. */
export async function stationA(id) {
  const d = await describeScenario(id);
  if (!d) return [f('A3', 'S1', `${id} is not in the catalog`, 'Run npm run scenarios:registry.')];
  const one = await a1(id);
  return [...one, ...d.violations.map((v) => f('A2', 'S2', v, 'No violation.')), ...a3(d), ...a4(id, d.scenario.stages.length), ...a5(id, d)];
}
