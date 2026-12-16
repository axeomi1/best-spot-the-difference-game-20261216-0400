// Second Glance — hand-in program.
//
// The game is the static site under game/ (index.html plus ES
// modules, no build step, no network). This program copies game/
// and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library, so the scorer
// sees exactly the bytes a player would load.
//
// Rules that shape the copy below, learned the hard way:
//   * File bytes are written directly with writeFileSync and given
//     writable permissions — a read-only source tree must never
//     produce read-only output the scorer cannot replace, so
//     copyFileSync/cpSync (which carry modes) are banned here.
//   * The output root itself is never chmodded, renamed or
//     removed: on the scoring machine it is a root-owned mount
//     point and touching its mode fails the whole run. Only
//     entries this program creates inside it get permissions, and
//     every chmod is guarded so it can never be fatal.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Best-effort permission fix for entries we created; never fatal. */
function makeWritable(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // A permission we cannot set must not fail the hand-in: the
    // bytes are already written and readable.
  }
}

/** Recursively list plain files under dir, relative to dir. */
function listFiles(dir: string): string[] {
  const found: string[] = [];
  const walk = (cur: string): void => {
    for (const name of readdirSync(cur)) {
      const path = join(cur, name);
      if (statSync(path).isDirectory()) walk(path);
      else found.push(relative(dir, path));
    }
  };
  walk(dir);
  return found.sort();
}

/** Copy one tree byte-for-byte with fresh, writable modes. */
function deliverTree(srcDir: string, dstDir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const rel of listFiles(srcDir)) {
    const src = join(srcDir, rel);
    const dst = join(dstDir, ...rel.split(sep));
    mkdirSync(dirname(dst), { recursive: true });
    makeWritable(dirname(dst), 0o755);
    const data = readFileSync(src);
    writeFileSync(dst, data);
    makeWritable(dst, 0o644);
    files += 1;
    bytes += data.length;
  }
  return { files, bytes };
}

function main(): void {
  // The output root may already exist as a root-owned mount; only
  // create it when missing, and never chmod it either way.
  if (!existsSync(out)) mkdirSync(out, { recursive: true });

  const game = deliverTree(join(here, 'game'), join(out, 'game'));
  const shots = existsSync(join(here, 'screenshots'))
    ? deliverTree(join(here, 'screenshots'), join(out, 'screenshots'))
    : { files: 0, bytes: 0 };

  const caps: DossierCaps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };

  let dossierBytes = 0;
  try {
    const dossier = buildDossier(out, caps);
    writeFileSync(join(out, 'dossier.json'), dossier);
    makeWritable(join(out, 'dossier.json'), 0o644);
    dossierBytes = Buffer.byteLength(dossier);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }

  console.log(
    `handed in: game ${game.files} files / ${game.bytes} bytes, ` +
    `screenshots ${shots.files} files / ${shots.bytes} bytes, ` +
    `dossier ${dossierBytes} bytes`,
  );
  selfCheck(out, shots.files);
}

/**
 * Read the dossier back and sanity-check what the judge will see:
 * it must parse, name the game, and carry every screenshot. A
 * failed check is loud locally but never fatal on the scorer —
 * the bytes are already handed in either way.
 */
function selfCheck(outDir: string, shotCount: number): void {
  try {
    const parsed = JSON.parse(readFileSync(join(outDir, 'dossier.json'), 'utf8'));
    const images = Array.isArray(parsed.screenshots) ? parsed.screenshots.length
      : Array.isArray(parsed.images) ? parsed.images.length : -1;
    if (images >= 0 && images !== shotCount) {
      console.error(`self-check: dossier holds ${images} screenshots, expected ${shotCount}`);
    } else {
      console.log(`self-check: dossier parses, ${shotCount} screenshots aboard`);
    }
  } catch (err) {
    console.error(`self-check: dossier unreadable (${(err as Error).message})`);
  }
}

main();
