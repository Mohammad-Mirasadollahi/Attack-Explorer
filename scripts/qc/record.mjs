/**
 * Quality records for docs/roadmap/QUALITY-CONTROL.md: docs/roadmap/qc/<id>.json.
 * Reviewers and tools write them through scripts/qc.mjs; roadmap.mjs reads them.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const CHECKS = {
  A: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
  B: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12', 'B13'],
  C: ['C1', 'C2', 'C3', 'C4', 'C5'],
  D: ['D1', 'D2', 'D3', 'D4', 'D5'],
};
export const ALL_CHECKS = Object.values(CHECKS).flat();
export const MAX_ROUNDS_PER_DESIGN = 3;
const MIN_SOURCES = 3;
const SETS_FILE = 'docs/roadmap/qc/sets.json';
const SETS_DIR = `components/three/kit/sets/`;
const KIT_DIR = 'components/three/kit';

export const recordPath = (id, root = ROOT) => path.join(root, 'docs/roadmap/qc', `${id}.json`);

export function readRecord(id, root = ROOT) {
  const file = recordPath(id, root);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
}

export function writeRecord(record, root = ROOT) {
  const file = recordPath(record.scenarioId, root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(record, null, 2)}\n`);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
    .sort();
}

const sha = (parts) => {
  const h = createHash('sha256');
  for (const p of parts) h.update(p).update('\0');
  return h.digest('hex').slice(0, 16);
};

/** Every file that belongs to one scenario: its package and its 2D clips. */
export function scenarioFiles(id, root = ROOT) {
  return [
    ...walk(path.join(root, 'modules/scenarios', id)),
    ...walk(path.join(root, 'components/technical-clip/clips', id)),
  ];
}

export function hashScenario(id, root = ROOT) {
  return sha(scenarioFiles(id, root).flatMap((f) => [path.relative(root, f), fs.readFileSync(f)]));
}

function resolveKitImport(from, spec, root) {
  const base = spec.startsWith('@/') ? path.join(root, spec.slice(2)) : path.resolve(path.dirname(from), spec);
  return [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')].find(
    (f) => fs.existsSync(f) && fs.statSync(f).isFile()
  );
}

/** Shared kit files the scenario reaches, directly or through other kit files, with their hashes. */
export function kitParts(id, root = ROOT) {
  const kit = path.join(root, KIT_DIR) + path.sep;
  const seen = new Set();
  const queue = scenarioFiles(id, root).filter((f) => /\.tsx?$/.test(f));
  while (queue.length) {
    const file = queue.pop();
    for (const m of fs.readFileSync(file, 'utf8').matchAll(/from\s+'([^']+)'|import\(\s*'([^']+)'/g)) {
      const spec = m[1] ?? m[2];
      if (!/^(@\/|\.)/.test(spec)) continue;
      const hit = resolveKitImport(file, spec, root);
      if (!hit || !hit.startsWith(kit) || seen.has(hit)) continue;
      seen.add(hit);
      queue.push(hit);
    }
  }
  return Object.fromEntries([...seen].sort().map((f) => [path.relative(root, f), sha([fs.readFileSync(f)])]));
}

export function newRecord(id) {
  return { scenarioId: id, author: null, inputsHash: null, kitParts: {}, sources: [], rounds: [], defects: [] };
}

/** A small fault that a blind reviewer noted. It stays on record and in the batch report, but does not stop DONE. */
export const onlyNoted = (d) => d.severity === 'S3' && CHECKS.D.includes(d.check);

/** True when the first full round found something worse than polish. */
export function failedFirstRound(record) {
  return record.defects.some((d) => d.foundInRound === 1 && d.severity !== 'S3' && d.state !== 'REJECTED');
}

/**
 * Why the blind review of this scenario may not be left out. Empty means it may.
 * Allowed only in batches with a visual sample, for a scenario outside the sample, whose scenes all stand in sets
 * that a blind reviewer has passed in exactly this version.
 */
export function blindReviewNeeded(id, sample, root = ROOT) {
  if (!sample?.length) return ['its batch has no visual sample'];
  if (sample.includes(id)) return ['it is in the visual sample of its batch'];
  const file = path.join(root, SETS_FILE);
  const passed = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const used = Object.entries(kitParts(id, root)).filter(([f]) => f.startsWith(SETS_DIR));
  if (!used.length) return ['it uses no reviewed set'];
  return used
    .filter(([f, hash]) => !(passed[f]?.hash === hash && passed[f].reviewer && Object.values(passed[f].realismScores ?? {}).length === 5 && Object.values(passed[f].realismScores).every((s) => s >= 4)))
    .map(([f]) => `${f} has not passed a blind review in this version`);
}

/** Everything that stands between this record and DONE. Empty means the scenario may be DONE. `sample`: visual sample of its batch. */
export function blockers(id, root = ROOT, sample = undefined) {
  const r = readRecord(id, root);
  if (!r) return [`no quality record at docs/roadmap/qc/${id}.json`];
  const out = [];
  if (!((r.sources?.length ?? 0) >= MIN_SOURCES)) out.push(`fewer than ${MIN_SOURCES} opened sources`);

  const last = r.rounds.at(-1);
  if (!last) out.push('never inspected');
  else {
    if (last.kind !== 'full') out.push(`round ${last.round} was a repair round; a full round must come last`);
    const needed = blindReviewNeeded(id, sample, root);
    const excused = (c) => CHECKS.D.includes(c) && last.checks[c] === 'not-run' && !needed.length;
    const notPassed = ALL_CHECKS.filter((c) => last.checks[c] !== 'pass' && !excused(c));
    if (sample?.length && notPassed.some((c) => CHECKS.D.includes(c)) && needed.length) out.push(`a blind review is needed: ${needed.join('; ')}`);
    if (notPassed.length) out.push(`round ${last.round} did not pass ${notPassed.join(', ')}`);
  }
  if (r.rounds.length && r.rounds[0].kind !== 'full') out.push('the first round was not a full round');

  const reviewers = r.rounds.map((x) => x.blindReviewer).filter(Boolean);
  if (new Set(reviewers).size !== reviewers.length) out.push('a blind reviewer was used twice');
  if (r.author && r.rounds.some((x) => Object.values(x.reviewers ?? {}).includes(r.author) || x.blindReviewer === r.author)) {
    out.push('the author reviewed their own scenario');
  }

  for (const d of r.defects) {
    if (d.state === 'OPEN' && onlyNoted(d)) continue;
    if (d.state === 'OPEN') out.push(`defect ${d.id} (${d.severity}, ${d.check}) is open: ${d.observed}`);
    else if (d.state === 'FIXED') {
      if (!d.repair || !d.cause) out.push(`defect ${d.id} is closed without a cause and a repair`);
      if (!(d.closedInRound > d.foundInRound)) out.push(`defect ${d.id} was closed without a later inspection`);
    } else if (d.state === 'REJECTED') {
      if (!d.rejectionReason || !d.rejectedBy) out.push(`defect ${d.id} is rejected without a reviewer and a reason`);
      else if (d.rejectedBy === r.author || d.rejectedBy === d.foundBy) out.push(`defect ${d.id} was rejected by its author or finder`);
    } else out.push(`defect ${d.id} has unknown state ${d.state}`);
  }

  if (r.inputsHash !== hashScenario(id, root)) out.push('files changed after the inspection; the result is void');
  const kit = kitParts(id, root);
  const changed = [...new Set([...Object.keys(kit), ...Object.keys(r.kitParts ?? {})])].filter((k) => kit[k] !== r.kitParts?.[k]);
  if (changed.length) out.push(`shared parts changed after the inspection: ${changed.join(', ')}`);
  return out;
}
