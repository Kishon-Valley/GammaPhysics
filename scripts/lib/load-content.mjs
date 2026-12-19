// Loads the question banks (TypeScript sources) into Node for the build
// scripts, by bundling them with esbuild (already installed with Vite).
// No network, no AI: just the files in this repository.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
let counter = 0;

/**
 * Bundles a TypeScript entry (code as a string, resolved from `root`) and imports it.
 * npm packages stay external and load from this repository's node_modules.
 */
export async function importTs(contents, root = ROOT) {
  const outDir = path.join(ROOT, 'node_modules', '.cache', 'gp-scripts');
  fs.mkdirSync(outDir, { recursive: true });
  const outfile = path.join(outDir, `entry-${process.pid}-${counter++}.mjs`);
  await build({
    stdin: { contents, resolveDir: root, loader: 'ts', sourcefile: 'content-entry.ts' },
    bundle: true,
    format: 'esm',
    platform: 'node',
    packages: 'external',
    outfile,
    logLevel: 'silent',
    define: { 'import.meta.env.DEV': 'false' },
  });
  try {
    return await import(pathToFileURL(outfile).href);
  } finally {
    fs.rmSync(outfile, { force: true });
  }
}

/**
 * Every free and pass question, reviewed or not.
 * Returns [{ id, bank: 'free'|'pass', key: 'course/unit', item }].
 */
export async function loadAllQuestions(root = ROOT) {
  const mod = await importTs(
    `export { PRACTICE_BANK } from './src/data/practice/index.ts';
     export { PASS_BANK } from './api/_lib/content/index.ts';`,
    root
  );
  const all = [];
  for (const [bank, data] of [['free', mod.PRACTICE_BANK], ['pass', mod.PASS_BANK]]) {
    for (const [key, items] of Object.entries(data)) for (const item of items) all.push({ id: item.id, bank, key, item });
  }
  return all;
}
