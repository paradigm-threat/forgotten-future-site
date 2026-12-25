'use client';

import React, { useState, useCallback, useSyncExternalStore } from 'react';
import { ResponsiveArtwork } from '../components/ResponsiveArtwork';
import { MessageSquare, CheckCircle2 } from 'lucide-react';
import { CommentAnchor } from '../components/Feedback/CommentAnchor';
import { CommentPopup } from '../components/Feedback/CommentPopup';
import { SuccessPopup } from '../components/Feedback/SuccessPopup';
import { ImageModal } from '../components/ImageModal';
import { prefixPath } from '../../lib/utils';
import teaserRelease from '../../lib/teaser-release.json';

const widescreenTeaserViewport = '(min-width: 640px)';

function subscribeToTeaserViewport(notify: () => void) {
    const query = window.matchMedia(widescreenTeaserViewport);
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
}

function isNarrowTeaserViewport() {
    return !window.matchMedia(widescreenTeaserViewport).matches;
}

function TeaserPlayer() {
    const portrait = useSyncExternalStore(subscribeToTeaserViewport, isNarrowTeaserViewport, () => false);
    const video = portrait ? teaserRelease.portrait : teaserRelease.widescreen;

    return (
        <video
            className="aspect-[9/16] w-full rounded-lg border border-white/10 bg-black sm:aspect-video"
            controls
            playsInline
            preload="none"
            crossOrigin="anonymous"
            poster={portrait ? prefixPath(teaserRelease.poster.playbackPath) : prefixPath('/media/teaser/ff-title.png')}
            src={prefixPath(video.playbackPath)}
            aria-labelledby="teaser-title"
            aria-describedby="teaser-description"
        >
            {!portrait && (
                <track
                    kind="captions"
                    src={prefixPath(teaserRelease.captions.playbackPath)}
                    srcLang="en"
                    label="English"
                />
            )}
        </video>
    );
}

export default function MediaPage() {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
    const [isFeedbackMode, setIsFeedbackMode] = useState(false);
    const [activeComment, setActiveComment] = useState<{ path: string; anchorId: string } | null>(null);
    const [submittedPrUrl, setSubmittedPrUrl] = useState<string | null>(null);

    const isStatic = process.env.NEXT_PUBLIC_IS_STATIC === 'true';

    const images = [
        { src: prefixPath('/media/teaser/hero_redacted_prophecy.png'), title: 'Redacted Prophecy', meta: 'Initial Contact Record' },
        { src: prefixPath('/media/teaser/hero_synodic_walkers.png'), title: 'First Wave', meta: 'The Fallacy Broadcast' },
        { src: prefixPath('/media/settings/after-time/moon/lunar-approach-near-side.png'), title: 'The first lunar approach', meta: 'The low Moon shares Earth’s air. Its near-side ring faces Earth’s core.' },
        { src: prefixPath('/media/teaser/hero_disintegrating_moon.png'), title: 'The Hollow Moon fractures', meta: 'The lunar slab breaks loose with Cradle Prime still rooted above the scarred Earth' },
        { src: prefixPath('/media/settings/after-time/moon/great-fry-northern-africa.png'), title: 'Northern Africa during the Great Fry', meta: 'Tectonic damage spreads from the Atlantic to Egypt and into neighboring continents' },
        { src: prefixPath('/media/teaser/hero_windows_sigh.png'), title: 'Windows Sigh', meta: 'Structural Meltdown' },
        { src: prefixPath('/media/teaser/hero_great_fry.png'), title: 'Self-replicating machine', meta: 'Synodic shards gather beneath the bright, intact Moon during the Great Fry' },
        { src: prefixPath('/media/teaser/hero_lightning_scars.png'), title: 'Lightning Scars', meta: 'Electrical Resonance' },
        { src: prefixPath('/media/teaser/hero_melting_building.png'), title: 'Resonance Meltdown', meta: 'Resonance Meltdown' },
        { src: prefixPath('/media/settings/after-time/fire_city/ember-basin-fire-city.png'), title: 'The Ember Basin Fire City', meta: 'Gorgon builders maintain their heat refuge' },
        { src: prefixPath('/media/teaser/hero_incubating_cube.png'), title: 'Reincarnation', meta: 'Vessel Synthesis' },
        { src: prefixPath('/media/characters/vector/vector-wide.png'), title: 'Vector’s squad', meta: 'One soul across several Core-built bodies' },
        { src: prefixPath('/media/teaser/hero_lem_moon.png'), title: 'Isolation', meta: 'Lunar Surface Fragment' },
        { src: prefixPath('/media/settings/after-time/earth-ruin/lem-earth-ruin.png'), title: 'The Earth Ruin', meta: 'Lem wakes in the living roots of an abandoned laboratory' },
        { src: prefixPath('/media/teaser/hero_2_mechanical_white_forest_2.png'), title: 'White Forest Outreach', meta: 'A seed-grown water wagon in a city after the services fail' },
        { src: prefixPath('/media/settings/after-time/archipelago/archipelago-portrait.png'), title: 'Core floating installation', meta: 'Core buildings sit on a suspended lunar slab' },
        { src: prefixPath('/media/teaser/ff-title.png'), title: 'Logo Concept', meta: 'Official Wuxing Alignment' },
    ];

    const lateScenes = [
        { src: prefixPath('/media/settings/after-time/northern_villages/maya-ait-aman.png'), title: 'Maya appears at Ait-Aman', meta: 'Chapter 51 · Specter · Ark Prime is still aloft' },
        { src: prefixPath('/media/settings/after-time/archipelago/ark-prime-fall.png'), title: 'Ark Prime loses lift', meta: 'Chapter 52 · Breach · Ku’s view from the ground' },
        { src: prefixPath('/media/settings/after-time/megacities/gorgon-great-exit.png'), title: 'The Great Exit', meta: 'Gorgons break free of city infrastructure and form a caravan toward a rekindled Fire City' },
    ];
    const gallery = [...images, ...lateScenes];
    const publicCount = images.length;
    const lateCount = lateScenes.length;

    const openImage = (index: number) => setSelectedImageIndex(index);
    const closeImage = useCallback(() => setSelectedImageIndex(null), []);

    const stepImage = useCallback((direction: number) => {
        setSelectedImageIndex(current => {
            if (current === null) return null;
            const offset = current >= publicCount ? publicCount : 0;
            const count = offset ? lateCount : publicCount;
            return offset + (current - offset + direction + count) % count;
        });
    }, [lateCount, publicCount]);

    const selectedImage = selectedImageIndex === null ? null : gallery[selectedImageIndex];

    return (
        <div className="container mx-auto px-6 lg:px-16 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-cyan-500/30 pb-8">
                <h1 className="text-3xl md:text-5xl text-glow uppercase tracking-tighter transition-all">RECORDS OF THE REVELATION</h1>

                <div className="flex items-center gap-4 no-print">
                    {submittedPrUrl && (
                        <div className="flex items-center gap-2 text-green-400 text-[10px] uppercase font-bold animate-pulse">
                            <CheckCircle2 size={12} /> PR Created
                        </div>
                    )}
                    {!isStatic && (
                        <button
                            onClick={() => setIsFeedbackMode(!isFeedbackMode)}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full border transition-all text-[10px] uppercase font-bold tracking-widest ${isFeedbackMode
                                ? 'bg-cyan-500 border-cyan-400 text-black shadow-lg shadow-accent/50'
                                : 'bg-black border-white/10 text-muted hover:border-white/30'
                                }`}
                        >
                            <MessageSquare size={12} />
                            {isFeedbackMode ? 'Selection Mode: ON' : 'Feedback Mode'}
                        </button>
                    )}
                </div>
            </div>

            <section className="mb-24" aria-labelledby="teaser-title">
                <h2 id="teaser-title" className="mb-5 border-b border-cyan-500/30 pb-2 text-xl uppercase tracking-widest md:text-2xl">
                    Stars Die Teaser
                </h2>
                <figure className="glass-panel p-4 md:p-8">
                    <TeaserPlayer />
                    <figcaption className="mt-5">
                        <p className="text-foreground">5:01 · Music by Porcupine Tree</p>
                        <p id="teaser-description" className="mt-2 text-secondary">
                            The Great Fry scorches Earth. Lem wakes in an overgrown laboratory as the Gorgons build a refuge in the Ember Basin.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-6">
                            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={prefixPath(teaserRelease.transcript.playbackPath)}>
                                Read the descriptive transcript
                            </a>
                            <a className="inline-flex min-h-11 items-center underline underline-offset-4 sm:hidden" href={prefixPath(teaserRelease.portrait.playbackPath)}>
                                Open portrait MP4
                            </a>
                            <a className="hidden min-h-11 items-center underline underline-offset-4 sm:inline-flex" href={prefixPath(teaserRelease.widescreen.playbackPath)}>
                                Open widescreen MP4
                            </a>
                        </div>
                    </figcaption>
                </figure>
            </section>

            {/* Visual Archive Section */}
            <section className="mb-24">
                <div className="flex items-center justify-between mb-8 border-b border-cyan-500/30 pb-2">
                    <h2 className="text-xl md:text-2xl uppercase tracking-widest">Visual Schematics</h2>
                    <span className="text-[9px] text-muted uppercase tracking-widest italic opacity-50">May contain visual spoilers</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((item, i) => {
                        const imageId = item.title.toLowerCase().replace(/[^a-z0-9]/g, '-');
                        return (
                            <CommentAnchor
                                key={i}
                                path="media"
                                anchorId={imageId}
                                isActive={isFeedbackMode}
                                onOpenComment={(path, anchorId) => setActiveComment({ path, anchorId })}
                            >
                                <div className="glass-panel overflow-hidden">
                                    <button
                                        type="button"
                                        className="block w-full text-left disabled:cursor-default"
                                        aria-haspopup="dialog"
                                        aria-label={`View ${item.title}`}
                                        disabled={isFeedbackMode}
                                        onClick={() => openImage(i)}
                                    >
                                    <span className="relative mb-4 block aspect-video overflow-hidden rounded bg-background/40">
                                        <ResponsiveArtwork
                                            src={item.src}
                                            alt={item.title}
                                            className="absolute inset-0 h-full w-full object-cover"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                        />
                                    </span>
                                    </button>
                                    <h3 className="mb-1 text-sm font-semibold uppercase tracking-widest text-foreground">{item.title}</h3>
                                    <p className="text-[10px] text-muted uppercase tracking-widest">{item.meta}</p>
                                </div>
                            </CommentAnchor>
                        );
                    })}
                </div>
            </section>

            <details className="glass-panel mb-16 p-6">
                <summary className="min-h-11 cursor-pointer py-2 text-lg font-semibold">Late-chapter artwork (spoilers)</summary>
                <div className="mt-4 grid gap-6 sm:grid-cols-2">
                    {lateScenes.map((item, index) => (
                        <figure key={item.src} className="min-w-0">
                            <button
                                type="button"
                                aria-haspopup="dialog"
                                aria-label={`View ${item.title}`}
                                className="relative block aspect-video w-full overflow-hidden rounded bg-background"
                                onClick={() => openImage(publicCount + index)}
                            >
                                <ResponsiveArtwork
                                    src={item.src}
                                    alt=""
                                    sizes="(max-width: 639px) 90vw, 44vw"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </button>
                            <figcaption className="mt-2 text-sm">
                                <strong className="block">{item.title}</strong>
                                <span className="text-secondary">{item.meta}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </details>

            {selectedImage && (
                <ImageModal
                    image={{
                        src: selectedImage.src,
                        alt: selectedImage.title,
                        title: selectedImage.title,
                        meta: selectedImage.meta
                    }}
                    onClose={closeImage}
                    onNext={() => stepImage(1)}
                    onPrev={() => stepImage(-1)}
                />
            )}

            {activeComment && (
                <CommentPopup
                    path={activeComment.path}
                    anchorId={activeComment.anchorId}
                    onClose={() => setActiveComment(null)}
                    onSuccess={(url) => {
                        setSubmittedPrUrl(url);
                    }}
                />
            )}

            {submittedPrUrl && (
                <SuccessPopup
                    prUrl={submittedPrUrl}
                    onClose={() => setSubmittedPrUrl(null)}
                />
            )}
        </div>
    );
}

