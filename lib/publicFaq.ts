import { readFile } from 'node:fs/promises';

type Entry = { question: string; answer: string; sources?: { label: string; path: string }[] };
type PublicFaq = Record<'project' | 'ethics' | 'story', Entry[]>;

export async function loadPublicFaq() {
    const localFile = process.env.FF_FAQ_FILE;
    const revision = process.env.FF_PUBLIC_COMMIT || 'da6955e34f622616781eedd64cde97e7295f73b5';
    if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('FF_PUBLIC_COMMIT must be a published Git commit.');
    if (localFile) return { faq: JSON.parse(await readFile(localFile, 'utf8')) as PublicFaq, revision };

    const response = await fetch(`https://gitlab.com/clevertree/ff-story/-/raw/${revision}/public-reference/faq.json`, {
        signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Could not load the public Forgotten Future FAQ (HTTP ${response.status}).`);
    return { faq: await response.json() as PublicFaq, revision };
}
