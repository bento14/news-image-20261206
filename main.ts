// Today's News in One Image — Sunday 6 December 2026.
//
// Entrypoint. The finished front page is shipped as entry.png, a 1024x1024
// PNG rendered from poster.html. The grading sandbox has no network and no
// browser, so this program does not re-render the page at run time: it
// validates the shipped image against the gate caps and writes it to the
// grader's output path.
//
//   $MAKEFUN_OUTPUT_DIR/entry.png   (or /output/entry.png when unset)
//
// Run with Node 22.18 or later: `node main.ts`.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate cap
const MAX_WIDTH = 1024; // gate cap, pixels
const MAX_HEIGHT = 1024; // gate cap, pixels

// The eight bytes every PNG file starts with.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read one unsigned 32-bit big-endian integer out of a buffer.
function readU32BE(bytes: Buffer, offset: number): number {
  return (
    ((bytes[offset] << 24) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3]) >>>
    0
  );
}

let png: Buffer;
try {
  png = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath} — entry.png must sit beside main.ts`);
}

if (png.length > MAX_BYTES) {
  fail(
    `entry.png is ${png.length} bytes, over the ${MAX_BYTES} byte gate cap`,
  );
}

if (
  png.length < 33 ||
  !PNG_SIGNATURE.every((byte, i) => png[i] === byte)
) {
  fail("entry.png is not a PNG file");
}

// The IHDR chunk starts at byte 8 ("IHDR" at 12..15); its width is the
// 4 bytes at 16..19 and its height the 4 bytes at 20..23.
const width = readU32BE(png, 16);
const height = readU32BE(png, 20);

if (width === 0 || height === 0) {
  fail("entry.png has a zero dimension");
}
if (width > MAX_WIDTH || height > MAX_HEIGHT) {
  fail(
    `entry.png is ${width}x${height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} cap`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, png);

console.log(
  `main.ts: wrote ${width}x${height} PNG (${png.length} bytes) to ${outPath}`,
);
