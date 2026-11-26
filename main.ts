// HomeLedger hand-in (Node 22, standard library only).
//
// The site is the static files in app/ beside this file: plain HTML, CSS and
// ES modules with no build step, and nothing it runs, styles or shows comes
// over the network. This program hands it in: it copies app/ and
// screenshots/ into the output directory and writes dossier.json there, the
// summary the judge reads (the screenshots, the first load's files and
// bytes, and the site's source), using the vendored make.fun library in
// vendor/makefun-frontend.ts. Leave that vendored file exactly as the kit
// shipped it: the scorer rebuilds the dossier with its own copy and the two
// must match byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, none over 256 KiB; app/ at most
// 993 files and directories and 16 MiB; the whole of /output at most 1000
// entries and 64 MiB, shared by app/, screenshots/ and dossier.json.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
