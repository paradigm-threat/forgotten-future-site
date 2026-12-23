'use client';

import React from 'react';
import { comingSoonMessage, ManuscriptVersion } from '../../lib/manuscript';

interface VersionSwitchProps {
    version: ManuscriptVersion;
    onVersionChange: (v: ManuscriptVersion) => void;
}

export const VersionSwitch: React.FC<VersionSwitchProps> = ({ version, onVersionChange }) => {
    return (
        <div className="flex flex-wrap items-center gap-2 bg-primary/5 p-1 rounded-lg border border-primary/10 no-print">
            <button
                type="button"
                aria-pressed={version === '13plus'}
                onClick={() => onVersionChange('13plus')}
                className={`min-h-11 px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${version === '13plus'
                    ? 'btn-toggle-active'
                    : 'btn-toggle-inactive'
                    }`}
            >
                {comingSoonMessage('13plus') ? '13+ · Coming soon' : '13+'}
            </button>
            <button
                type="button"
                aria-pressed={version === 'youngadult'}
                onClick={() => onVersionChange('youngadult')}
                className={`min-h-11 px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${version === 'youngadult'
                    ? 'bg-element-ethics text-white dark:text-slate-950 shadow-md shadow-element-ethics/50'
                    : 'btn-toggle-inactive'
                    }`}
            >
                Young Adult
            </button>
        </div>
    );
};
