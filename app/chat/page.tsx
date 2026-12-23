import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    title: 'Discuss Forgotten Future',
    description: 'Ask questions, share ideas, and give feedback in the public Forgotten Future room.',
    path: '/chat',
});

const chatOrigin = process.env.NEXT_PUBLIC_FF_CHAT_ORIGIN || 'https://api.clevertree.chat';
const roomUrl = new URL('/fronts/room/live.html?c=forgotten-future&title=Forgotten+Future&ai=0', chatOrigin).href;

export default function DiscussionPage() {
    return (
        <section className="flex min-h-[calc(100dvh-5rem)] flex-col gap-3 px-4 pb-4 pt-6">
            <Link href="/" className="self-start underline">Back to Forgotten Future</Link>
            <h1 className="text-2xl">Discuss Forgotten Future</h1>
            <p>Ask questions, share ideas, and give feedback. Messages are public and appear on IRC.</p>
            <iframe
                title="Forgotten Future public discussion"
                src={roomUrl}
                className="min-h-[26rem] w-full flex-1 border border-current"
                referrerPolicy="strict-origin-when-cross-origin"
            />
            <a href={roomUrl} className="self-start underline">Open chat in its own page</a>
        </section>
    );
}
