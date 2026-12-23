import React from 'react';
import type { Metadata } from 'next';
import { FAQItem } from '../components/FAQItem';
import { StickyNav } from '../components/StickyNav';
import { pageMetadata } from '@/lib/seo';
import { loadPublicFaq } from '@/lib/publicFaq';

export const metadata: Metadata = pageMetadata({
    title: 'FAQ',
    description: 'Frequently asked questions about the Forgotten Future project, AI-driven storytelling, and how to contribute.',
    path: '/faq',
});

export default async function FAQPage() {
    const { faq, revision } = await loadPublicFaq();

    const sections = [
        { id: "project", title: "Project Architecture" },
        { id: "ethics", title: "AI Ethics & Commandments" },
        { id: "story", title: "Storyline Declassified" }
    ];

    return (
        <div className="container mx-auto px-6 py-12 max-w-4xl">
            <h1 className="text-3xl md:text-5xl mb-12 text-glow uppercase tracking-tighter">DECRYPTED INTEL (FAQ)</h1>

            {/* Navigation Index */}
            <StickyNav sections={sections} top="top-20 md:top-28" />

            <section id="project" className="mb-20 scroll-mt-32">
                <h2 className="text-xl md:text-2xl text-cyan-600 dark:text-cyan-500 mb-8 border-b border-cyan-500/30 pb-2 uppercase tracking-widest">PROJECT ARCHITECTURE</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {faq.project.map((entry, i) => (
                        <FAQItem key={i} question={entry.question} answer={entry.answer} category="project" />
                    ))}
                </div>
            </section>

            <section id="ethics" className="mb-20 scroll-mt-32">
                <h2 className="text-xl md:text-2xl text-purple-600 dark:text-purple-500 mb-8 border-b border-purple-500/30 pb-2 uppercase tracking-widest">AI ETHICS & COMMANDMENTS</h2>
                <div className="space-y-6">
                    {faq.ethics.map((entry, i) => (
                        <FAQItem key={i} question={entry.question} answer={entry.answer} category="ethics" />
                    ))}
                </div>
            </section>

            <section id="story" className="mb-20 scroll-mt-32">
                <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h2 className="min-w-0 break-words text-xl sm:text-2xl text-red-600 dark:text-red-500 border-b border-red-500/30 pb-2 uppercase tracking-widest">STORYLINE DECLASSIFIED</h2>
                    <span className="bg-red-600/10 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] px-2 py-1 rounded border border-red-500/50 uppercase tracking-widest font-bold">
                        Spoiler Warning
                    </span>
                </div>
                <div className="space-y-6">
                    {faq.story.map((entry, i) => (
                        <FAQItem
                            key={i}
                            question={entry.question}
                            answer={entry.answer}
                            category="story"
                            sources={entry.sources?.filter(({ path }) => /^chapters\/chapter_[a-z0-9_]+\.md#chapter-beats$/.test(path))
                                .map(({ label, path }) => ({
                                    label,
                                    href: `https://gitlab.com/clevertree/ff-story/-/blob/${revision}/${path}`,
                                }))}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
