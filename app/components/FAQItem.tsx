'use client';

import React from 'react';

interface FAQItemProps {
    question: string;
    answer: string;
    sources?: { label: string; href: string }[];
    category?: 'project' | 'ethics' | 'story';
}

export const FAQItem: React.FC<FAQItemProps> = ({ question, answer, sources, category = 'project' }) => {
    let borderColor = 'border-l-accent/30';
    let questionColor = 'text-accent';

    if (category === 'ethics') {
        borderColor = 'border-l-element-ethics/30';
        questionColor = 'text-element-ethics';
    } else if (category === 'story') {
        borderColor = 'border-l-element-fire/30';
        questionColor = 'text-element-fire';
    }

    return (
        <div className={`glass-panel p-6 border-l-2 ${borderColor}`}>
            <h3 className={`text-lg ${questionColor} mb-2 uppercase tracking-tighter italic font-semibold`}>
                {category === 'story' ? `Q: ${question}` : question}
            </h3>
            <div className={`text-secondary text-sm leading-relaxed [overflow-wrap:anywhere] ${category === 'story' ? 'pl-4 border-l border-primary/10' : ''}`}>
                {category === 'story' ? `A: ${answer}` : answer}
                {sources?.length ? (
                    <ul className="mt-3 flex list-none flex-wrap gap-x-4 gap-y-2 p-0">
                        {sources.map(({ label, href }) => (
                            <li key={href}>
                                <a href={href} className="inline-flex min-h-6 items-center underline underline-offset-2">{label}</a>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </div>
    );
};
