'use client';

import { useEffect, useId, useRef } from 'react';
import { ResponsiveArtwork } from './ResponsiveArtwork';

export interface ModalImage {
    src: string;
    alt: string;
    title?: string;
    meta?: string;
}

interface ImageModalProps {
    image: ModalImage;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
}

const controlClass = 'min-h-11 rounded border border-foreground/40 bg-background px-3 py-2 text-foreground hover:border-accent';

export function ImageModal({ image, onClose, onNext, onPrev }: ImageModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const opener = document.activeElement;
        const overflow = document.body.style.overflow;
        dialog.showModal();
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';

        return () => {
            dialog.close();
            document.body.style.overflow = overflow;
            if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            className="m-auto h-dvh max-h-dvh w-screen max-w-none border-0 bg-background p-0 text-foreground"
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
            onKeyDown={event => {
                if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
                if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    if (event.key === 'ArrowLeft') onPrev();
                    else onNext();
                }
            }}
        >
            <div className="flex h-full flex-col gap-2 p-3 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 id={titleId} aria-live="polite" aria-atomic="true" className="font-semibold">
                        {image.title || image.alt}
                    </h2>
                    <button ref={closeRef} type="button" className={controlClass} onClick={onClose}>Close</button>
                </div>
                <div className="relative min-h-0 flex-1">
                    <ResponsiveArtwork
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        className="absolute inset-0 h-full w-full object-contain"
                        sizes="calc(100vw - 24px)"
                        wide
                        eager
                    />
                </div>
                {image.meta && image.meta !== image.title && <p className="text-center text-sm">{image.meta}</p>}
                <div className="flex flex-wrap justify-center gap-2">
                    <button type="button" className={controlClass} onClick={onPrev}>Previous</button>
                    <button type="button" className={controlClass} onClick={onNext}>Next</button>
                    <a href={image.src} target="_blank" rel="noopener noreferrer" className={controlClass}>
                        Open original (new tab)
                    </a>
                </div>
            </div>
        </dialog>
    );
}
