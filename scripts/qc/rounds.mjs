/**
 * How a quality record may change. The author never closes a defect: a later inspection does.
 * Pure functions over the record, so lib/qc-record.test.ts can test every rule.
 */
import { ALL_CHECKS, CHECKS, MAX_ROUNDS_PER_DESIGN, onlyNoted } from './record.mjs';

const CAUSES = ['content', 'scene', 'camera', 'model-kit', 'motion-kit', 'process'];
const SEVERITY = ['S1', 'S2', 'S3'];
export const TOOL = 'qc-tool';
const SCORES = ['shape', 'proportion', 'light', 'place', 'movement'];

const refuse = (why) => {
  throw new Error(why);
};
/** Two findings are the same defect when only numbers differ. */
const keyOf = (d) => [d.check, d.section, d.surface ?? '', d.observed.replace(/-?\d+(\.\d+)?/g, '#')].join('|');
const last = (r) => r.rounds.at(-1) ?? refuse('no round has been started');
const design = (r) => r.design ?? 1;

function addDefects(record, findings, foundBy) {
  const round = last(record).round;
  for (const f of findings) {
    if (!ALL_CHECKS.includes(f.check)) refuse(`unknown check ${f.check}`);
    if (!SEVERITY.includes(f.severity)) refuse(`unknown severity ${f.severity}`);
    if (!f.observed || !f.expected || !f.section) refuse('a defect needs section, observed and expected');
    const same = record.defects.find((d) => d.state === 'OPEN' && keyOf(d) === keyOf(f));
    if (same) {
      // Still there: a repair that did not work is no repair.
      Object.assign(same, { observed: f.observed, atSeconds: f.atSeconds, repair: undefined, cause: undefined });
      same.seenAgainInRound = round;
      continue;
    }
    record.defects.push({ id: `D-${String(record.defects.length + 1).padStart(3, '0')}`, ...f, state: 'OPEN', foundInRound: round, foundBy });
  }
}

/** Records one run of the automatic inspector. `ran` lists the checks that really ran. */
export function startRound(record, { kind, ran, findings, inputsHash, kitParts, minutes }) {
  const inDesign = record.rounds.filter((r) => (r.design ?? 1) === design(record)).length;
  const extra = record.extraRounds?.some((e) => e.design === design(record)) ? 1 : 0;
  if (inDesign >= MAX_ROUNDS_PER_DESIGN + extra) refuse(`${MAX_ROUNDS_PER_DESIGN} rounds did not settle this design; run "redesign" and return the scenario to BLUEPRINT`);
  if (!record.rounds.length && kind !== 'full') refuse('the first round is a full round');
  const round = record.rounds.length + 1;
  const failed = new Set(findings.map((f) => f.check));
  const checks = Object.fromEntries(ALL_CHECKS.map((c) => [c, failed.has(c) ? 'fail' : ran.includes(c) ? 'pass' : 'not-run']));
  record.rounds.push({ round, design: design(record), kind, checks, reviewers: {}, minutes });
  record.inputsHash = inputsHash;
  record.kitParts = kitParts;
  const now = new Set(findings.map(keyOf));
  for (const d of record.defects) {
    if (d.state !== 'OPEN' || !ran.includes(d.check) || now.has(keyOf(d)) || d.foundBy !== TOOL) continue;
    // Without a stated repair the defect stays open: something that vanished by itself comes back by itself.
    if (d.repair && d.cause) Object.assign(d, { state: 'FIXED', closedInRound: round });
  }
  addDefects(record, findings, TOOL);
  return record;
}

/** The author says what was wrong and what was changed. This does not close the defect. */
export function markRepaired(record, id, cause, repair) {
  const d = record.defects.find((x) => x.id === id) ?? refuse(`no defect ${id}`);
  if (d.state !== 'OPEN') refuse(`${id} is ${d.state}`);
  if (!CAUSES.includes(cause)) refuse(`cause must be one of ${CAUSES.join(', ')}`);
  if (!repair || repair.length < 15) refuse('describe the repair');
  Object.assign(d, { cause, repair });
  return record;
}

/**
 * Files the result of the fact reviewer (station C) or the blind reviewer (station D).
 * With `late`, the files changed since the review. Its defects still count, but nothing it passed does.
 */
export function addReview(record, station, result, currentHash, { late = false } = {}) {
  const round = last(record);
  const { reviewer, checks = {}, defects = [], closed = [], sources = [] } = result;
  if (!reviewer) refuse('a review names its reviewer');
  if (reviewer === record.author) refuse('the author cannot review');
  if (!late && currentHash !== record.inputsHash) refuse('the files changed since this round started; start a new round, or file its defects with --late');
  if (late && currentHash === record.inputsHash) refuse('nothing changed since this round; file the review normally');
  if (late && (!defects.length || closed.length)) refuse('a late review only adds defects');
  const mine = CHECKS[station] ?? refuse('station is C or D');
  const missing = mine.filter((c) => !['pass', 'fail', 'not-run'].includes(checks[c]));
  if (missing.length) refuse(`no result for ${missing.join(', ')}`);
  for (const c of mine) {
    if (checks[c] === 'fail' && !defects.some((d) => d.check === c) && !record.defects.some((d) => d.check === c && d.state === 'OPEN')) refuse(`${c} failed without a defect that says why`);
    if (checks[c] === 'pass' && defects.some((d) => d.check === c && !onlyNoted(d))) refuse(`${c} cannot pass with a defect`);
  }
  if (station === 'D') {
    if (record.rounds.some((r) => r.blindReviewer === reviewer)) refuse('this blind reviewer already knows the scenario');
    if (!result.blindAnswer) refuse('the blind answer is missing');
    const s = result.realismScores ?? {};
    if (SCORES.some((k) => !(s[k] >= 1 && s[k] <= 5))) refuse(`realism needs a score from 1 to 5 for ${SCORES.join(', ')}`);
    const stillOpen = record.defects.find((d) => d.check === 'D4' && d.state === 'OPEN' && !onlyNoted(d) && !closed.includes(d.id));
    if (checks.D4 === 'pass' && stillOpen) refuse(`D4 cannot pass while ${stillOpen.id} is open`);
    const c = result.comparison;
    if (checks.D5 !== 'not-run') {
      if (!c?.reviewer || !c.with || !c.ranking?.length || typeof c.clearlyWeaker !== 'boolean') refuse('D5 needs the blind comparison: reviewer, with, ranking and clearlyWeaker');
      if (c.reviewer === record.author || c.reviewer === reviewer) refuse('the comparison needs a reviewer of its own');
      if (checks.D5 === 'pass' && c.clearlyWeaker) refuse('D5 cannot pass when the scenario is clearly weaker than the pilot');
    }
    Object.assign(round, { blindReviewer: reviewer, blindAnswer: result.blindAnswer, realismScores: s, comparison: c });
  } else {
    if (sources.some((x) => !x.url || !x.passage)) refuse('a source needs its url and the passage that was read');
    for (const x of sources) if (!record.sources.some((y) => y.url === x.url && y.passage === x.passage)) record.sources.push(x);
  }
  round.reviewers[station] = reviewer;
  for (const c of mine) round.checks[c] = late && checks[c] === 'pass' ? 'not-run' : checks[c];
  if (late) round.lateReviews = [...(round.lateReviews ?? []), station];
  for (const id of closed) {
    const d = record.defects.find((x) => x.id === id) ?? refuse(`no defect ${id}`);
    if (!mine.includes(d.check)) refuse(`${id} belongs to another station`);
    if (!d.repair || !d.cause) refuse(`${id} has no recorded repair`);
    if (d.foundInRound >= round.round) refuse(`${id} was found in this round`);
    Object.assign(d, { state: 'FIXED', closedInRound: round.round });
  }
  addDefects(record, defects, reviewer);
  return record;
}

export function reject(record, id, by, reason) {
  const d = record.defects.find((x) => x.id === id) ?? refuse(`no defect ${id}`);
  if (d.state !== 'OPEN') refuse(`${id} is ${d.state}`);
  if (!by || by === record.author || by === d.foundBy) refuse('only a second reviewer, neither author nor finder, can reject a defect');
  if (!reason || reason.length < 20) refuse('give the reason');
  Object.assign(d, { state: 'REJECTED', rejectedBy: by, rejectionReason: reason });
  return record;
}

/**
 * One more round for a design whose pictures are sound. Only the user grants it, once per design, and only when
 * nothing but repaired facts or a fault of the tools themselves is open.
 */
export function grantExtraRound(record, by, why) {
  if (by !== 'user') refuse('only the user can grant an extra round');
  if (!why || why.length < 20) refuse('give the reason');
  if (record.rounds.filter((r) => (r.design ?? 1) === design(record)).length < MAX_ROUNDS_PER_DESIGN) refuse('the design still has rounds left');
  if (record.extraRounds?.some((e) => e.design === design(record))) refuse('this design already had its extra round');
  const { checks } = last(record);
  const visual = [...CHECKS.B, ...CHECKS.D].filter((c) => checks[c] === 'fail');
  if (visual.length) refuse(`the pictures failed ${visual.join(', ')}; that needs a new design`);
  for (const d of record.defects.filter((x) => x.state === 'OPEN' && !onlyNoted(x))) {
    if (!d.repair) refuse(`${d.id} is not repaired`);
    if (!CHECKS.C.includes(d.check) && !(CHECKS.A.includes(d.check) && d.cause === 'process')) refuse(`${d.id} is neither a fact nor a fault of the tools`);
  }
  record.extraRounds = [...(record.extraRounds ?? []), { design: design(record), grantedBy: by, why }];
  return record;
}

/** After three rounds the design is the problem. Open defects stay on record against the old design. */
export function redesign(record, mechanism) {
  if (!mechanism || mechanism.length < 20) refuse('describe the new physical mechanism');
  if (design(record) >= 2) refuse('the second design failed too; a reserve topic takes the slot');
  record.design = design(record) + 1;
  record.designs = [...(record.designs ?? []), mechanism];
  return record;
}
