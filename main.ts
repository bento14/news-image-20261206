// News image entry for 6 December 2026 (Node 22, standard library only).
//
// The finished front page lives beside this file as entry.png. This program
// copies it, byte for byte, to the grader's output directory, so both graded
// runs write the same bytes. It never touches the network.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The gate caps the picture at 1 MiB and 1024 by 1024 pixels. Refuse loudly
// here (stderr + non-zero exit) instead of handing the grader a bad file.
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const data = readFileSync(source);
if (data.length > MAX_BYTES) {
  console.error(`entry.png is ${data.length} bytes, over the ${MAX_BYTES} byte cap`);
  process.exit(1);
}

const size = pngSize(data);
if (size === null) {
  console.error('entry.png is not a PNG I can read');
  process.exit(1);
}
if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
  console.error(`entry.png is ${size.width}x${size.height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// A copy that silently truncated would fail the gate, so confirm the bytes
// on disk match the source before reporting success.
const written = readFileSync(target);
if (!written.equals(data)) {
  console.error('the copied entry.png does not match the source');
  process.exit(1);
}
console.log(`wrote ${target} (${data.length} bytes, ${size.width}x${size.height})`);

// Width and height from the PNG's IHDR chunk, or null when the file is not a
// PNG at all. The signature is 8 bytes, then a 4-byte length, "IHDR", and the
// width and height as big-endian 32-bit numbers.
function pngSize(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24) return null;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[i] !== signature[i]) return null;
  }
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}
