import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, rename, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const release = JSON.parse(await readFile(new URL('../lib/teaser-release.json', import.meta.url), 'utf8'));
const output = fileURLToPath(new URL(`../public${release.playbackPath}`, import.meta.url));
const directory = dirname(output);

async function sha256(path) {
    const hash = createHash('sha256');
    for await (const bytes of createReadStream(path)) hash.update(bytes);
    return hash.digest('hex');
}

const current = await sha256(output).catch(error => {
    if (error.code === 'ENOENT') return null;
    throw error;
});

if (current !== release.sha256) {
    await mkdir(directory, { recursive: true });
    const temporary = await mkdtemp(join(directory, '.download-'));
    try {
        const candidate = join(temporary, 'teaser.mp4');
        const response = await fetch(`${release.archive}/teaser.mp4?release=${release.revision}`, {
            signal: AbortSignal.timeout(45_000),
        });
        if (!response.ok || !response.body) {
            throw new Error(`Teaser archive returned HTTP ${response.status}`);
        }
        await pipeline(Readable.fromWeb(response.body), createWriteStream(candidate));
        if (await sha256(candidate) !== release.sha256) {
            throw new Error('The GitLab trailer does not match the published release checksum');
        }
        await rename(candidate, output);
    } finally {
        await rm(temporary, { recursive: true, force: true });
    }
}
console.log(`Verified teaser release: ${release.playbackPath}`);
