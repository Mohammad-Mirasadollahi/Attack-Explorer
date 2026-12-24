import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const ROOT = path.resolve(import.meta.dirname, '..');

/**
 * Cloudflare Workers limits: 64 MiB of code, 1 s start-up, 128 MB memory, 10 ms CPU on the Free plan.
 * One import of the full corpus from a page or route would break all four with 500 scenarios.
 */
it('keeps scenario texts out of the server code and out of the first page load', async () => {
  const entries = fs
    .readdirSync(path.join(ROOT, 'app'), { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.tsx?$/.test(f))
    .map((f) => path.join(ROOT, 'app', f));
  const { metafile } = await esbuild.build({
    entryPoints: entries, bundle: true, write: false, metafile: true, splitting: true, format: 'esm',
    platform: 'node', packages: 'external', outdir: '/unused', alias: { '@': ROOT }, logLevel: 'error',
    loader: { '.css': 'empty', '.svg': 'empty' },
  });
  const bad = Object.keys(metafile.inputs).filter((f) =>
    /^modules\/scenarios\/(all-scenarios|all-media|[^/]+\/(index|telemetry|step-guide|sections|references))[^/]*\.ts$/.test(f)
  );
  assert.deepEqual(bad, []);
  const catalog = fs.statSync(path.join(ROOT, 'lib/scenario-catalog.generated.json')).size;
  const count = JSON.parse(fs.readFileSync(path.join(ROOT, 'lib/scenario-catalog.generated.json'), 'utf8')).entries.length;
  assert.ok(catalog / count < 700, `${Math.round(catalog / count)} bytes per scenario in the catalog that every visitor loads`);
});

it('adds unlisted scenarios to the LLM lists once and keeps hand-written entries', async () => {
  const { withGenerated } = await import('../scripts/llms-lists.mjs');
  const rows = [{ scenario: { id: 'old' } }, { scenario: { id: 'new' } }];
  const entry = (r: { scenario: { id: string } }) => `- [x](https://s/scenarios/${r.scenario.id})`;
  const hand = '# T\n- [by hand](https://s/scenarios/old)\n\n## End\n';
  const once = withGenerated(hand, rows, entry, '## End');
  assert.equal(once.match(/scenarios\/new\)/g)?.length, 1);
  assert.ok(once.includes('by hand') && !once.includes('[x](https://s/scenarios/old)'));
  assert.ok(once.indexOf('scenarios/new') < once.indexOf('## End'));
  assert.equal(withGenerated(once, rows, entry, '## End'), once);
  assert.equal(withGenerated(once, rows.slice(0, 1), entry, '## End'), hand);
});
