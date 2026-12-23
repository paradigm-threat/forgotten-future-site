import { readFile } from 'node:fs/promises';

type Entry = { question: string; answer: string };
type PublicFaq = Record<'project' | 'ethics' | 'story', Entry[]>;

export async function loadPublicFaq(): Promise<PublicFaq> {
    const localFile = process.env.FF_FAQ_FILE;
    if (localFile) return JSON.parse(await readFile(localFile, 'utf8')) as PublicFaq;

    const revision = process.env.FF_PUBLIC_COMMIT || '62e8306012fae05a453adb01bd7954f5bfed4ff7';
    if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('FF_PUBLIC_COMMIT must be a published Git commit.');
    const response = await fetch(`https://gitlab.com/clevertree/ff-story/-/raw/${revision}/public-reference/faq.json`, {
        signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Could not load the public Forgotten Future FAQ (HTTP ${response.status}).`);
    return response.json() as Promise<PublicFaq>;
}
