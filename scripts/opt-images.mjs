import { existsSync, statSync } from "node:fs";
import sharp from "sharp";

const jobs = [
  // [input, width, format options]
  ["public/assets/logo.png", 440, { png: { compressionLevel: 9, palette: true } }],
  ["public/assets/logo-dark.png", 440, { png: { compressionLevel: 9, palette: true } }],
  ["public/assets/band/board.png", 1760, { webp: { quality: 82 } }],
  ["public/assets/band/band.png", 1680, { webp: { quality: 85 } }],
  ["public/assets/v5/review-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/v5/beforeafter-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/v5/audit-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/v5/chart-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/v5/tests-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/v5/ladder-zh-CN.png", 1760, { webp: { quality: 85 } }],
  ["public/assets/task-to-pr/flow.png", 1760, { webp: { quality: 85 } }],
];

for (const [file, width, opts] of jobs) {
  if (!existsSync(file)) {
    console.log("skip", file);
    continue;
  }
  const before = statSync(file).size;
  const meta = await sharp(file).metadata();
  const img = sharp(file).resize({ width, withoutEnlargement: true });
  const buf = opts.webp ? await img.webp(opts.webp).toBuffer() : await img.png(opts.png).toBuffer();
  const out = opts.webp ? file.replace(/\.png$/, ".webp") : file;
  const tmp = out + ".tmp";
  const { writeFileSync } = await import("node:fs");
  writeFileSync(tmp, buf);
  const { renameSync } = await import("node:fs");
  renameSync(tmp, out);
  console.log(
    `${file} ${meta.width}x${meta.height} -> ${out} ${(before / 1024).toFixed(0)}KB -> ${(buf.length / 1024).toFixed(0)}KB`,
  );
}
console.log("done");
