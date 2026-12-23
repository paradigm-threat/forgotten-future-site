'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { prefixPath } from '@/lib/utils';
import ThemeSwitch from './ThemeSwitch';

const navLinks = [
    { href: '/story', label: 'Story' },
    { href: '/browser', label: 'Browser' },
    { href: '/characters', label: 'Characters' },
    { href: '/locations', label: 'Locations' },
    { href: '/media', label: 'Media' },
    { href: '/manuscript', label: 'Manuscript' },
    { href: '/game', label: 'Game' },
    { href: '/faq', label: 'FAQ' },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const menu = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();
    const currentPage = pathname?.replace(/\/$/, '') || '/';

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 1280px)');
        const closeOnDesktop = () => {
            if (desktop.matches) menu.current?.close();
        };

        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);

    function openMenu() {
        menu.current?.showModal();
        closeButton.current?.focus();
        setIsOpen(true);
    }

    return (
        <nav aria-label="Main" className="container mx-auto flex items-center justify-between gap-3 px-4 py-2 md:px-6 md:py-3">
            <Link href="/" aria-current={currentPage === '/' ? 'page' : undefined} className="flex min-w-0 items-center">
                {/* The static artwork build provides each device-pixel density. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={prefixPath('/artwork/header-logo-256.webp')}
                    srcSet={[256, 384, 512, 768].map(width => `${prefixPath(`/artwork/header-logo-${width}.webp`)} ${width}w`).join(', ')}
                    sizes="(min-width: 768px) 240px, 144px"
                    width={256}
                    height={85}
                    alt="Forgotten Future"
                    className="h-12 w-[min(55vw,12rem)] object-contain object-left md:h-20 md:w-64"
                />
            </Link>

            <div className="hidden items-center gap-5 text-sm font-medium uppercase tracking-wide xl:flex">
                {navLinks.map(link => (
                    <Link key={link.href} href={link.href} aria-current={currentPage === link.href ? 'page' : undefined} className="hover:text-accent aria-[current=page]:underline">
                        {link.label}
                    </Link>
                ))}
                <ThemeSwitch />
            </div>

            <button
                type="button"
                className="mobile-menu-trigger xl:hidden"
                onClick={openMenu}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                aria-haspopup="dialog"
            >
                <Menu size={20} aria-hidden="true" />
                Menu
            </button>

            <dialog
                id="mobile-navigation"
                ref={menu}
                className="mobile-navigation"
                aria-labelledby="mobile-navigation-title"
                onClose={() => setIsOpen(false)}
                onKeyDown={event => {
                    if (event.key !== 'Tab') return;
                    const focusable = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];
                    const active = document.activeElement;
                    if (event.shiftKey && active === first) {
                        event.preventDefault();
                        last?.focus();
                    } else if (!event.shiftKey && active === last) {
                        event.preventDefault();
                        first?.focus();
                    }
                }}
                onClick={event => {
                    if (event.target === event.currentTarget) menu.current?.close();
                }}
            >
                <div className="mobile-navigation-content">
                    <div className="mobile-navigation-heading">
                        <h2 id="mobile-navigation-title">Explore Forgotten Future</h2>
                        <button
                            ref={closeButton}
                            type="button"
                            className="mobile-menu-close"
                            aria-label="Close menu"
                            onClick={() => menu.current?.close()}
                        >
                            <X size={22} aria-hidden="true" />
                        </button>
                    </div>

                    <ul className="mobile-navigation-links">
                        {navLinks.map(link => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    aria-current={currentPage === link.href ? 'page' : undefined}
                                    onClick={() => menu.current?.close()}
                                >
                                    {link.label}
                                    <ChevronRight size={18} aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mobile-navigation-theme">
                        <span>Theme</span>
                        <ThemeSwitch />
                    </div>
                </div>
            </dialog>
        </nav>
    );
}
