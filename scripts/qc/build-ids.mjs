#!/usr/bin/env node
/**
 * Rebuilds scripts/qc/data/attack-ids.json from the official MITRE downloads in one folder:
 *   full.json (Enterprise STIX), ics.json, mobile.json, atlas.yaml
 * Usage: node scripts/qc/build-ids.mjs <folder>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = process.argv[2];
if (!dir) throw new Error('Give the folder that holds full.json, ics.json, mobile.json and atlas.yaml');
const valid = {};
const retired = {};
const version = {};
for (const [file, domain] of [['full.json', 'enterprise'], ['ics.json', 'ics'], ['mobile.json', 'mobile']]) {
  const { objects } = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  version[domain] = objects.find((o) => o.type === 'x-mitre-collection')?.x_mitre_version ?? 'unknown';
  const own = new Map();
  const tactics = new Map(objects.filter((o) => o.type === 'x-mitre-tactic').map((o) => [o.x_mitre_shortname, o.name]));
  for (const o of objects) {
    const id = o.external_references?.find((r) => /^mitre/.test(r.source_name) && r.external_id)?.external_id;
    // Old mitigations reused technique numbers, so only real techniques may claim a T number.
    const fits = { 'attack-pattern': /^T\d/, 'x-mitre-tactic': /^TA/, 'course-of-action': /^M\d/, 'x-mitre-detection-strategy': /^DET/ }[o.type];
    if (id && fits?.test(id)) own.set(o.id, { id, o });
  }
  const next = new Map(objects.filter((o) => o.type === 'relationship' && o.relationship_type === 'revoked-by').map((r) => [r.source_ref, r.target_ref]));
  for (const { id, o } of own.values()) {
    if (o.revoked || o.x_mitre_deprecated) {
      let to = o.id;
      while (next.has(to) && own.get(to)?.o.revoked) to = next.get(to);
      retired[id] = { name: o.name, now: to === o.id ? null : (own.get(to)?.id ?? null) };
      continue;
    }
    const t = (o.kill_chain_phases ?? []).map((p) => tactics.get(p.phase_name)).filter(Boolean);
    valid[id] = t.length ? [o.name, ...t] : [o.name];
  }
}
for (const id of Object.keys(valid)) delete retired[id];
const atlas = fs.readFileSync(path.join(dir, 'atlas.yaml'), 'utf8');
for (const m of atlas.matchAll(/^\s*-?\s*id: (AML\.(?:T|TA|M)\d{4}(?:\.\d{3})?)\s*\n\s*name: ['"]?(.+?)['"]?\s*$/gm)) valid[m[1]] = [m[2]];
const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
const lines = (o) => Object.entries(sorted(o)).map(([k, x]) => `    ${JSON.stringify(k)}: ${JSON.stringify(x)}`).join(',\n');
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data/attack-ids.json');
fs.writeFileSync(out, `{\n  "version": ${JSON.stringify(version)},\n  "valid": {\n${lines(valid)}\n  },\n  "retired": {\n${lines(retired)}\n  }\n}\n`);
console.log(version, Object.keys(valid).length, 'valid', Object.keys(retired).length, 'retired', Object.keys(valid).filter((k) => k.startsWith('AML')).length, 'ATLAS');
