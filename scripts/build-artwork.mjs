import { mkdir, readdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const mediaRoot = 'public/media';
const artworkRoot = 'public/artwork';
const groups = ['characters', 'entities', 'geography', 'settings', 'teaser'];
const widths = [320, 480, 640, 960, 1280, 1600];

async function rasterPaths(folder) {
    const entries = await readdir(join(mediaRoot, folder), { withFileTypes: true });
    const paths = await Promise.all(entries.map(entry => {
        const path = join(folder, entry.name);
        if (entry.isDirectory()) return rasterPaths(path);
        return entry.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(entry.name) ? [path] : [];
    }));
    return paths.flat();
}

async function buildImage(path) {
    const input = join(mediaRoot, path);
    const { mtimeMs } = await stat(input);
    const outputDir = join(artworkRoot, path);
    await mkdir(outputDir, { recursive: true });
    for (const width of widths) {
        const output = join(outputDir, `${width}.webp`);
        const current = await stat(output).catch(error => {
            if (error.code !== 'ENOENT') throw error;
        });
        if (current && current.mtimeMs >= mtimeMs) continue;
        await sharp(input).rotate().resize({ width }).webp({ quality: 78 }).toFile(output);
    }
}

const paths = (await Promise.all(groups.map(rasterPaths))).flat();
const sourcePaths = new Set(paths);
async function removeOrphanRenditions(folder) {
    const entries = await readdir(join(artworkRoot, folder), { withFileTypes: true }).catch(error => {
        if (error.code === 'ENOENT') return [];
        throw error;
    });
    for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        const path = join(folder, entry.name);
        if (/\.(png|jpe?g|webp|avif)$/i.test(entry.name)) {
            if (!sourcePaths.has(path)) await rm(join(artworkRoot, path), { recursive: true });
        } else {
            await removeOrphanRenditions(path);
        }
    }
}
await Promise.all(groups.map(removeOrphanRenditions));

let cursor = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
    while (cursor < paths.length) await buildImage(paths[cursor++]);
}));
console.log(`Artwork variants are ready for ${paths.length} images.`);

async function buildLogo(input, output, width) {
    await mkdir(artworkRoot, { recursive: true });
    await sharp(input).resize({ width }).webp({ quality: 88 }).toFile(join(artworkRoot, output));
}
await Promise.all([
    buildLogo('public/icon.png', 'nav-icon.webp', 160),
    buildLogo('public/media/logo/ff-text.png', 'nav-wordmark.webp', 416),
]);
