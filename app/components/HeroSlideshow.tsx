'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ResponsiveArtwork } from './ResponsiveArtwork';

interface HeroSlideshowProps {
    slides: { src: string; title: string }[];
    children: ReactNode;
}

interface SlideChange {
    index: number;
    ready: boolean;
    manual: boolean;
}

const slideInterval = 8000;
const fadeDuration = 1000;
const arrowClass = 'absolute top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white hover:bg-black/55';

export default function HeroSlideshow({ slides, children }: HeroSlideshowProps) {
    const [index, setIndex] = useState(0);
    const [incoming, setIncoming] = useState<SlideChange>();
    const [announcement, setAnnouncement] = useState('');
    const [reducedMotion, setReducedMotion] = useState(true);
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const count = slides.length;

    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReducedMotion(preference.matches);
        update();
        preference.addEventListener('change', update);
        return () => preference.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (reducedMotion || !visible || incoming || count < 2) return;
        let timer: number | undefined;
        const schedule = () => {
            window.clearTimeout(timer);
            if (document.hidden) return;
            timer = window.setTimeout(() => {
                setIncoming(current => current ?? { index: (index + 1) % count, ready: false, manual: false });
            }, slideInterval);
        };
        schedule();
        document.addEventListener('visibilitychange', schedule);
        return () => {
            window.clearTimeout(timer);
            document.removeEventListener('visibilitychange', schedule);
        };
    }, [count, index, incoming, reducedMotion, visible]);

    useEffect(() => {
        if (!incoming?.ready) return;
        const finish = () => {
            setIndex(incoming.index);
            if (incoming.manual) {
                setAnnouncement(`${slides[incoming.index].title}. Slide ${incoming.index + 1} of ${count}.`);
            }
            setIncoming(undefined);
        };

        // Keep both decoded layers mounted past the animation's final frame.
        const timer = window.setTimeout(finish, reducedMotion ? 0 : fadeDuration + 50);
        return () => window.clearTimeout(timer);
    }, [count, incoming, reducedMotion, slides]);

    function move(direction: number) {
        if (count < 2) return;
        setIncoming(current => current ?? {
            index: (index + direction + count) % count,
            ready: false,
            manual: true,
        });
    }

    const frames = incoming ? [index, incoming.index] : [index];

    return (
        <section
            ref={sectionRef}
            aria-label="Story artwork"
            aria-roledescription={count > 1 ? 'carousel' : undefined}
            className="relative flex min-h-[min(75svh,46rem)] flex-col items-center justify-center overflow-hidden border-b border-foreground/10 py-16"
            onKeyDown={event => {
                if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                move(event.key === 'ArrowLeft' ? -1 : 1);
            }}
        >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {frames.map(frame => {
                    const slide = slides[frame];
                    if (!slide) return null;
                    const next = frame === incoming?.index;
                    return (
                        <div
                            className={`absolute inset-0 ${next ? (incoming?.ready ? 'hero-slide-in' : 'opacity-0') : ''}`}
                            key={slide.src}
                        >
                            <ResponsiveArtwork
                                src={slide.src}
                                alt=""
                                sizes="100vw"
                                className="absolute inset-0 h-full w-full object-cover"
                                wide
                                eager
                                onReady={next ? () => {
                                    setIncoming(current => current?.index === frame && !current.ready
                                        ? { ...current, ready: true }
                                        : current);
                                } : undefined}
                                onUnavailable={next ? () => {
                                    setIncoming(current => current?.index === frame ? undefined : current);
                                } : undefined}
                            />
                        </div>
                    );
                })}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-black/65" />
            {children}
            {count > 1 && (
                <>
                    <button type="button" className={`${arrowClass} left-1 sm:left-4`} aria-label="Previous slide" onClick={() => move(-1)}>
                        <ChevronLeft size={24} aria-hidden="true" />
                    </button>
                    <button type="button" className={`${arrowClass} right-1 sm:right-4`} aria-label="Next slide" onClick={() => move(1)}>
                        <ChevronRight size={24} aria-hidden="true" />
                    </button>
                    <p className="sr-only" aria-live="polite">{announcement}</p>
                </>
            )}
        </section>
    );
}
