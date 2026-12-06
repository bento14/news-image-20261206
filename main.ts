// main.ts — entrypoint for the make.fun news-image bounty (news-image-20261206,
// sponsor version: "Today's News in One Image", 6 December 2026).
//
// The finished front page is entry.png next to this file. This program does
// not generate the image: it checks the file against the competition gate
// (whole PNG, at most 1 MiB, at most 1024x1024) and copies it to the output
// directory the grader provides. No network, no other output, one file only.
//
// Usage: node main.ts
//   Reads ./entry.png. Writes $MAKEFUN_OUTPUT_DIR/entry.png,
//   or /output/entry.png when the variable is unset.

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE = { maxBytes: 1_048_576, maxSide: 1024 } as const;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function die(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = resolve(here, "entry.png");

  let png: Buffer;
  try {
    png = await readFile(source);
  } catch {
    die(`cannot read ${source}`);
  }

  // Gate 1: size.
  if (png!.length > GATE.maxBytes) {
    die(
      `entry.png is ${png!.length} bytes, over the 1 MiB limit (${GATE.maxBytes}).`,
    );
  }

  // Gate 2: a real PNG, then its dimensions from the IHDR chunk.
  // Layout: 8-byte signature, 4-byte length, "IHDR", then width and height
  // as big-endian uint32 at offsets 16 and 20.
  if (png!.length < 24) die("entry.png is too short to be a PNG file.");
  const signatureOk = PNG_SIGNATURE.every((b, i) => png![i] === b);
  if (!signatureOk) die("entry.png does not start with the PNG signature.");
  const width = png!.readUInt32BE(16);
  const height = png!.readUInt32BE(20);
  if (width === 0 || height === 0) die("entry.png has a zero dimension.");
  if (width > GATE.maxSide || height > GATE.maxSide) {
    die(
      `entry.png is ${width}x${height}, over the ${GATE.maxSide}x${GATE.maxSide} limit.`,
    );
  }

  // Ship it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  const target = join(outDir, "entry.png");
  await mkdir(outDir, { recursive: true });
  await writeFile(target, png!);
  const written = await stat(target);
  if (written.size !== png!.length) {
    die(`wrote ${written.size} bytes but the source is ${png!.length} bytes.`);
  }

  console.log(`Wrote ${target} (${png!.length} bytes, ${width}x${height}).`);
}

main().catch((error: unknown) => {
  die(error instanceof Error ? error.message : String(error));
});
