'use client';

import React, { useRef, useState, memo } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { prefixPath } from '@/lib/utils';
import ThemeSwitch from './ThemeSwitch';

const Navigation = memo(function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();
    const currentPage = pathname?.replace(/\/$/, '') || '/';

    const navLinks = [
        { href: '/story', label: 'Story' },
        { href: '/browser', label: 'Browser' },
        { href: '/characters', label: 'Characters' },
        { href: '/locations', label: 'Locations' },
        { href: '/media', label: 'Media' },
        { href: '/manuscript', label: 'Manuscript' },
        { href: '/game', label: 'Game' },
        { href: '/faq', label: 'FAQ' }
    ];

    return (
        <nav
            aria-label="Main"
            className="container relative mx-auto flex items-center justify-between px-4 py-4 md:px-6"
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
            }}
            onKeyDown={event => {
                if (isOpen && event.key === 'Escape') {
                    event.preventDefault();
                    setIsOpen(false);
                    menuButton.current?.focus();
                }
            }}
        >
            {/* Logo */}
            <Link href="/" aria-current={currentPage === "/" ? "page" : undefined} className="flex items-center group z-[60]">
                <div className="relative w-12 h-12 md:w-20 md:h-20 flex-shrink-0">
                    <Image
                        src={prefixPath('/artwork/nav-icon.webp')}
                        alt=""
                        fill
                        unoptimized
                        className="object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
                <div className="relative h-8 md:h-12 w-36 md:w-52">
                    <Image
                        src={prefixPath('/artwork/nav-wordmark.webp')}
                        alt="Forgotten Future"
                        fill
                        unoptimized
                        className="object-contain"
                        priority
                    />
                </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-5 uppercase text-sm tracking-wide font-medium">
                {navLinks.map(link => (
                    <Link key={link.href} href={link.href} aria-current={currentPage === link.href ? "page" : undefined} className="hover:text-accent aria-[current=page]:underline">
                        {link.label}
                    </Link>
                ))}
                <ThemeSwitch />
            </div>

            {/* Mobile Hamburger Button */}
            <button
                ref={menuButton}
                type="button"
                className="z-[60] flex min-h-11 min-w-11 items-center justify-center p-2 text-accent xl:hidden"
                onClick={() => setIsOpen(open => !open)}
                aria-label="Site menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
            >
                <div aria-hidden="true" className="w-6 h-5 relative flex flex-col justify-between">
                    <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
            </button>

            {/* Mobile Nav Overlay */}
            <div id="mobile-navigation" className={`absolute inset-x-0 top-full z-[50] max-h-[calc(100dvh-6rem)] overflow-y-auto border-b border-foreground/20 bg-background shadow-xl xl:hidden ${isOpen ? 'block' : 'hidden'}`}>
                <div className="flex flex-col items-center justify-center gap-1 px-5 py-4 text-foreground">
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="min-h-11 w-full py-3 text-center hover:text-accent aria-[current=page]:underline"
                            aria-current={currentPage === link.href ? "page" : undefined}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-2">
                        <ThemeSwitch />
                    </div>
                </div>
            </div>
        </nav>
    );
})

export default Navigation;
