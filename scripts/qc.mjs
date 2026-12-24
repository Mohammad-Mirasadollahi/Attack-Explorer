#!/usr/bin/env node
/**
 * Quality control for one scenario (docs/roadmap/QUALITY-CONTROL.md).
 * Run without arguments for the list of commands.
 */
import fs from 'node:fs';
import path from 'node:path';
import { open, pool } from './qc/browser.mjs';
import { verifyCves } from './qc/identifiers.mjs';
import { blindPacket, blindTestPacket, factPacket } from './qc/packets.mjs';
import { CHECKS, ROOT, hashScenario, kitParts, newRecord, readRecord, writeRecord } from './qc/record.mjs';
import { addReview, grantExtraRound, markRepaired, redesign, reject, startRound } from './qc/rounds.mjs';
import { stationA } from './qc/station-a.mjs';

/** Several authors share one machine; each of them then works with fewer browsers. */
const WORKERS = Number(process.env.QC_WORKERS) || 6;
export const FRAMES = path.join(ROOT, '.tmp', 'qc', 'frames');

export async function sectionsOf(b, id) {
  const { page } = await b.page({ s: id, m: 'none' });
  await page.waitForFunction(() => window.__sections);
  const out = await page.evaluate(() => window.__sections());
  await page.close();
  return out;
}

async function stagePage(b, id, key) {
  const p = await b.page({ s: id, k: key, m: '3d' });
  await p.page.waitForFunction(() => window.__qc, null, { timeout: 60000 });
  return p;
}

const asFinding = (errors) =>
  errors.map((e) => ({ check: 'B13', severity: 'S1', observed: `console error: ${e}`, expected: 'No console or WebGL error.' }));

export async function lookStage(b, id, key) {
  const { page, errors } = await stagePage(b, id, key);
  const r = await page.evaluate(() => window.__qc.inspect());
  for (const name of ['section-3d-play-btn', 'section-3d-cutaway-btn']) {
    await page.locator(`[data-testid^="${name}"]`).first().click();
  }
  await page.waitForTimeout(400);
  await page.close();
  return { findings: [...r.findings, ...asFinding(errors)], notes: r.notes };
}

export async function lookClip(b, id, key) {
  const { page, errors } = await b.page({ s: id, k: key, m: 'clip' });
  await page.waitForSelector('[data-testid$="-film"]', { timeout: 30000 });
  await page.waitForTimeout(300);
  const findings = await page.evaluate(() => window.__clip.inspect());
  await page.close();
  return { findings: [...findings, ...asFinding(errors)], notes: [] };
}

export async function lookBoard(b, id, key) {
  const { page, errors } = await b.page({ s: id, k: key, m: 'board' });
  const findings = await page.evaluate(() => window.__board.inspect());
  const area = page.locator('[data-board-active] > div').first();
  await area.locator('canvas').first().waitFor({ timeout: 30000 });
  await page.waitForTimeout(600);
  const box = await area.boundingBox();
  const outside = new Set();
  for (let y = 1; y < 6; y++) {
    for (let x = 1; x < 9; x++) {
      await page.mouse.move(box.x + (box.width * x) / 9, box.y + (box.height * y) / 6);
      await page.waitForTimeout(230);
      const tip = page.locator('.board-excalidraw-tooltip');
      if (!(await tip.count())) continue;
      // The card may close between the two calls; then there is nothing to measure.
      const t = await tip.first().boundingBox({ timeout: 400 }).catch(() => null);
      if (t && (t.x < box.x - 1 || t.y < box.y - 1 || t.x + t.width > box.x + box.width + 1 || t.y + t.height > box.y + box.height + 1)) {
        outside.add((await tip.first().innerText()).split('\n')[0]);
      }
      await page.mouse.move(box.x + 2, box.y + 2);
    }
  }
  for (const t of outside) findings.push({ check: 'B12', severity: 'S3', observed: `the tooltip "${t}" leaves the board`, expected: 'Tooltips stay inside the board.' });
  await page.close();
  return { findings: [...findings, ...asFinding(errors)], notes: [] };
}

/** All rendered checks for the chosen sections: [{ section, surface, findings, notes }]. */
export async function lookAll(b, id, only, surface) {
  const list = (await sectionsOf(b, id)).filter((s) => !only || only.split(',').includes(s.key));
  if (!list.length) throw new Error(`no 3D sections found for ${id}${only ? ` / ${only}` : ''}`);
  const jobs = list.flatMap((s) => [
    ...(s.stage ? [{ section: s.key, surface: '3d', run: () => lookStage(b, id, s.key) }] : []),
    ...(s.clip ? [{ section: s.key, surface: 'clip', run: () => lookClip(b, id, s.key) }] : []),
    ...(s.board ? [{ section: s.key, surface: 'board', run: () => lookBoard(b, id, s.key) }] : []),
  ]).filter((j) => !surface || j.surface === surface);
  return pool(
    jobs.map((j) => async () => {
      try {
        return { section: j.section, surface: j.surface, ...(await j.run()) };
      } catch (e) {
        const crash = { check: 'B13', severity: 'S1', observed: `the ${j.surface} did not run: ${String(e).slice(0, 200)}`, expected: 'It runs.' };
        return { section: j.section, surface: j.surface, findings: [crash], notes: [] };
      }
    }),
    WORKERS
  );
}

export function printFindings(rows) {
  let n = 0;
  for (const r of rows) {
    for (const f of r.findings) {
      n++;
      const where = [r.section, r.surface, f.camera, f.atSeconds !== undefined && `${f.atSeconds.toFixed(1)} s`].filter(Boolean).join(', ');
      console.log(`${f.severity} ${f.check.padEnd(3)} ${where}: ${f.observed}`);
    }
  }
  return n;
}

/** Frames for reviewers. File names carry no scenario name, so a blind reviewer learns nothing from them. */
export async function captureAll(b, id, only) {
  const list = (await sectionsOf(b, id)).filter((s) => s.stage && (!only || only.split(',').includes(s.key)));
  return captureScenes(b, list.map((s) => [id, s.key]), path.join(FRAMES, id));
}

async function captureScenes(b, list, dir, withText = [true, false]) {
  fs.rmSync(dir, { recursive: true, force: true });
  for (const d of ['text', 'silent']) fs.mkdirSync(path.join(dir, d), { recursive: true });
  await pool(
    list.map(([id, key], i) => async () => {
      const { page } = await stagePage(b, id, key);
      const { shots, strip } = await page.evaluate(() => ({ shots: window.__qc.shots, strip: window.__qc.strip }));
      for (const [k, shot] of shots.entries()) {
        for (const text of withText) {
          await page.evaluate(([t, cam, on]) => window.__qc.show(t, cam, on), [shot.t, shot.cam, text]);
          await page.waitForTimeout(120);
          await page.screenshot({ path: path.join(dir, text ? 'text' : 'silent', `scene${i + 1}-${k + 1}-${shot.cam.toLowerCase()}.jpg`), type: 'jpeg', quality: 82 });
        }
      }
      for (const [p, times] of strip.entries()) {
        const cells = [];
        for (const t of times) cells.push(await page.evaluate(([x]) => window.__qc.grab(x, 'DIRECTOR', 480, 280), [t]));
        const sheet = await b.sheet(cells, 4);
        fs.writeFileSync(path.join(dir, 'silent', `scene${i + 1}-strip-phase${p + 1}.jpg`), sheet);
      }
      await page.close();
    }),
    WORKERS
  );
  return dir;
}

/** One contact sheet per section, for the author while building. Moments are shared out over the browsers. */
/** Contact sheet of 2D clips, two pictures per beat, or of whiteboards, one picture each. */
async function film(b, id, only, surface) {
  const out = path.join(FRAMES, id, surface);
  fs.mkdirSync(out, { recursive: true });
  const rows = (await sectionsOf(b, id)).filter((s) => s[surface] && (!only || only.split(',').includes(s.key)));
  await pool(
    rows.map((s) => async () => {
      const { page } = await b.page({ s: id, k: s.key, m: surface });
      if (surface === 'board') {
        await page.locator('[data-board-active] canvas').first().waitFor({ timeout: 30000 });
        await page.waitForTimeout(900);
        await page.locator('[data-board-active]').first().screenshot({ path: path.join(out, `${s.key}.png`) });
        return page.close();
      }
      await page.waitForSelector('[data-testid$="-film"]', { timeout: 30000 });
      await page.waitForTimeout(400);
      const [starts, length] = await page.evaluate(() => [window.__clip.beats(), window.__clip.length()]);
      const at = starts.sort((x, y) => x - y).flatMap((t, i, all) => [t + ((all[i + 1] ?? length) - t) * 0.45, (all[i + 1] ?? length) - 0.1]);
      const shots = [];
      const box = await page.locator('[data-testid$="-film"]').first().boundingBox();
      for (const t of at) {
        await page.evaluate((p) => window.__clip.seek(p), t / length);
        await page.waitForTimeout(120);
        shots.push(`data:image/jpeg;base64,${(await page.screenshot({ type: 'jpeg', quality: 88, clip: box })).toString('base64')}`);
      }
      await page.close();
      fs.writeFileSync(path.join(out, `${s.key}.jpg`), await b.sheet(shots, 2, 920, Math.round((920 * box.height) / box.width)));
    }),
    WORKERS,
  );
  console.log(path.relative(ROOT, out), rows.map((s) => s.key).join(' '));
}

async function glance(b, id, keys, { times, cam = 'DIRECTOR', free }) {
  const jobs = [];
  for (const key of keys) {
    const { page } = await stagePage(b, id, key);
    const end = await page.evaluate(() => window.__qc.strip.at(-1).at(-1));
    await page.close();
    const at = times ?? Array.from({ length: 12 }, (_, i) => (end * (i + 0.3)) / 11.5);
    const parts = Math.min(4, at.length);
    for (let w = 0; w < parts; w++) jobs.push({ key, at: at.map((t, i) => [i, t]).filter(([i]) => i % parts === w), n: at.length });
  }
  const cells = {};
  const took = Date.now();
  await pool(
    jobs.map((j) => async () => {
      const { page } = await stagePage(b, id, j.key);
      const ready = Date.now() - took;
      const each = [];
      for (const [i, t] of j.at) {
        const t1 = Date.now();
        (cells[j.key] ??= [])[i] = await page.evaluate(([x, c, f]) => (f ? window.__qc.free(x, f.slice(0, 3), f.slice(3), 720, 430) : window.__qc.grab(x, c, 720, 430, true)), [t, cam, free]);
        each.push(Date.now() - t1);
      }
      await page.close();
      if (flag('times')) console.log(`${j.key}: page ${ready} ms, pictures ${each.join(' ')} ms`);
    }),
    WORKERS
  );
  const out = path.join(FRAMES, 'glance');
  fs.mkdirSync(out, { recursive: true });
  for (const key of keys) {
    const f = path.join(out, `${key}.jpg`);
    fs.writeFileSync(f, await b.sheet(cells[key], cells[key].length > 6 ? 3 : 2, 640, 382));
    console.log(f);
  }
}

/** Inspects the ready-made places and writes one contact sheet for each: four cameras, one worker per phase. */
async function sets(b, only) {
  const names = fs.readdirSync(path.join(ROOT, 'components/three/kit/sets')).map((f) => `set-${path.basename(f, '.ts')}`).filter((n) => !only || only.split(',').includes(n));
  const out = path.join(FRAMES, 'sets');
  fs.mkdirSync(out, { recursive: true });
  return pool(
    names.map((n) => async () => {
      const { page, errors } = await stagePage(b, n, 'step-1');
      const r = await page.evaluate(() => window.__qc.inspect());
      // A place tells no story, so nothing has to change between its phases.
      const findings = [...r.findings.filter((f) => f.check !== 'B10'), ...asFinding(errors)];
      const cells = [];
      for (const [t, cam] of [[1.6, 'DIRECTOR'], [1.6, 'VIEW_A'], [4.6, 'VIEW_B'], [7.6, 'VIEW_C']]) cells.push(await page.evaluate(([x, c]) => window.__qc.grab(x, c, 720, 430, true), [t, cam]));
      await page.close();
      fs.writeFileSync(path.join(out, `${n}.jpg`), await b.sheet(cells, 2, 720, 430));
      return { section: n, surface: '3d', findings, notes: r.notes };
    }),
    WORKERS
  );
}

/** Sound and faulty planted scenes in random order, to test a blind reviewer whose answers are known. */
async function blindTest(b) {
  const { PLANTED } = await import('./qc/planted-list.mjs');
  const ids = ['planted-people', 'planted-parts', 'planted-floating', 'planted-clipping', 'planted-popin', 'planted-slide'].sort(() => Math.random() - 0.5);
  const frames = await captureScenes(b, ids.map((id) => [id, 'step-1']), path.join(FRAMES, 'blind-test'), [false]);
  return blindTestPacket(ids.map((id) => PLANTED[id].fault), frames);
}

async function selftest() {
  const { PLANTED } = await import('./qc/planted-list.mjs');
  const b = await open(WORKERS);
  const rows = await pool(
    Object.entries(PLANTED).map(([id, p]) => async () => ({ id, ...p, ...(await lookStage(b, id, 'step-1')) })),
    WORKERS
  );
  await b.close();
  let bad = 0;
  for (const r of rows) {
    const got = [...new Set(r.findings.map((f) => f.check))];
    const ok = r.expect ? got.includes(r.expect) : got.length === 0;
    if (!ok) bad++;
    console.log(`${ok ? '✓' : '✗'} ${r.fault} (${r.expect ?? 'nothing'} expected, found ${got.join(', ') || 'nothing'})`);
    if (!ok) printFindings([{ section: r.id, surface: '3d', findings: r.findings }]);
  }
  process.exitCode = bad ? 1 : 0;
}

const B_CHECKS = ['A6', ...CHECKS.B];

/** One run of the automatic inspector, written into the record. */
async function round(id, kind, all) {
  const t = Date.now();
  const record = readRecord(id) ?? newRecord(id);
  const inputsHash = hashScenario(id);
  const code = await stationA(id);
  const ran = CHECKS.A.filter((c) => c !== 'A6');
  let findings = code;
  // A broken build would only produce noise further on. --all goes on anyway, for a full defect list.
  if (!code.length || all) {
    const b = await open(WORKERS);
    const rows = await lookAll(b, id);
    await b.close();
    ran.push(...B_CHECKS);
    findings = [...code, ...rows.flatMap((r) => r.findings.map((f) => ({ ...f, section: r.section, surface: r.surface })))];
  }
  if (hashScenario(id) !== inputsHash) throw new Error('the files changed during the inspection; run it again');
  startRound(record, { kind, ran, findings, inputsHash, kitParts: kitParts(id), minutes: Math.round((Date.now() - t) / 6000) / 10 });
  writeRecord(record);
  summary(record);
}

function summary(record) {
  const r = record.rounds.at(-1);
  const list = (state) => Object.entries(r?.checks ?? {}).filter(([, x]) => x === state).map(([c]) => c).join(' ') || 'none';
  if (r) console.log(`round ${r.round} (${r.kind}, design ${r.design})\n  passed: ${list('pass')}\n  failed: ${list('fail')}\n  not run: ${list('not-run')}`);
  const open = record.defects.filter((d) => d.state === 'OPEN');
  const count = {};
  for (const d of open) count[`${d.severity} ${d.check}`] = (count[`${d.severity} ${d.check}`] ?? 0) + 1;
  console.log(`${open.length} open defects: ${Object.entries(count).sort().map(([k, n]) => `${k} ×${n}`).join(', ') || 'none'}`);
}

const need = (id) => readRecord(id) ?? fail(`no record for ${id}; run "round" first`);
function fail(why) {
  throw new Error(why);
}
const option = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? undefined : process.argv[i + 1];
};
const flag = (name) => process.argv.includes(`--${name}`);
const file = (name) => JSON.parse(fs.readFileSync(option(name) ?? fail(`--${name} <file> is missing`), 'utf8'));
const change = (id, fn) => {
  const r = need(id);
  fn(r);
  writeRecord(r);
  summary(r);
};

const USAGE = `node scripts/qc.mjs <command>
  selftest                                    every planted fault must be found, the sound scenes must pass
  hands <id> [section,section]                 does every hand reach its grip? Seconds, no browser
  sets [set-office,set-archive]               inspects the ready-made places, with one contact sheet for each
  look <id> [section,section] [--surface 3d]  stations A6 and B; prints findings, records nothing
  code <id>                                   station A; prints findings, records nothing
  glance <id> <sections> [--at 1,2.5] [--cam VIEW_A] [--free x,y,z,tx,ty,tz]   quick contact sheet while building
  film <id> [sections] [--surface board]      contact sheets of the clips, or pictures of the whiteboards
  capture <id> [section]                      frames with and without text, and motion strips
  cves                                        verify new CVE identifiers with the official service
  round <id> [--repair] [--all]               run stations A and B and record the result
  author <id> --name <who>                    who built it; this name can never review it
  open <id>                                   list the open defects
  repaired <id> <D-000> --cause <c> --what "…"   the author's repair; the next round closes it
  facts <id> [--plant ["right=wrong,…"]]       packet for the fact reviewer, with planted errors to test the reviewer
  blind <id> --choices <file>                 packet for a blind reviewer
  blind-test                                  packet of planted scenes, to test a blind reviewer
  review <id> C|D --file <answer.json>        file a reviewer's answer; --late keeps only its defects when the files changed
  reject <id> <D-000> --by <who> --why "…"    false alarm, confirmed by a second reviewer
  extra-round <id> --by user --why "…"         one round more, granted by the user, when only repaired facts are open
  redesign <id> --mechanism "…"               after three rounds: new physical mechanism`;

const [cmd, id, section] = process.argv.slice(2);
const t0 = Date.now();
const print = (rows) => {
  const n = printFindings(rows);
  console.log(`${n} findings`);
  process.exitCode = n ? 1 : 0;
};
const withBrowser = async (fn) => {
  const b = await open(WORKERS);
  try {
    return await fn(b);
  } finally {
    await b.close();
  }
};
const commands = {
  selftest,
  hands: async () => {
    const { spawnSync } = await import('node:child_process');
    const r = spawnSync('npx', ['--no-install', 'tsx', 'scripts/qc/hands.ts', id, ...(section ? [section] : [])], { stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, NODE_NO_WARNINGS: '1' } });
    if (r.status) fail('the scene could not be built');
  },
  sets: async () => print(await withBrowser((b) => sets(b, id))),
  look: async () => print(await withBrowser((b) => lookAll(b, id, section?.startsWith('--') ? undefined : section, option('surface')))),
  code: async () => print((await stationA(id)).map((f) => ({ section: f.section, surface: '', findings: [f] }))),
  glance: () => {
    const nums = (name) => option(name)?.split(',').map(Number);
    return withBrowser((b) => glance(b, id, section.split(','), { times: nums('at'), cam: option('cam'), free: nums('free') }));
  },
  film: () => withBrowser((b) => film(b, id, section?.startsWith('--') ? undefined : section, option('surface') ?? 'clip')),
  capture: async () => console.log(path.relative(ROOT, await withBrowser((b) => captureAll(b, id, section)))),
  cves: async () => {
    const found = [];
    const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.(tsx?|json|md)$/.test(e.name) && found.push(...(fs.readFileSync(path.join(d, e.name), 'utf8').match(/CVE-\d{4}-\d{4,}/g) ?? []))));
    for (const d of ['modules', 'lib', 'components', 'docs/roadmap']) walk(path.join(ROOT, d));
    const r = await verifyCves(found);
    console.log(`${r.added} added`, r.refused);
    process.exitCode = r.refused.length ? 1 : 0;
  },
  round: () => round(id, flag('repair') ? 'repair' : 'full', flag('all')),
  author: () => {
    const r = readRecord(id) ?? newRecord(id);
    r.author = option('name') ?? fail('--name is missing');
    writeRecord(r);
  },
  open: () => need(id).defects.filter((d) => d.state === 'OPEN').forEach((d) => console.log(`${d.id} ${d.severity} ${d.check} ${d.section} ${d.surface ?? ''}${d.atSeconds !== undefined ? ` ${d.atSeconds.toFixed(1)} s` : ''}: ${d.observed} → ${d.expected}${d.repair ? ` [repaired: ${d.repair}]` : ''}`)),
  repaired: () => change(id, (r) => markRepaired(r, section, option('cause'), option('what'))),
  facts: async () => console.log((await factPacket(id, option('plant')?.includes('=') ? option('plant') : flag('plant'))).file),
  blind: () => console.log(blindPacket(id, file('choices'), path.join(FRAMES, id)).dir),
  'blind-test': async () => console.log((await withBrowser(blindTest)).dir),
  review: () => change(id, (r) => addReview(r, section, file('file'), hashScenario(id), { late: process.argv.includes('--late') })),
  reject: () => change(id, (r) => reject(r, section, option('by'), option('why'))),
  'extra-round': () => change(id, (r) => grantExtraRound(r, option('by'), option('why'))),
  redesign: () => change(id, (r) => redesign(r, option('mechanism'))),
};
const noId = new Set(['selftest', 'sets', 'cves', 'blind-test']);
if (!commands[cmd] || (!id && !noId.has(cmd))) {
  console.error(USAGE);
  process.exitCode = 1;
} else {
  try {
    await commands[cmd]();
  } catch (e) {
    console.error(`refused: ${e.message}`);
    process.exitCode = 1;
  }
}
console.log(`${((Date.now() - t0) / 1000).toFixed(0)} s`);
