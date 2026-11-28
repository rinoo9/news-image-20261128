// news-image-20261128 entry: copies the front-page image to /output/entry.png.
//
// The image sums up Saturday 28 November 2026's world news in one 1024x1024
// PNG (Kunar school blast lead, Victoria landslide, Taiwan vote, Ukraine
// drones, Gulf missile intercept, Gaza MSF deaths, Germany budget).
// Node 22, standard library only. No network, no randomness: both runs
// write identical bytes. Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");

// Validate the picture before copying: whole PNG, 1024x1024, at most 1 MiB.
const bytes = readFileSync(SRC);
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 24 || !PNG_SIG.every((v, i) => bytes[i] === v)) {
  throw new Error("entry.png is not a PNG");
}
if (bytes.toString("latin1", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
// The gate reads the whole file: every PNG chunk must be complete, ending
// with the IEND chunk (12 bytes: length 0, "IEND", CRC 0xAE426082).
if (
  bytes.length < 12 ||
  bytes.toString("latin1", bytes.length - 8, bytes.length - 4) !== "IEND" ||
  bytes.readUInt32BE(bytes.length - 4) !== 0xae426082
) {
  throw new Error("entry.png does not end with a valid IEND chunk");
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, OUT);

// Re-validate the written copy byte for byte.
const written = readFileSync(OUT);
if (!written.equals(bytes)) {
  throw new Error("written entry.png differs from the source");
}
console.log(`wrote ${OUT} (${written.length} bytes, 1024x1024 PNG)`);
