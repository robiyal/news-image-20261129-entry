// Copy the pre-rendered entry.png into the grading output directory.
// This program only creates the output directory and copies the file;
// it never deletes anything.
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, "entry.png");
const buf = readFileSync(src);
if (buf.length > 1048576) throw new Error("entry.png exceeds 1 MiB: " + buf.length + " bytes");
if (!buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
  throw new Error("entry.png is not a PNG file");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("entry.png is not 1024x1024: " + width + "x" + height);
}
// A PNG ends with a 12-byte IEND chunk: 4 zero length bytes, "IEND", 4 CRC bytes.
const tail = buf.subarray(buf.length - 12);
if (tail.readUInt32BE(0) !== 0 || !tail.subarray(4, 8).equals(Buffer.from("IEND"))) {
  throw new Error("entry.png does not end with IEND");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log("copied entry.png to " + outDir);
