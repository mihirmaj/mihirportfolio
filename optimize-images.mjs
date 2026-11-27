// optimize-images.mjs   (run: npm i -D sharp && node optimize-images.mjs)
import sharp from "sharp";
import { readdir, unlink } from "fs/promises";
import path from "path";

const root = "./public";
const MAX_WIDTH = 1600; // largest width any image is shown at, plus a little headroom

async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) { await walk(full); continue; }
        if (!/\.(jpe?g|png)$/i.test(entry.name)) continue;

        const out = full.replace(/\.\w+$/, ".webp");
        await sharp(full)
            .rotate() // respect EXIF orientation
            .resize({ width: MAX_WIDTH, withoutEnlargement: true })
            .webp({ quality: 78 })
            .toFile(out);
        await unlink(full); // remove the original (keep a backup copy elsewhere first!)
        console.log("done", out);
    }
}
await walk(root);