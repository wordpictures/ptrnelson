#!/usr/bin/env node
// Downloads the portfolio's media from its original sources, gives every
// file a readable name, encodes responsive WebP sizes, and writes
// app/content/media-manifest.json (dimensions + available widths) so
// components can render width/height and srcset without guessing.
//
// Usage: npm run media            (skips outputs that already exist)
//        npm run media -- --force (re-encodes everything)
import { mkdir, readFile, writeFile, copyFile, stat, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cacheDir = path.join(root, ".cache/media-src");
const outDir = path.join(root, "public/media");
const manifestPath = path.join(root, "app/content/media-manifest.json");
const force = process.argv.includes("--force");

const MAX_VIDEO_BYTES = 10 * 1024 * 1024;

// Output sizes per kind. Widths are capped at the original width.
const KINDS = {
  logo: { height: 88, quality: 85 },
  avatar: { square: [128], quality: 80 },
  portrait: { square: [200, 400], quality: 80 },
  illustration: { widths: [520, 1040], quality: 80 },
  image: { widths: [640, 1120, 1800], quality: 78 },
};

const exists = (p) => access(p).then(() => true, () => false);

function sourceUrl(src) {
  return src.startsWith("http") ? src : `https://framerusercontent.com/images/${src}`;
}

async function download(src) {
  // `capture:<file>` = a still committed in scripts/captures (e.g. a frame of a Framer shader).
  if (src.startsWith("capture:")) {
    return path.join(path.dirname(fileURLToPath(import.meta.url)), "captures", src.slice(8));
  }
  const name = src.startsWith("http")
    ? new URL(src).pathname.split("/").filter(Boolean).pop()
    : src;
  const file = path.join(cacheDir, name);
  if (await exists(file)) return file;
  const res = await fetch(sourceUrl(src));
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${sourceUrl(src)}`);
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

async function processItem(item) {
  const base = path.join(outDir, item.key);
  await mkdir(path.dirname(base), { recursive: true });
  const file = await download(item.src);
  const publicBase = `/media/${item.key}`;

  if (item.kind === "video") {
    const { size } = await stat(file);
    if (size > MAX_VIDEO_BYTES) throw new Error(`video is ${(size / 1e6).toFixed(1)} MB (> 10 MB); compress before committing`);
    if (force || !(await exists(`${base}.mp4`))) await copyFile(file, `${base}.mp4`);
    return { kind: "video", src: `${publicBase}.mp4`, bytes: size };
  }

  if (item.kind === "favicon") {
    if (force || !(await exists(`${base}.png`))) await copyFile(file, `${base}.png`);
    return { kind: "favicon", src: `${publicBase}.png` };
  }

  const meta = await sharp(file).metadata();
  const { width = 0, height = 0 } = meta;

  if (item.kind === "og" || item.kind === "og-contain") {
    if (force || !(await exists(`${base}.jpg`))) {
      const img = sharp(file).resize(1200, 630, item.kind === "og"
        ? { fit: "cover", position: "attention" }
        : { fit: "contain", background: "#FCFCFC" });
      await img.flatten({ background: "#FCFCFC" }).jpeg({ quality: 82, mozjpeg: true }).toFile(`${base}.jpg`);
    }
    return { kind: item.kind, src: `${publicBase}.jpg`, width: 1200, height: 630 };
  }

  const spec = KINDS[item.kind];
  if (!spec) throw new Error(`unknown kind ${item.kind}`);
  const outputs = [];
  let outW = width;
  let outH = height;

  if (spec.height) {
    const h = Math.min(spec.height, height);
    const w = Math.round((width / height) * h);
    outputs.push({ w, resize: { height: h } });
  } else if (spec.square) {
    outW = outH = Math.min(width, height);
    for (const s of spec.square) if (s <= outW) outputs.push({ w: s, resize: { width: s, height: s, fit: "cover", position: "attention" } });
    if (!outputs.length) outputs.push({ w: outW, resize: { width: outW, height: outW, fit: "cover" } });
  } else {
    const widths = spec.widths.filter((w) => w < width);
    widths.push(Math.min(width, spec.widths[spec.widths.length - 1]));
    for (const w of [...new Set(widths)]) outputs.push({ w, resize: { width: w } });
  }

  for (const o of outputs) {
    const target = `${base}-${o.w}.webp`;
    if (!force && (await exists(target))) continue;
    await sharp(file).resize(o.resize).webp({ quality: spec.quality, effort: 5 }).toFile(target);
  }
  return {
    kind: item.kind,
    src: publicBase,
    width: outW,
    height: outH,
    widths: outputs.map((o) => o.w).sort((a, b) => a - b),
    alt: item.alt,
  };
}

async function main() {
  await mkdir(cacheDir, { recursive: true });
  const { items } = JSON.parse(await readFile(path.join(root, "scripts/media-sources.json"), "utf8"));
  const manifest = {};
  const failures = [];
  const queue = [...items];
  async function worker() {
    for (let item = queue.shift(); item; item = queue.shift()) {
      try {
        manifest[item.key] = await processItem(item);
        process.stdout.write(".");
      } catch (err) {
        failures.push(`${item.key}: ${err.message}`);
        manifest[item.key] = { kind: item.kind, placeholder: true, alt: item.alt };
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  const sorted = Object.fromEntries(items.map((i) => [i.key, manifest[i.key]]));
  await writeFile(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`\n${items.length - failures.length}/${items.length} assets ready -> public/media`);
  if (failures.length) {
    console.log("Placeholders used for:\n  " + failures.join("\n  "));
    process.exitCode = 1;
  }
}

main();
