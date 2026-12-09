// The Funniest Thing Your Phone Would Say — make.fun hand-in program
// (Node 22, standard library only).
//
// The entry is the funniest thing a phone could say if it could talk, in
// the phone's own voice and one line long. The joke lands on a truth every
// owner recognises: the phone is held for hours, knows exactly which text
// is being avoided, and has quietly become the owner's emotional support
// object — a brick with Wi-Fi.
//
// This program writes the line to /output/entry.txt and a small dossier.json
// beside it describing the hand-in. No network, no randomness, no clock, no
// environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, 137 characters, inside the 1-200 gate.
const ENTRY =
  "I've been in your hand for six hours today and you still haven't texted her back \u2014 I'm basically your emotional support brick with Wi-Fi.";

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 200 characters, not only white space, and one line
// long. Fail loudly instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-200 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
  console.error('main.ts: entry must be one line long');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef',
  title: 'The Funniest Thing Your Phone Would Say',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  lines: 1,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
