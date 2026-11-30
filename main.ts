// main.ts — entrypoint make.fun (Node 22, standard library only).
// Menyalin entry.png yang sudah dirender ke MAKEFUN_OUTPUT_DIR.
// Program ini HANYA membuat direktori output dan menyalin file —
// tidak pernah menghapus direktori /output atau isinya.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const buf = readFileSync(src);
if (buf.length > 1048576) throw new Error(`entry.png ${buf.length} byte, melebihi batas 1 MiB`);
const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(pngSig)) throw new Error('entry.png bukan file PNG');
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
if (w !== 1024 || h !== 1024) throw new Error(`entry.png ${w}x${h}, harus 1024x1024`);
if (!buf.subarray(buf.length - 12).equals(Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]))) {
  throw new Error('entry.png tidak berakhir dengan chunk IEND');
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
// Verifikasi read-back: file hasil salin harus identik dengan sumber,
// agar salinan yang terpotong/rusak tidak lolos diam-diam.
const copied = readFileSync(dest);
if (copied.length !== buf.length) throw new Error(`salinan entry.png ${copied.length} byte, sumber ${buf.length} byte`);
if (!copied.subarray(0, 8).equals(pngSig)) throw new Error('salinan entry.png bukan file PNG');
if (!copied.subarray(copied.length - 12).equals(buf.subarray(buf.length - 12))) {
  throw new Error('salinan entry.png tidak berakhir dengan chunk IEND');
}
// Verifikasi read-back penuh: hash SHA-256 salinan harus sama dengan sumber,
// agar salinan yang rusak di tengah (bukan hanya terpotong) ikut ketahuan.
const sha = (b) => createHash('sha256').update(b).digest('hex');
if (sha(copied) !== sha(buf)) throw new Error('salinan entry.png tidak identik dengan sumber (sha256 berbeda)');
console.log(`copied entry.png (${buf.length} bytes, sha256 ${sha(buf).slice(0, 12)}…) to ${outDir} (verified)`);
