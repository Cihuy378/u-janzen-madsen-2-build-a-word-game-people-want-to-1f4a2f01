// Hands the Misfit entry in: copies the game and its screenshots to
// the output directory and writes the dossier the judge reads, using
// the kit's dossier library. Runs on Node 22 with the standard
// library only. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// the output directory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const gameDir = join(repoDir, 'game');
if (!existsSync(join(gameDir, 'index.html'))) {
  console.error('main.ts: game/index.html is missing, so there is no game to hand in.');
  process.exitCode = 1;
} else {
  mkdirSync(outDir, { recursive: true });
  cpSync(gameDir, join(outDir, 'game'), { recursive: true });

  const shotsDir = join(repoDir, 'screenshots');
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
  }

  try {
    const dossier = buildDossier(outDir, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: 1000,
    });
    writeFileSync(join(outDir, 'dossier.json'), dossier);
    console.log('dossier.json written to ' + outDir);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error('main.ts: the dossier library refused this entry: ' + err.message);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
