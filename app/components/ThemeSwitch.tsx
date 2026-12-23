'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

const themes = {
    light: { Icon: Sun, label: 'Light', next: 'dark' },
    dark: { Icon: Moon, label: 'Dark', next: 'system' },
    system: { Icon: Monitor, label: 'System', next: 'light' },
} as const;

export default function ThemeSwitch() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="h-11 w-11" />;
    }

    const { Icon, label, next } = themes[theme === 'light' || theme === 'dark' ? theme : 'system'];
    const description = `Theme set to ${label.toLowerCase()}. Switch to ${themes[next].label.toLowerCase()} theme`;

    return (
        <button
            type="button"
            aria-label={description}
            title={description}
            onClick={() => setTheme(next)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-foreground/30 bg-primary/5 text-foreground hover:bg-primary/10"
        >
            <Icon aria-hidden="true" size={18} />
        </button>
    );
}
