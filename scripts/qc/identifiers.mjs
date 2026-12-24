/** Check A5: every ATT&CK, ATLAS and CVE identifier exists, is current and carries its own name. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
const load = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
export const ATTACK = load('attack-ids.json');
export const CVES = load('cves.json').published;

const ID = /(?<![\w.-])(?:AML\.(?:TA?|M)\d{4}(?:\.\d{3})?|TA0\d{3}|T[01]\d{3}(?:\.\d{3})?|M[01]\d{3}|DET\d{4})(?![\w-]|\.\d)/g;
const lineOf = (text, at) => text.slice(0, at).split('\n').length;
/** 'Parent: Child' for a sub-technique. */
export function fullName(id) {
  const [parent, sub] = id.replace('AML.', 'AML_').split('.');
  const p = ATTACK.valid[parent.replace('AML_', 'AML.')]?.[0];
  const own = ATTACK.valid[id]?.[0];
  return sub && p ? `${p}: ${own}` : own;
}

export function checkIdentifiers(text, file) {
  const out = [];
  const add = (at, severity, observed, expected) => out.push({ check: 'A5', severity, observed: `${file}:${lineOf(text, at)}: ${observed}`, expected });
  for (const m of text.matchAll(ID)) {
    const id = m[0];
    if (ATTACK.valid[id]) continue;
    const old = ATTACK.retired[id];
    if (old) add(m.index, 'S1', `${id} (${old.name}) is retired`, old.now ? `Use ${old.now} (${fullName(old.now)}).` : 'MITRE names no successor; choose a current technique.');
    else add(m.index, 'S1', `${id} does not exist`, 'Use an identifier from the official MITRE data.');
  }
  for (const m of text.matchAll(/techniques\/(T\d{4})\/(\d{3})/g)) {
    const id = `${m[1]}.${m[2]}`;
    if (!ATTACK.valid[id]) add(m.index, 'S1', `the link to ${id} leads to a retired or missing page`, `Link to ${ATTACK.retired[id]?.now ?? 'a current technique'}.`);
  }
  // A record that pairs an ID with a name must use the official name; detail may follow in brackets.
  const records = [
    ...text.matchAll(/\bid: '((?:AML\.)?T\d{4}(?:\.\d{3})?)',\s*name: '((?:[^'\\]|\\.)*)'(?:,\s*tactic: '([^']*)')?/g),
    ...text.matchAll(/"id":"((?:AML\.)?T\d{4}(?:\.\d{3})?)","name":"((?:[^"\\]|\\.)*)"(?:,"tactic":"([^"]*)")?/g),
  ];
  records.push(...text.matchAll(/mitreTechniqueId: '(T\d{4}(?:\.\d{3})?)',\s*mitreTechniqueName: '((?:[^'\\]|\\.)*)'/g));
  for (const m of records) {
    const [, id, name, tactic] = m;
    const known = ATTACK.valid[id];
    if (!known) continue;
    const plain = name.replace(/\s*\(.*\)$/, '');
    if (plain !== known[0] && plain !== fullName(id)) add(m.index, 'S2', `${id} is called "${name}"`, `Its official name is "${fullName(id)}". Put details in brackets after it.`);
    const tactics = known.slice(1);
    if (tactic && tactics.length && !tactic.split(/\s*[/,&]\s*/).every((t) => tactics.includes(t))) {
      add(m.index, 'S2', `${id} is filed under "${tactic}"`, `Its official tactics are ${tactics.join(' / ')}.`);
    }
  }
  for (const m of text.matchAll(/CVE-\d{4}-\d{4,}/g)) {
    if (!CVES[m[0]]) add(m.index, 'S1', `${m[0]} is not in the list of verified CVE records`, 'Run "node scripts/qc.mjs cves"; it asks the official CVE service.');
  }
  return out;
}

/** Asks the official CVE service about identifiers that are not verified yet. Sends only the identifiers. */
export async function verifyCves(ids) {
  const store = load('cves.json');
  const missing = [...new Set(ids)].filter((id) => !store.published[id]);
  const refused = [];
  let next = 0;
  const one = async (id) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r = await fetch(`https://cveawg.mitre.org/api/cve/${id}`, { signal: AbortSignal.timeout(12000) });
        if (r.status === 404) return refused.push(`${id}: no such record`);
        if (!r.ok) continue;
        const j = await r.json();
        if (j.cveMetadata.state !== 'PUBLISHED') return refused.push(`${id}: ${j.cveMetadata.state}`);
        const cna = j.containers?.cna ?? {};
        store.published[id] = (cna.title ?? cna.descriptions?.find((d) => d.lang?.startsWith('en'))?.value ?? '').replace(/\s+/g, ' ').slice(0, 110);
        return;
      } catch { /* try again */ }
    }
    refused.push(`${id}: the CVE service did not answer`);
  };
  await Promise.all(Array.from({ length: 8 }, async () => { while (next < missing.length) await one(missing[next++]); }));
  store.published = Object.fromEntries(Object.entries(store.published).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })));
  fs.writeFileSync(path.join(DATA, 'cves.json'), `${JSON.stringify(store, null, 1)}\n`);
  return { added: missing.length - refused.length, refused };
}
