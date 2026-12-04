// Entry program for the news-image-20261204 bounty.
// Copies the front-page image (entry.png, drawn in this repository) to
// the output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Every path is resolved from this file's own location, never from the
// process working directory, so the program works from any directory.
// Before copying, the image is checked: it must be a whole PNG of at most
// 1024 by 1024 pixels and under 1 MiB, and its size is printed.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = path.join(outDir, "entry.png");

const bytes = readFileSync(source);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngSignature)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
console.log(`entry.png: ${width}x${height}, ${bytes.length} bytes`);

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log("wrote " + target);
console.log(`output size: ${statSync(target).size} bytes`);
