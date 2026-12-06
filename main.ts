// main.ts — entrypoint for the make.fun news-image bounty (news-image-20261206).
//
// The finished front page already exists as entry.png next to this file.
// This program only validates it against the competition gate and copies it
// to the grader's output directory. It makes no network calls and writes
// exactly one file.
//
// Usage: node main.ts
//   Output goes to $MAKEFUN_OUTPUT_DIR/entry.png, or /output/entry.png
//   when the variable is unset.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate
const MAX_SIDE = 1024; // 1024x1024 gate
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = resolve(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const targetPath = join(outDir, "entry.png");

// PNG layout: 8-byte signature, then the IHDR chunk (length + "IHDR"),
// whose first 8 payload bytes are the big-endian width and height.
function readDimensions(png: Buffer): { width: number; height: number } {
  if (png.length < 24) {
    throw new Error("entry.png is too short to be a PNG file.");
  }
  if (!png.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
    throw new Error("entry.png does not start with the PNG signature.");
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width === 0 || height === 0) {
    throw new Error("entry.png has a zero dimension.");
  }
  return { width, height };
}

function validate(png: Buffer): { width: number; height: number } {
  if (png.length > MAX_BYTES) {
    throw new Error(
      `entry.png is ${png.length} bytes, over the 1 MiB limit (${MAX_BYTES}).`,
    );
  }
  const { width, height } = readDimensions(png);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    throw new Error(
      `entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} limit.`,
    );
  }
  return { width, height };
}

function run(): void {
  const image = readFileSync(sourcePath);
  const { width, height } = validate(image);

  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);

  const written = statSync(targetPath);
  if (written.size !== image.length) {
    throw new Error(
      `copied ${written.size} bytes but the source is ${image.length} bytes.`,
    );
  }

  console.log(
    `Wrote ${targetPath} (${image.length} bytes, ${width}x${height}).`,
  );
}

try {
  run();
} catch (error) {
  console.error(`main.ts: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
