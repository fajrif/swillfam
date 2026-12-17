/**
 * Sizes the Halloween campaign art for the web.
 *
 *   npx tsx scripts/generate-halloween-images.ts
 *
 * The supplied files are print-sized (banner 8000x4500, flyer 4500x5625, story 4500x8001).
 * Decoding that in `sharp` for every size `next/image` asks for is the
 * memory-hungry work that already pushed the Node process past its PM2 cap, so
 * the site uses these WebP derivatives instead and the PNGs stay out of git.
 *
 * Reads (untracked, in public/):
 *   halloween/FNF_PHASE1_STORY.png  -> halloween/fnf-phase1-story.webp   1440 px wide (mobile hero)
 *   halloween/FNF_PHASE1.png        -> halloween/fnf-phase1-flyer.webp   1400 px wide (pop-up)
 *
 * The desktop hero, halloween/nyfest-banner.webp (2560 px wide, from the 8000x4500
 * nyfest_horizontal.png), is committed as is; its source PNG is no longer kept here.
 *
 * A replaced image gets a new file name: next/image caches for 30 days, so
 * overwriting a file in place would keep serving the old art.
 */
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.join(process.cwd(), "public");

const JOBS = [
  { from: "halloween/FNF_PHASE1_STORY.png", to: "halloween/fnf-phase1-story.webp", width: 1440 },
  { from: "halloween/FNF_PHASE1.png", to: "halloween/fnf-phase1-flyer.webp", width: 1400 },
];

async function main() {
  for (const { from, to, width } of JOBS) {
    const info = await sharp(path.join(PUBLIC, from))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(PUBLIC, to));
    console.log(`${to}: ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB`);
  }
}

main();
