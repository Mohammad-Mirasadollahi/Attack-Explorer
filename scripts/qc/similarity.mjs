/** Check A4: is a 3D scene a copy of another one with new names, numbers and texts? */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './record.mjs';

export const SIMILARITY_LIMIT = 0.5;
export const SCENE_FILE = /(step-\d+|memory-diff|overview)-scene\.ts$/;
const KEEP = 'THREE|new|const|return|function|if|add|set|position|rotation';

/** 12-word shingles of the code with names, numbers and strings blanked out. */
function shingles(file) {
  const words = fs
    .readFileSync(file, 'utf8')
    .replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '')
    .replace(/'[^']*'|`[^`]*`|"[^"]*"/g, 'S')
    .replace(/0x[0-9a-fA-F]+|-?\d+\.?\d*/g, 'N')
    .replace(new RegExp(`\\b(?!(?:${KEEP})\\b)[a-z][A-Za-z0-9_]*\\b`, 'g'), 'v')
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set();
  for (let i = 0; i + 12 <= words.length; i++) out.add(words.slice(i, i + 12).join(' '));
  return out;
}

/** Best match of every scene with a scene of another scenario, most similar first. */
export function sceneSimilarity(onlyIds = [], dir = path.join(ROOT, 'modules/scenarios')) {
  const scenes = fs
    .readdirSync(dir)
    .filter((id) => fs.existsSync(path.join(dir, id, 'three')))
    .flatMap((id) =>
      fs
        .readdirSync(path.join(dir, id, 'three'))
        .filter((f) => SCENE_FILE.test(f))
        .map((f) => ({ id, f, set: shingles(path.join(dir, id, 'three', f)) }))
    );
  return scenes
    .filter((s) => !onlyIds.length || onlyIds.includes(s.id))
    .map((s) => {
      let best = { score: 0, other: '-' };
      for (const o of scenes) {
        if (o.id === s.id) continue;
        let shared = 0;
        for (const x of s.set) if (o.set.has(x)) shared++;
        const score = shared / Math.max(1, Math.min(s.set.size, o.set.size));
        if (score > best.score) best = { score, other: `${o.id}/${o.f}` };
      }
      return { id: s.id, scene: `${s.id}/${s.f}`, ...best };
    })
    .sort((a, b) => b.score - a.score);
}
