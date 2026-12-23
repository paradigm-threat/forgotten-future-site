'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { X, Play, Pause, ChevronLeft, ChevronRight, ImageIcon, Maximize, Minimize } from 'lucide-react';
import { getStoryAssetUrl } from '@/lib/storyBrowser';
import { ResponsiveArtwork } from '@/app/components/ResponsiveArtwork';

export interface SlideshowConfig {
    recursive: boolean;
    random: boolean;
    animate: boolean;
    interval: number;
}

interface SlideshowPlayerProps {
    images: string[];
    onClose: () => void;
    config: SlideshowConfig;
    onChangeConfig: (config: SlideshowConfig) => void;
}

const ANIMATIONS = [
    'animate-ken-burns-zoom-in',
    'animate-ken-burns-zoom-out',
    'animate-ken-burns-pan-right',
    'animate-ken-burns-pan-left',
];

export const SlideshowPlayer: React.FC<SlideshowPlayerProps> = ({
    images,
    onClose,
    config,
    onChangeConfig
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(() => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [showControls, setShowControls] = useState(true);
    const [lastInteraction, setLastInteraction] = useState(Date.now());
    const [queue, setQueue] = useState<number[]>([]);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const containerRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = containerRef.current;
        if (!dialog) return;
        const opener = document.activeElement;
        const overflow = document.body.style.overflow;
        dialog.showModal();
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';

        const handleFsChange = () => setIsFullscreen(document.fullscreenElement === dialog);
        document.addEventListener('fullscreenchange', handleFsChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFsChange);
            if (document.fullscreenElement === dialog) void document.exitFullscreen().catch(() => {});
            dialog.close();
            document.body.style.overflow = overflow;
            if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
        };
    }, []);

    const toggleFullscreen = async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await containerRef.current?.requestFullscreen?.();
        } catch {
            // The dialog still fills the viewport when fullscreen permission is unavailable.
        }
    };

    // Initialize or reshuffle queue when config or images change
    useEffect(() => {
        let newQueue = Array.from({ length: images.length }, (_, i) => i);
        if (config.random) {
            for (let i = newQueue.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [newQueue[i], newQueue[j]] = [newQueue[j], newQueue[i]];
            }
        }
        setQueue(newQueue);
        setCurrentIndex(0);
    }, [config.random, images.length]);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    useEffect(() => {
        if (!isPlaying || images.length === 0) return;
        const timer = setInterval(nextSlide, config.interval * 1000);
        return () => clearInterval(timer);
    }, [isPlaying, nextSlide, config.interval, images.length]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
        if (!images.length || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.target instanceof HTMLElement && event.target.closest('input, select, textarea')) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            if (event.key === 'ArrowRight') nextSlide();
            else prevSlide();
        } else if (event.key === ' ' && event.target === event.currentTarget) {
            event.preventDefault();
            setIsPlaying(playing => !playing);
        }
    };

    // Handle idle UI fading
    useEffect(() => {
        const interval = setInterval(() => {
            if (Date.now() - lastInteraction > 3000) {
                setShowControls(false);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [lastInteraction]);

    const handleInteraction = () => {
        setShowControls(true);
        setLastInteraction(Date.now());
    };

    const currentImageIdx = images.length > 0 ? (queue[currentIndex] ?? 0) % images.length : 0;
    const currentImagePath = images[currentImageIdx];
    // Pick a deterministic but seemingly random animation for each index
    const animationClass = useMemo(() => {
        if (!config.animate) return '';
        return ANIMATIONS[currentImageIdx % ANIMATIONS.length];
    }, [currentImageIdx, config.animate]);

    return (
        <dialog
            ref={containerRef}
            aria-label="Project artwork slideshow"
            className="group m-0 h-dvh max-h-dvh w-screen max-w-none overflow-hidden border-0 bg-black p-0 text-white"
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
            onKeyDown={handleKeyDown}
            onPointerMove={handleInteraction}
            onFocusCapture={handleInteraction}
        >
            {!currentImagePath ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-slate-200">
                    <ImageIcon aria-hidden="true" size={48} />
                    <h2 className="text-xl font-bold">No images found</h2>
                    <p>Try including subfolders.</p>
                    <button ref={closeRef} type="button" onClick={onClose} className="min-h-11 rounded border border-white/50 px-4">
                        Close slideshow
                    </button>
                </div>
            ) : (
                <>
                <div
                    key={currentImagePath}
                    className={`absolute inset-0 z-0 ${animationClass}`}
                    style={{ '--slideshow-duration': `${config.interval}s` } as React.CSSProperties}
                >
                    <ResponsiveArtwork
                        src={getStoryAssetUrl(currentImagePath)}
                        storyPath={currentImagePath}
                        sizes="100vw"
                        alt={currentImagePath.split('/').pop()?.replace(/[-_]/g, ' ') ?? ''}
                        className="h-full w-full object-contain"
                        wide
                        eager
                    />
                </div>

                {/* UI Overlays */}
                <div className={`absolute inset-0 z-10 transition-opacity duration-500 bg-gradient-to-t from-black/60 via-transparent to-black/60 pointer-events-none ${showControls ? 'opacity-100' : 'opacity-0'}`} />

                {/* Top Bar */}
                <div className={`absolute top-0 left-0 right-0 z-20 gap-3 p-4 sm:p-6 flex items-center justify-between transition-transform duration-500 ${showControls ? 'translate-y-0' : '-translate-y-full group-focus-within:translate-y-0'}`}>
                    <div className="flex min-w-0 flex-col" aria-live={isPlaying ? "off" : "polite"}>
                        <span className="break-words text-lg font-bold tracking-tight text-white drop-shadow-lg">
                            {currentImagePath.split('/').pop()?.replace(/-/g, ' ')}
                        </span>
                        <span className="break-all text-xs font-mono text-white/75">
                            {currentIndex + 1} / {images.length} • {currentImagePath}
                        </span>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        aria-label="Close slideshow"
                        onClick={onClose}
                        className="shrink-0 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md pointer-events-auto"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Controls Bar */}
                <div className={`absolute bottom-0 left-0 right-0 z-20 p-8 flex flex-col items-center gap-6 transition-transform duration-500 ${showControls ? 'translate-y-0' : 'translate-y-full group-focus-within:translate-y-0'}`}>
                    <div className="flex items-center gap-8 pointer-events-auto">
                        <button aria-label="Previous slide" onClick={prevSlide} className="text-white/60 hover:text-white transition-colors">
                            <ChevronLeft size={48} />
                        </button>
                        <button
                            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-20 h-20 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center transition-all shadow-xl shadow-cyan-500/20"
                        >
                            {isPlaying ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-2" />}
                        </button>
                        <button aria-label="Next slide" onClick={nextSlide} className="text-white/60 hover:text-white transition-colors">
                            <ChevronRight size={48} />
                        </button>
                    </div>

                    <div className="flex max-w-full flex-wrap justify-center items-center gap-2 bg-black/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10 pointer-events-auto">
                        <div className="flex items-center gap-2 px-3 border-r border-white/10">
                            <span className="text-[10px] uppercase font-bold text-white/40">Speed</span>
                            <select
                                aria-label="Slide duration"
                                value={config.interval}
                                onChange={(e) => onChangeConfig({ ...config, interval: Number(e.target.value) })}
                                className="bg-transparent text-white text-sm cursor-pointer"
                            >
                                {[3, 5, 8, 10, 15, 30].map(v => <option key={v} value={v} className="bg-slate-900">{v}s</option>)}
                            </select>
                        </div>

                        <label className="flex items-center gap-2 px-3 border-r border-white/10 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={config.random}
                                onChange={(e) => onChangeConfig({ ...config, random: e.target.checked })}
                                className="h-4 w-4"
                            />
                            <span className={`text-[10px] uppercase font-bold transition-colors ${config.random ? 'text-cyan-400' : 'text-white/40'}`}>Shuffle</span>
                        </label>

                        <label className="flex items-center gap-2 px-3 border-r border-white/10 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={config.recursive}
                                onChange={(e) => onChangeConfig({ ...config, recursive: e.target.checked })}
                                className="h-4 w-4"
                            />
                            <span className={`text-[10px] uppercase font-bold transition-colors ${config.recursive ? 'text-cyan-400' : 'text-white/40'}`}>Recursive</span>
                        </label>

                        <label className="flex items-center gap-2 px-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={config.animate}
                                onChange={(e) => onChangeConfig({ ...config, animate: e.target.checked })}
                                className="h-4 w-4"
                            />
                            <span className={`text-[10px] uppercase font-bold transition-colors ${config.animate ? 'text-cyan-400' : 'text-white/40'}`}>Animation</span>
                        </label>

                        {typeof document !== 'undefined' && document.fullscreenEnabled && <button
                            type="button"
                            onClick={() => void toggleFullscreen()}
                            className="flex items-center gap-2 px-3 border-l border-white/10 text-white/40 hover:text-cyan-400 transition-colors"
                            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                        >
                            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                            <span className="text-[10px] uppercase font-bold">{isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>
                        </button>}
                    </div>
                </div>
                </>
            )}
        </dialog>
    );
};
