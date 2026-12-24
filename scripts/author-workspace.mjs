#!/usr/bin/env node
/**
 * A copy of the project for the author of one scenario, so that several scenarios are built at the same time
 * and a half-finished one never breaks the tests of another.
 *
 *   node scripts/author-workspace.mjs create <id>    copy the current files, uncommitted ones included
 *   node scripts/author-workspace.mjs update <id>    bring newer shared files into an existing copy
 *   node scripts/author-workspace.mjs collect <id>   take over the scenario's own files, nothing else
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, id] = process.argv.slice(2);
if (!['create', 'update', 'collect'].includes(cmd) || !/^[a-z0-9-]+$/.test(id ?? '')) {
  console.error('usage: author-workspace.mjs create|update|collect <scenario id>');
  process.exit(1);
}
const copy = path.join(ROOT, '.tmp/authors', id);
/** What belongs to the author. Everything else is shared and only the integrator changes it. */
const OWN = [`modules/scenarios/${id}`, `components/technical-clip/clips/${id}`];
const OWN_FILES = [`docs/roadmap/qc/${id}.json`];
const rsync = (...args) => {
  const r = spawnSync('rsync', ['-a', ...args], { stdio: 'inherit' });
  if (r.status) process.exit(r.status ?? 1);
};
const blueprints = (root) => {
  const dir = path.join(root, 'docs/screenplays/bespoke');
  return fs.readdirSync(dir).filter((f) => f.replace(/^\d+-/, '') === `${id}.md`).map((f) => `docs/screenplays/bespoke/${f}`);
};

if (cmd === 'collect') {
  if (!fs.existsSync(path.join(copy, OWN[0], 'index.ts'))) throw new Error(`nothing to collect in ${copy}`);
  for (const d of OWN) rsync('--delete', `${path.join(copy, d)}/`, `${path.join(ROOT, d)}/`);
  for (const f of [...OWN_FILES, ...blueprints(copy)]) if (fs.existsSync(path.join(copy, f))) fs.copyFileSync(path.join(copy, f), path.join(ROOT, f));
} else {
  if (cmd === 'create' && fs.existsSync(copy)) throw new Error(`${copy} exists already; use update`);
  fs.mkdirSync(copy, { recursive: true });
  const skip = ['node_modules', '.git', '.next', '.open-next', '.wrangler', '.tmp', '.env*', '.dev.vars', '*.tsbuildinfo'];
  if (cmd === 'update') skip.push(...OWN, ...OWN_FILES, ...blueprints(copy), '*.generated.*', 'public/scenario-data', 'modules/scenarios/all-*.ts');
  rsync(...skip.flatMap((s) => ['--exclude', s.includes('/') ? `/${s}` : s]), `${ROOT}/`, `${copy}/`);
  // Files that are gone from the other scenarios must go from the copy too. What is excluded here is never deleted.
  if (cmd === 'update') rsync('--delete', '--exclude', `/${id}/`, '--exclude', '*.generated.*', '--exclude', 'all-*.ts', `${ROOT}/modules/scenarios/`, `${copy}/modules/scenarios/`);
  for (const d of ['node_modules', 'scripts/qc/node_modules']) if (!fs.existsSync(path.join(copy, d))) fs.symlinkSync(path.join(ROOT, d), path.join(copy, d));
}
console.log(cmd, path.relative(ROOT, copy));
