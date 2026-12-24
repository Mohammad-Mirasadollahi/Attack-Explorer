import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { validateMarkdownDocumentStandard } from './documentation-standards';

const ROOT = path.resolve(import.meta.dirname, '..');

describe('ROADMAP-500 queue and quality gates', () => {
  it('has a consistent queue, evidence for finished items and up-to-date tables', () => {
    const run = spawnSync('node', ['scripts/roadmap.mjs', 'check'], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
  });

  it('follows the Markdown document standard', () => {
    const doc = fs.readFileSync(path.join(ROOT, 'docs/roadmap/ROADMAP-500.md'), 'utf8');
    const result = validateMarkdownDocumentStandard(doc, 'ROADMAP-500');
    assert.deepEqual(result.violations, []);
  });
});
