/**
 * Adds scenarios to public/llms.txt and public/llms-full.txt from their own data.
 * Entries written by hand above the marker are kept. To let the data replace one, delete it.
 */
const START = '<!-- generated: scenarios without a hand-written entry -->';
const END = '<!-- end generated -->';

/** `before` is the line the generated block is placed in front of; without it the block goes to the end. */
export function withGenerated(text, rows, entry, before) {
  const from = text.indexOf(START);
  const base = from < 0 ? text : text.slice(0, from) + text.slice(text.indexOf(END) + END.length).replace(/^\n{1,2}/, '');
  const missing = rows.filter((r) => !base.includes(`/scenarios/${r.scenario.id})`) && !base.includes(`/scenarios/${r.scenario.id}\n`));
  if (!missing.length) return base;
  const block = `${START}\n${missing.map(entry).join('\n')}\n${END}\n`;
  const at = before ? base.indexOf(before) : -1;
  return at < 0 ? `${base.trimEnd()}\n\n${block}` : `${base.slice(0, at)}${block}\n${base.slice(at)}`;
}

export const shortEntry = (site) => ({ scenario: s }) => `- [${s.name} (${s.code})](${site}/scenarios/${s.id}): ${s.shortSubtitle}`;

export const fullEntry = (site) => ({ scenario: s, sources }) =>
  [
    `## ${s.name}`,
    `- **Scenario ID:** \`${s.id}\``,
    `- **Code:** ${s.code}`,
    `- **Canonical URL:** ${site}/scenarios/${s.id}`,
    `- **Category:** \`${s.category}\``,
    `- **Severity:** ${s.severity}`,
    `- **MITRE ATT&CK Techniques:** ${sources.techniques.join(', ')}`,
    `- **CVEs / Advisories:** ${sources.cves.join(', ') || 'none'}`,
    `- **Executive Summary:** ${s.overview}`,
    `- **Kill-Chain Stages (${s.stages.length}):**`,
    ...s.stages.map((x) => `  ${x.index}. **[${x.mitreTechniqueId}] ${x.title}**: ${x.description}`),
    `- **Primary Authoritative Sources (${sources.primary.length}):**`,
    ...sources.primary.map((x) => `  - ${x}`),
    '',
    '---',
    '',
  ].join('\n');
