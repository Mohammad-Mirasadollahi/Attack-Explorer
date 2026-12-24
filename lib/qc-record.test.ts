import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateMarkdownDocumentStandard } from './documentation-standards';
import { scenarioMedia } from './scenario-media';
import { ATTACK_SCENARIOS } from './attack-scenarios';
import { checkIdentifiers } from '../scripts/qc/identifiers.mjs';
import { ALL_CHECKS, CHECKS, blockers, hashScenario, kitParts, newRecord, writeRecord } from '../scripts/qc/record.mjs';
import { addReview, grantExtraRound, markRepaired, redesign, reject, startRound } from '../scripts/qc/rounds.mjs';
import { sceneSimilarity } from '../scripts/qc/similarity.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const AB = [...CHECKS.A, ...CHECKS.B];
const crate = { check: 'B4', severity: 'S2', section: 'step-2', surface: '3d', observed: 'crate floats 0.30 m up', expected: 'It rests on the table.' };
const run = (r: unknown, findings: object[] = [], kind = 'full') =>
  startRound(r, { kind, ran: AB, findings, inputsHash: 'h', kitParts: {}, minutes: 1 });
const pass = (station: 'C' | 'D') => Object.fromEntries(CHECKS[station].map((c: string) => [c, 'pass']));
const scores = { shape: 4, proportion: 5, light: 4, place: 4, movement: 4 };
const comparison = { reviewer: 'compare-1', with: 'log4shell-dfir', ranking: ['log4shell-dfir', 'x'], clearlyWeaker: false };
const facts = (over = {}) => ({ reviewer: 'facts-1', checks: pass('C'), sources: [1, 2, 3].map((n) => ({ url: `https://example.org/${n}`, passage: 'read' })), ...over });
const blind = (over = {}) => ({ reviewer: 'blind-1', checks: pass('D'), blindAnswer: 'A forged work order.', realismScores: scores, comparison, ...over });

describe('quality records', () => {
  it('closes a defect only after a stated repair and a later inspection', () => {
    const r = newRecord('x');
    run(r, [crate]);
    assert.equal(r.defects[0].state, 'OPEN');
    run(r);
    assert.equal(r.defects[0].state, 'OPEN', 'vanished without a repair');
    markRepaired(r, 'D-001', 'scene', 'The crate now stands on the table.');
    assert.equal(r.defects[0].state, 'OPEN', 'the author cannot close it');
    run(r);
    assert.equal(r.defects[0].state, 'FIXED');
    assert.equal(r.defects[0].closedInRound, 3);
  });

  it('keeps one defect when the same fault returns with other numbers, and voids the failed repair', () => {
    const r = newRecord('x');
    run(r, [crate]);
    markRepaired(r, 'D-001', 'scene', 'The crate was moved down a little.');
    run(r, [{ ...crate, observed: 'crate floats 0.12 m up' }]);
    assert.equal(r.defects.length, 1);
    assert.equal(r.defects[0].repair, undefined);
  });

  it('allows one extra round, only from the user and only for repaired facts', () => {
    const why = 'Only the facts were wrong, and they are repaired.';
    const r = newRecord('x');
    run(r);
    assert.throws(() => grantExtraRound(r, 'user', why), /rounds left/);
    run(r);
    run(r);
    addReview(r, 'C', facts({ checks: { ...pass('C'), C1: 'fail' }, defects: [{ check: 'C1', severity: 'S2', section: 'step-1', observed: 'wrong event', expected: 'right event' }] }), 'h');
    assert.throws(() => grantExtraRound(r, 'user', why), /not repaired/);
    markRepaired(r, 'D-001', 'content', 'The event is corrected everywhere.');
    assert.throws(() => grantExtraRound(r, 'reviewer', why), /only the user/);
    grantExtraRound(r, 'user', why);
    run(r);
    assert.throws(() => run(r), /redesign/);
    assert.throws(() => grantExtraRound(r, 'user', why), /already/);

    const pictures = newRecord('y');
    run(pictures);
    run(pictures);
    run(pictures, [crate]);
    markRepaired(pictures, 'D-001', 'scene', 'The crate now stands on the table.');
    assert.throws(() => grantExtraRound(pictures, 'user', why), /new design/);
  });

  it('stops after three rounds per design and after two designs', () => {
    const r = newRecord('x');
    for (let i = 0; i < 3; i++) run(r, [crate]);
    assert.throws(() => run(r), /redesign/);
    redesign(r, 'A key is copied in wax and cast.');
    for (let i = 0; i < 3; i++) run(r, [crate]);
    assert.throws(() => redesign(r, 'A third physical mechanism.'), /reserve/);
  });

  it('refuses self-review, a used blind reviewer, stale files and empty excuses', () => {
    const r = newRecord('x');
    r.author = 'builder';
    run(r, [crate]);
    assert.throws(() => addReview(r, 'C', facts({ reviewer: 'builder' }), 'h'), /author/);
    assert.throws(() => addReview(r, 'C', facts(), 'changed'), /changed/);
    assert.throws(() => addReview(r, 'C', facts({ checks: { ...pass('C'), C1: 'fail' } }), 'h'), /without a defect/);
    addReview(r, 'D', blind(), 'h');
    run(r, [crate]);
    assert.throws(() => addReview(r, 'D', blind(), 'h'), /already knows/);
    assert.throws(() => reject(r, 'D-001', 'builder', 'It is meant to look like this.'), /second reviewer/);
    assert.throws(() => reject(r, 'D-001', 'qc-tool', 'It is meant to look like this.'), /second reviewer/);
    reject(r, 'D-001', 'someone-else', 'The crate hangs from a visible chain.');
    assert.equal(r.defects[0].state, 'REJECTED');
  });

  it('judges pictures by the comparison and by important defects, not by the scores', () => {
    const seen = { check: 'D4', severity: 'S2', section: 'step-1', observed: 'the key is hidden', expected: 'The key is visible.' };
    const r = newRecord('x');
    r.author = 'builder';
    run(r);
    assert.throws(() => addReview(r, 'D', blind({ comparison: undefined }), 'h'), /blind comparison/);
    assert.throws(() => addReview(r, 'D', blind({ comparison: { ...comparison, clearlyWeaker: true } }), 'h'), /clearly weaker/);
    assert.throws(() => addReview(r, 'D', blind({ comparison: { ...comparison, reviewer: 'builder' } }), 'h'), /of its own/);
    assert.throws(() => addReview(r, 'D', blind({ realismScores: { shape: 3 } }), 'h'), /score from 1 to 5/);
    assert.throws(() => addReview(r, 'D', blind({ defects: [seen] }), 'h'), /cannot pass with a defect/);
    addReview(r, 'D', blind({ checks: { ...pass('D'), D4: 'fail' }, defects: [seen] }), 'h');
    run(r);
    assert.throws(() => addReview(r, 'D', blind({ reviewer: 'blind-2' }), 'h'), /D-001 is open/);
    markRepaired(r, 'D-001', 'camera', 'The camera now shows key and lock.');
    addReview(r, 'D', blind({ reviewer: 'blind-2', closed: ['D-001'], realismScores: { ...scores, movement: 3 }, defects: [{ ...seen, severity: 'S3', observed: 'a stiff card' }] }), 'h');
    assert.deepEqual(r.defects.map((d: { state: string }) => d.state), ['FIXED', 'OPEN']);
    assert.ok(!blockers('x', ROOT).some((b: string) => /D-002/.test(b)));
  });

  it('keeps the defects of a late review and none of its passes', () => {
    const r = newRecord('x');
    run(r);
    const late = facts({ checks: { ...pass('C'), C2: 'fail' }, defects: [{ ...crate, check: 'C2', observed: 'a field that Zeek does not write' }] });
    assert.throws(() => addReview(r, 'C', late, 'h', { late: true }), /nothing changed/);
    assert.throws(() => addReview(r, 'C', facts(), 'changed', { late: true }), /only adds defects/);
    addReview(r, 'C', late, 'changed', { late: true });
    assert.equal(r.defects[0].state, 'OPEN');
    assert.deepEqual([r.rounds[0].checks.C1, r.rounds[0].checks.C2], ['not-run', 'fail']);
  });

  it('excuses the blind review only outside the sample and only with sets passed in this version', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'qc-'));
    try {
      const set = path.join(root, 'components/three/kit/sets/office.ts');
      const dir = path.join(root, 'modules/scenarios/x');
      for (const d of [path.dirname(set), dir, path.join(root, 'docs/roadmap/qc')]) fs.mkdirSync(d, { recursive: true });
      fs.writeFileSync(set, 'export const office = 1;\n');
      fs.writeFileSync(path.join(dir, 'index.ts'), "import { office } from '@/components/three/kit/sets/office';\n");
      const kit = kitParts('x', root);
      const r = newRecord('x');
      startRound(r, { kind: 'full', ran: AB, findings: [], inputsHash: hashScenario('x', root), kitParts: kit, minutes: 1 });
      addReview(r, 'C', facts(), hashScenario('x', root));
      writeRecord(r, root);
      const pass = (hash: string, worst = 4) => fs.writeFileSync(path.join(root, 'docs/roadmap/qc/sets.json'), JSON.stringify({ [Object.keys(kit)[0]]: { hash, reviewer: 'b', realismScores: { shape: worst, proportion: 4, light: 4, place: 4, movement: 4 } } }));
      assert.ok(blockers('x', root, ['y']).length, 'a set without a review');
      pass('old');
      assert.ok(blockers('x', root, ['y']).length, 'a set that changed after its review');
      pass(Object.values(kit)[0] as string, 3);
      assert.ok(blockers('x', root, ['y']).length, 'a set with a low score');
      pass(Object.values(kit)[0] as string);
      assert.deepEqual(blockers('x', root, ['y']), []);
      assert.ok(blockers('x', root, ['x']).length, 'in the sample');
      assert.ok(blockers('x', root).length, 'a batch without a sample');
    } finally {
      fs.rmSync(root, { recursive: true });
    }
  });

  it('allows DONE only for a complete record of the exact files', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'qc-'));
    try {
      const dir = path.join(root, 'modules/scenarios/x');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.ts'), 'export const a = 1;\n');
      assert.match(blockers('x', root)[0], /no quality record/);
      const r = newRecord('x');
      startRound(r, { kind: 'full', ran: AB, findings: [], inputsHash: hashScenario('x', root), kitParts: {}, minutes: 1 });
      writeRecord(r, root);
      assert.ok(blockers('x', root).some((b: string) => /did not pass C1/.test(b)));
      addReview(r, 'C', facts(), hashScenario('x', root));
      addReview(r, 'D', blind({ defects: [{ check: 'D4', severity: 'S3', section: 'step-1', observed: 'a stiff card', expected: 'It tilts a little.' }] }), hashScenario('x', root));
      writeRecord(r, root);
      assert.deepEqual(blockers('x', root), []);
      assert.equal(Object.keys(r.rounds[0].checks).length, ALL_CHECKS.length);
      fs.writeFileSync(path.join(dir, 'index.ts'), 'export const a = 2;\n');
      assert.deepEqual(blockers('x', root), ['files changed after the inspection; the result is void']);
    } finally {
      fs.rmSync(root, { recursive: true });
    }
  });
});

describe('content checks of the inspector', () => {
  const observed = (text: string) => checkIdentifiers(text, 'f').map((f: { observed: string }) => f.observed);

  it('finds retired, unknown, misnamed and misfiled identifiers', () => {
    assert.match(observed("mitreId: 'T1562.001'")[0], /retired/);
    assert.match(observed("'https://attack.mitre.org/techniques/T1574/002/'")[0], /retired or missing page/);
    assert.match(observed('T1999')[0], /does not exist/);
    assert.match(observed('CVE-2021-99999999')[0], /not in the list/);
    assert.match(observed("id: 'T1055', name: 'Shellcode'")[0], /is called/);
    assert.match(observed("mitreTechniqueId: 'T1685', mitreTechniqueName: 'Impair Defenses'")[0], /is called/);
    assert.match(observed("id: 'T1055', name: 'Process Injection', tactic: 'Defense Evasion'")[0], /is filed under/);
    assert.deepEqual(observed("id: 'T1055.012', name: 'Process Injection: Process Hollowing (svchost.exe)', tactic: 'Stealth' AML.T0051 T0855x CVE-2021-44228"), []);
  });

  it('has no retired or unknown identifier in live content', () => {
    const walk = (d: string): string[] =>
      fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
    const bad = ['modules', 'lib', 'components', 'public/scenario-data']
      .flatMap((d) => walk(path.join(ROOT, d)))
      // TA0000 is the code's own placeholder for an unmapped phase.
      .filter((f) => /\.(tsx?|json)$/.test(f) && !/\.test\.ts$|attack-library-service\.ts$/.test(f))
      .flatMap((f) => checkIdentifiers(fs.readFileSync(f, 'utf8'), path.relative(ROOT, f)))
      .filter((f: { severity: string }) => f.severity === 'S1');
    assert.deepEqual(bad.map((f: { observed: string }) => f.observed), []);
  });

  it('recognises a copied scene behind new names, numbers and texts', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qc-'));
    try {
      const from = fs.readFileSync(path.join(ROOT, 'modules/scenarios/amsi-reflective-dll/three/step-2-scene.ts'), 'utf8');
      const copy = from.replace(/\b([a-z][A-Za-z]+)(?=\s*[=.,)])/g, 'q$1').replace(/\b\d+\.\d+\b/g, '7.7').replace(/'[^'\n]*'/g, "'other'");
      const other = fs.readFileSync(path.join(ROOT, 'components/three/kit/choreography.ts'), 'utf8');
      for (const [id, text] of [['original', from], ['copy', copy], ['own-work', other]]) {
        fs.mkdirSync(path.join(dir, id, 'three'), { recursive: true });
        fs.writeFileSync(path.join(dir, id, 'three/step-2-scene.ts'), text);
      }
      const score = Object.fromEntries(sceneSimilarity([], dir).map((r: { id: string; score: number }) => [r.id, r.score]));
      assert.ok(score.copy >= 0.5, `copy scored ${score.copy}`);
      assert.ok(score['own-work'] < 0.5, `own work scored ${score['own-work']}`);
    } finally {
      fs.rmSync(dir, { recursive: true });
    }
  });

  it('keeps section data identical after the trip through the prepared JSON file', () => {
    for (const s of ATTACK_SCENARIOS) {
      const file = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/scenario-data', `${s.id}.json`), 'utf8'));
      assert.deepEqual(file.media, JSON.parse(JSON.stringify(scenarioMedia(s.id))), s.id);
      const functions = JSON.stringify(scenarioMedia(s.id), (_k, v) => (typeof v === 'function' ? '__fn__' : v)).includes('__fn__');
      assert.equal(functions, false, `${s.id} has a function in its data`);
    }
  });

  it('keeps the quality documents to the Markdown standard', () => {
    for (const f of ['QUALITY-CONTROL.md', 'reviewers/FACT-REVIEWER.md', 'reviewers/BLIND-REVIEWER.md']) {
      const doc = fs.readFileSync(path.join(ROOT, 'docs/roadmap', f), 'utf8');
      assert.deepEqual(validateMarkdownDocumentStandard(doc, f).violations, [], f);
    }
  });
});
