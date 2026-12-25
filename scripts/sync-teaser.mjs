import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, rename, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const release = JSON.parse(await readFile(new URL('../lib/teaser-release.json', import.meta.url), 'utf8'));
async function sha256(path) {
    const hash = createHash('sha256');
    for await (const bytes of createReadStream(path)) hash.update(bytes);
    return hash.digest('hex');
}

async function syncAsset(asset) {
    const output = fileURLToPath(new URL(`../public${asset.playbackPath}`, import.meta.url));
    const directory = dirname(output);
    const current = await sha256(output).catch(error => {
        if (error.code === 'ENOENT') return null;
        throw error;
    });

    if (current !== asset.sha256) {
        await mkdir(directory, { recursive: true });
        const temporary = await mkdtemp(join(directory, '.download-'));
        try {
            const candidate = join(temporary, asset.file);
            const mediaUrl = `${release.archive}/${asset.file}`;
            const revisionUrl = `${mediaUrl}?release=${asset.revision ?? release.revision}`;
            // Pages edges can briefly disagree after publication. Every URL must
            // still return the exact bytes pinned in the release manifest.
            let downloadError;
            for (const url of [mediaUrl, revisionUrl, `${revisionUrl}&retry=${Date.now()}`]) {
                try {
                    const response = await fetch(url, { signal: AbortSignal.timeout(45_000) });
                    if (!response.ok || !response.body) {
                        await response.body?.cancel();
                        throw new Error(`Teaser archive returned HTTP ${response.status}`);
                    }
                    await pipeline(Readable.fromWeb(response.body), createWriteStream(candidate));
                    if (await sha256(candidate) !== asset.sha256) {
                        throw new Error('The GitLab teaser asset does not match the published release checksum');
                    }
                    downloadError = undefined;
                    break;
                } catch (error) {
                    downloadError = error;
                }
            }
            if (downloadError) throw downloadError;
            await rename(candidate, output);
        } finally {
            await rm(temporary, { recursive: true, force: true });
        }
    }
    console.log(`Verified teaser release: ${asset.playbackPath}`);
}

await Promise.all([
    syncAsset(release.widescreen),
    syncAsset(release.portrait),
    syncAsset(release.captions),
    syncAsset(release.poster),
    syncAsset(release.transcript),
]);
