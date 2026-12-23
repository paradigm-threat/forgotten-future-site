import type { ComponentProps } from 'react';
import { getStorySourceWebUrl } from '@/lib/storyBrowser';
import { InfoCard } from '../components/InfoCard';
import { characterTimelines, type CharacterTimelineId } from './timelines';

type CharacterCardProps = ComponentProps<typeof InfoCard> & { timeline: CharacterTimelineId };

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';

export function CharacterCard({ timeline, description, ...card }: CharacterCardProps) {
    return (
        <InfoCard
            {...card}
            description={
                <>
                    {description}
                    <details id={timeline + '-timeline'} className="border-t border-foreground/20 pt-2 text-sm text-foreground">
                        <summary className={'min-h-8 cursor-pointer rounded px-1 py-1 font-semibold hover:underline ' + focus}>
                            Story timeline (spoilers)<span className="sr-only"> for {card.title}</span>
                        </summary>
                        <ol className="mt-2 list-decimal space-y-3 pl-6 pr-1 leading-relaxed">
                            {characterTimelines[timeline].map(([source, event]) => {
                                const chapter = source.match(/^(\d+)_/);
                                const path = chapter ? 'chapters/chapter_' + source + '.md' : source;
                                const label = chapter ? 'Chapter ' + Number(chapter[1]) : 'Story reference';
                                return (
                                    <li key={event} className="pl-1">
                                        <a href={getStorySourceWebUrl(path)} className={'inline-block min-h-6 rounded underline underline-offset-2 ' + focus}>
                                            {label}
                                        </a>
                                        <p>{event}</p>
                                    </li>
                                );
                            })}
                        </ol>
                    </details>
                </>
            }
        />
    );
}
