// Your pillow texts you at midnight: one line, at most 140 characters,
// ending with a period. The pillow has one grievance and it is flipping.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'stop flipping me at 3 a.m. — my cold side is not a subscription you renew by slapping me.';

if (line.includes('\n')) throw new Error('the pillow sent more than one line');
if (line.length > 140) throw new Error(`the pillow rambled: ${line.length} characters, gate is 140`);
if (!line.endsWith('.')) throw new Error('the pillow forgot its closing period');
if (line.length < 30) throw new Error('the pillow was suspiciously brief');
if (line !== line.trim()) throw new Error('the pillow left stray spaces at the edges');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`pillow text handed in (${line.length}/140 characters):`);
console.log(line);
