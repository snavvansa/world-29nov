// The world's news of Sunday 29 November 2026 on one 1024 x 1024 page.
// The picture was laid out in page/ (HTML + hand-drawn SVG) and rendered once by tools/render.mjs;
// at grading time this program only checks and copies those exact bytes, so both runs write the same file.
import { chmodSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Refuse to ship anything the gate would refuse: a PNG of at most 1 MiB and 1024 x 1024 pixels.
const bytes = readFileSync(source);
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_SIGNATURE.every((b, i) => bytes[i] === b)) throw new Error('entry.png is not a PNG');
if (bytes.length > 1048576) throw new Error(`entry.png is ${bytes.length} bytes, over 1 MiB`);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over 1024x1024`);

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
// The grader collects outputs as another user, so leave the file world-readable.
chmodSync(target, 0o644);
console.log(`wrote ${target} (${width}x${height}, ${bytes.length} bytes)`);
