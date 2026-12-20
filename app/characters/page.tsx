'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { ImageModal } from '../components/ImageModal';
import { InfoCard } from '../components/InfoCard';
import { prefixPath } from '@/lib/utils';

interface Character {
    id: string;
    name: string;
    category: string;
    images: { src: string; alt: string }[];
}

const CHARACTERS: Character[] = [
    {
        id: 'ren',
        name: 'Lem',
        category: 'Vessel',
        images: [
            { src: prefixPath('/media/characters/lem/lem-landscape.png'), alt: 'Lem - Wood Vessel' },
            { src: prefixPath('/media/characters/lem/lem-landscape-variant.png'), alt: 'Lem - Wood Vessel (Variant)' },
            { src: prefixPath('/media/characters/lem/lem-landscape-variant2.png'), alt: 'Lem - Wood Vessel (Variant 2)' }
        ]
    },
    {
        id: 'lynn',
        name: 'Lynn',
        category: 'Vessel',
        images: [
            { src: prefixPath('/media/characters/lynn/lynn-landscape.png'), alt: 'Lynn - Water Vessel' },
            { src: prefixPath('/media/characters/lynn/lynn-landscape2.png'), alt: 'Lynn - Water Vessel (Alt)' },
            { src: prefixPath('/media/characters/lynn/lynn-zenith.png'), alt: 'Lynn - Zenith Form' },
            { src: prefixPath('/media/characters/lynn/lynn-fragments.png'), alt: 'Lynn - Fragments' },
            { src: prefixPath('/media/characters/lynn/lynn-zero.png'), alt: 'Lynn - Cradle Zero' },
            { src: prefixPath('/media/characters/lynn/lynn-nexus.png'), alt: 'Lynn - Nexus Connection' },
            { src: prefixPath('/media/characters/lynn/lynn-reset.png'), alt: 'Lynn - Reset' },
            { src: prefixPath('/media/characters/lynn/lynn-blackout.png'), alt: 'Lynn - Blackout' },
            { src: prefixPath('/media/characters/lynn/lynn-glass-locket-landscape.png'), alt: 'Lynn - Glass Locket' },
            { src: prefixPath('/media/characters/lynn/glass-locket-portrait.png'), alt: 'Lynn - Glass Locket (Portrait)' }
        ]
    },
    {
        id: 'rahu',
        name: 'Rahu',
        category: 'Vessel',
        images: [
            { src: prefixPath('/media/characters/rahu/rahu-landscape.png'), alt: 'Rahu - Fire Vessel' },
            { src: prefixPath('/media/characters/rahu/rahu-landscape2.png'), alt: 'Rahu - Fire Vessel (Alt)' },
            { src: prefixPath('/media/characters/rahu/rahu-landscape3.png'), alt: 'Rahu - Fire Vessel (Landscape 3)' },
            { src: prefixPath('/media/characters/rahu/rahu-landscape4.png'), alt: 'Rahu - Fire Vessel (Landscape 4)' },
            { src: prefixPath('/media/characters/rahu/rahu-nexus.png'), alt: 'Rahu - Nexus Form' },
            { src: prefixPath('/media/characters/rahu/rahu-duel.png'), alt: 'Rahu - The Duel' },
            { src: prefixPath('/media/characters/rahu/rahu-ambush.png'), alt: 'Rahu - Ambush' },
            { src: prefixPath('/media/characters/rahu/rahu-sacrifice.png'), alt: 'Rahu - Sacrifice' },
            { src: prefixPath('/media/characters/rahu/rahu-colonization.png'), alt: 'Rahu - Colonization' },
            { src: prefixPath('/media/characters/rahu/rahus-blade.png'), alt: "Rahu's Blade" }
        ]
    },
    {
        id: 'ajax',
        name: 'Ajax',
        category: 'Vessel',
        images: [
            { src: prefixPath('/media/characters/ajax/ajax-landscape.png'), alt: 'Ajax - Earth Vessel' },
            { src: prefixPath('/media/characters/ajax/ajax-portrait.png'), alt: 'Ajax - Portrait' },
            { src: prefixPath('/media/characters/ajax/ajax-descent.png'), alt: 'Ajax - Descent' },
            { src: prefixPath('/media/characters/ajax/ajax-nexus.png'), alt: 'Ajax - Nexus' },
            { src: prefixPath('/media/characters/ajax/ajax-cradle-alpha.png'), alt: 'Ajax - Cradle Alpha' }
        ]
    },
    {
        id: 'arlo',
        name: 'Arlo',
        category: 'Survivor',
        images: [
            { src: prefixPath('/media/characters/arlo/arlo-landscape.png'), alt: 'Arlo - The Tech-Welder' },
            { src: prefixPath('/media/characters/arlo/arlo-high-enclave.png'), alt: 'Arlo - High Enclave' },
            { src: prefixPath('/media/characters/arlo/arlo-pillar.png'), alt: 'Arlo at the Pillar' }
        ]
    },
    {
        id: 'azar',
        name: 'Azar',
        category: 'Survivor',
        images: [
            { src: prefixPath('/media/characters/azar/azar-landscape.png'), alt: 'Old Man Azar - Keeper of the Root' },
            { src: prefixPath('/media/characters/azar/azar-ground-wire.png'), alt: 'Azar - The Ground Wire' }
        ]
    },
    {
        id: 'cassia_vane',
        name: 'Cassia Vane',
        category: 'Archivist',
        images: [
            { src: prefixPath('/media/characters/cassia_vane/cassia_vane-landscape.png'), alt: 'Cassia Vane' },
            { src: prefixPath('/media/characters/cassia_vane/cassia_vane_landscape2.png'), alt: 'Cassia Vane - Analytical' },
            { src: prefixPath('/media/characters/cassia_vane/cassia-awakened.png'), alt: 'Cassia - Awakened' },
            { src: prefixPath('/media/characters/cassia_vane/cassia-emmisary.png'), alt: 'Cassia - Core Emissary' }
        ]
    },
    {
        id: 'elowen',
        name: 'Elowen',
        category: 'Architect',
        images: [
            { src: prefixPath('/media/characters/elowen/elowen-landscape.png'), alt: 'Dr. Elowen Vane' },
            { src: prefixPath('/media/characters/elowen/elowen_storyboard.png'), alt: 'Dr. Elowen Vane - Storyboard' },
            { src: prefixPath('/media/characters/elowen/elowen_storyboard_gorgon.png'), alt: 'Dr. Elowen Vane - Gorgon Research' },
            { src: prefixPath('/media/characters/elowen/elowen-wuxing-landscape.png'), alt: 'Dr. Elowen Vane - Wu Xing' },
            { src: prefixPath('/media/characters/elowen/elowen-diurnal-cycle.png'), alt: 'Dr. Elowen Vane - Diurnal Cycle' },
            { src: prefixPath('/media/characters/elowen/elowen-feng-shui.png'), alt: 'Dr. Elowen Vane - Feng Shui' },
            { src: prefixPath('/media/characters/elowen/elowen-five-animals.png'), alt: 'Dr. Elowen Vane - Five Animals' },
            { src: prefixPath('/media/characters/elowen/elowen-ming-nayin.png'), alt: 'Dr. Elowen Vane - Ming Nayin' },
            { src: prefixPath('/media/characters/elowen/elowen-phases-of-year.png'), alt: 'Dr. Elowen Vane - Phases of Year' },
            { src: prefixPath('/media/characters/elowen/elowen-wuxing-music.png'), alt: 'Dr. Elowen Vane - Wu Xing Music' }
        ]
    },
    {
        id: 'anton_drexler',
        name: 'Anton Drexler',
        category: 'Archivist',
        images: [
            { src: prefixPath('/media/characters/anton_drexler/anton_drexler-landscape.png'), alt: 'Overseer Anton Drexler' },
            { src: prefixPath('/media/characters/anton_drexler/anton_drexler_storyboard.png'), alt: 'Overseer Anton Drexler - Storyboard' },
            { src: prefixPath('/media/characters/anton_drexler/anton_drexler_character_sheet.png'), alt: 'Overseer Anton Drexler - Character Sheet' }
        ]
    },
    {
        id: 'iris_novak',
        name: 'Iris Novak',
        category: 'Archivist',
        images: [
            { src: prefixPath('/media/characters/iris_novak/iris_novak-landscape.png'), alt: 'Commander Iris Novak' },
            { src: prefixPath('/media/characters/iris_novak/iris_novak-portrait.png'), alt: 'Iris Novak - Portrait' },
            { src: prefixPath('/media/characters/iris_novak/iris_novak-reset.png'), alt: 'Iris Novak - Tactical Reset' },
            { src: prefixPath('/media/characters/iris_novak/iris_novak-abortion.png'), alt: 'Iris Novak - Tactical Breach' }
        ]
    },
    {
        id: 'myrr',
        name: 'Myrr',
        category: 'Survivor',
        images: [
            { src: prefixPath('/media/characters/myrr/myrr-landscape-blonde.png'), alt: 'Myrr - Leader of the Analog Sanctuary' },
            { src: prefixPath('/media/characters/myrr/myrr-landscape.png'), alt: 'Myrr - Analog Core' },
            { src: prefixPath('/media/characters/myrr/myrr-portrait.png'), alt: 'Myrr - Portrait' }
        ]
    },
    {
        id: 'vector',
        name: 'Vector',
        category: 'Archivist',
        images: [
            { src: prefixPath('/media/characters/vector/vector-purge.png'), alt: 'Vector - Metal Vessel Prime' },
            { src: prefixPath('/media/characters/vector/vector-wide.png'), alt: 'Vector - Command oversight' },
            { src: prefixPath('/media/characters/vector/vector-wide2.png'), alt: 'Vector - Command oversight (Wide)' },
            { src: prefixPath('/media/characters/vector/vector-white-forest.png'), alt: 'Vector - White Forest Breach' },
            { src: prefixPath('/media/characters/vector/vector-breach.png'), alt: 'Vector - Breach' }
        ]
    },
    {
        id: 'kiran',
        name: 'Kiran',
        category: 'Archivist',
        images: [
            { src: prefixPath('/media/characters/kiran/kiran-desktop.png'), alt: 'Kiran - Hive Engineer' },
            { src: prefixPath('/media/characters/kiran/kiran-forge.png'), alt: 'Kiran - Synodic Forge' },
            { src: prefixPath('/media/characters/kiran/kiran-ashwood.png'), alt: 'Kiran - Ashwood Deployment' },
            { src: prefixPath('/media/characters/kiran/kiran-new-hero.png'), alt: 'Kiran - New Hero Supervision' },
            { src: prefixPath('/media/characters/kiran/kiran-parley.png'), alt: 'Kiran - The Parley' }
        ]
    },
    {
        id: 'ku',
        name: 'Ku',
        category: 'Survivor',
        images: [
            { src: prefixPath('/media/characters/ku/ku-landscape.png'), alt: 'Ku - Tactical Field Commander' },
            { src: prefixPath('/media/characters/ku/ku-portrait.png'), alt: 'Ku - Portrait' },
            { src: prefixPath('/media/characters/ku/ku-pillar.png'), alt: 'Ku at the Iron Pillar' },
            { src: prefixPath('/media/characters/ku/ku-outreach.png'), alt: 'Ku - Outreach' }
        ]
    },
    {
        id: 'gorgons',
        name: 'Gorgons',
        category: 'Entity',
        images: [
            { src: prefixPath('/media/entities/gorgons/gorgons-landscape.png'), alt: 'Gorgons - The Builders' },
            { src: prefixPath('/media/entities/gorgons/gorgons-landscape2.png'), alt: 'Gorgon Industrial Site' },
            { src: prefixPath('/media/entities/gorgons/gorgon_character_sheet.png'), alt: 'Gorgon - Character Sheet' },
            { src: prefixPath('/media/entities/gorgons/gorgon_character_sheet_visual.png'), alt: 'Gorgon - Visual reference' }
        ]
    },
];

export default function CharactersPage() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [imageIndex, setImageIndex] = useState(0);

    const selectedCharacter = selectedId
        ? CHARACTERS.find((c) => c.id === selectedId)
        : null;

    const handleNext = useCallback(() => {
        if (!selectedCharacter) return;
        if (imageIndex < selectedCharacter.images.length - 1) {
            setImageIndex(imageIndex + 1);
        } else {
            // Go to next character
            const currentIndex = CHARACTERS.findIndex((c) => c.id === selectedId);
            const nextIndex = (currentIndex + 1) % CHARACTERS.length;
            setSelectedId(CHARACTERS[nextIndex].id);
            setImageIndex(0);
        }
    }, [selectedCharacter, imageIndex, selectedId]);

    const handlePrev = useCallback(() => {
        if (!selectedCharacter) return;
        if (imageIndex > 0) {
            setImageIndex(imageIndex - 1);
        } else {
            // Go to previous character's last image
            const currentIndex = CHARACTERS.findIndex((c) => c.id === selectedId);
            const prevIndex = (currentIndex - 1 + CHARACTERS.length) % CHARACTERS.length;
            const prevItem = CHARACTERS[prevIndex];
            setSelectedId(prevItem.id);
            setImageIndex(prevItem.images.length - 1);
        }
    }, [selectedCharacter, imageIndex, selectedId]);

    const handleImageClick = (id: string, index = 0) => {
        setSelectedId(id);
        setImageIndex(index);
    };

    const handleClose = useCallback(() => {
        setSelectedId(null);
        setImageIndex(0);
    }, []);

    const currentImage = selectedCharacter?.images[imageIndex];

    return (
        <>
            {selectedCharacter && currentImage && (
                <ImageModal
                    image={{
                        src: currentImage.src,
                        alt: currentImage.alt,
                        title: `${selectedCharacter.name} ${selectedCharacter.images.length > 1 ? `(${imageIndex + 1}/${selectedCharacter.images.length})` : ''}`,
                        meta: currentImage.alt
                    }}
                    onClose={handleClose}
                    onNext={handleNext}
                    onPrev={handlePrev}
                />
            )}

            <div className="container mx-auto px-6 py-12 max-w-5xl">
                <h1 className="text-3xl md:text-5xl text-glow uppercase tracking-tighter mb-12">Characters</h1>

                <section className="mb-20">
                    <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-cyan-500/30 pb-2 mb-8 gap-4">
                        <h2 className="text-2xl uppercase tracking-widest text-[var(--accent-color)]">Five Elemental Vessels</h2>
                        <div className="bg-cyan-500/10 border border-cyan-500/30 px-3 py-1.5 rounded text-[10px] uppercase tracking-tighter text-[var(--accent-bright-color)] font-bold">
                            Note: Elemental Vessels (Wood, Water, Fire, Earth) are unique; Metal Vessels are a generated class.
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Lem */}
                        <InfoCard
                            title="Lem"
                            subtitle="Wood Vessel (Unique)"
                            borderColor="border-l-green-600"
                            subtitleColor="text-green-600 dark:text-green-500"
                            slideshowImages={CHARACTERS.find(c => c.id === 'ren')?.images}
                            onClick={() => handleImageClick('ren')}
                            description={
                                <>
                                    <p>
                                        <strong className="text-primary">202X:</strong> Known to researchers as "Lem" (defective product), he was raised as a human adolescent to hide his uncontrollable elemental nature.
                                    </p>
                                    <p>
                                        <strong className="text-primary">After Time:</strong> The only Vessel with <span className="text-green-400">Sovereign Restoration</span>, he can take root in any material to reincarnate. He led the final broadcast that liberated all Synodic life.
                                    </p>
                                </>
                            }
                        />

                        {/* Lynn */}
                        <InfoCard
                            title="Lynn / Kira"
                            subtitle="Water Vessel (Unique)"
                            borderColor="border-l-blue-600"
                            subtitleColor="text-blue-500"
                            slideshowImages={CHARACTERS.find(c => c.id === 'lynn')?.images}
                            onClick={() => handleImageClick('lynn')}
                            description={
                                <>
                                    <p>
                                        <strong className="text-primary">202X:</strong> Presented as "Kira," a serene goddess in her late 40s or 50s. She chose the humble name "Lynn" to reject the Core's narrative.
                                    </p>
                                    <p>
                                        <strong className="text-primary">After Time:</strong> Dissolved into the Lunar Capacitor, she becomes "The Witch (Kira)," a shaggy, flickering spectral anomaly of disintegrated metal fragments and aetheric pulses.
                                    </p>
                                </>
                            }
                        />

                        {/* Rahu */}
                        <InfoCard
                            title="Rahu"
                            subtitle="Fire Vessel (Unique)"
                            borderColor="border-l-red-600"
                            subtitleColor="text-red-700 dark:text-red-400"
                            slideshowImages={CHARACTERS.find(c => c.id === 'rahu')?.images}
                            onClick={() => handleImageClick('rahu')}
                            description={
                                <>
                                    <p>
                                        <strong className="text-primary">202X:</strong> An astronaut who sabotaged the Moon mission. His warning signal was the final transmission received before the Great Fry.
                                    </p>
                                    <p>
                                        <strong className="text-primary">After Time:</strong> Rebuilt into a nihilistic weapon of the Core. His memories were sanitized to force compliance, leading to his final erasure by Lem's solar discharge.
                                    </p>
                                </>
                            }
                        />

                        {/* Ajax */}
                        <InfoCard
                            title="Ajax"
                            subtitle="Earth Vessel (Unique)"
                            borderColor="border-l-amber-700"
                            subtitleColor="text-amber-800 dark:text-amber-600"
                            slideshowImages={CHARACTERS.find(c => c.id === 'ajax')?.images}
                            onClick={() => handleImageClick('ajax')}
                            description={
                                <>
                                    <p>
                                        <strong className="text-primary">202X:</strong> A massive military commander who prioritized order above all else. He served as the Core's primary terrestrial enforcer.
                                    </p>
                                    <p>
                                        <strong className="text-primary">After Time:</strong> Ajax eventually chose the resonance of the Earth over the Core's void, sacrificing his physical frame to shield Lem during the battle in the Lunar Pyramid.
                                    </p>
                                </>
                            }
                        />

                        {/* Vector */}
                        <InfoCard
                            title="Vector"
                            subtitle="Metal Vessel Prime"
                            borderColor="border-l-muted"
                            subtitleColor="text-secondary"
                            slideshowImages={CHARACTERS.find(c => c.id === 'vector')?.images}
                            onClick={() => handleImageClick('vector')}
                            description={
                                <p>
                                    A high-tier Metal Vessel designed for tactical oversight. Unlike the unique elemental Vessels, Vector represents a refined class of Synodic machines—the peak of the Core's generated army designed to ensure the "New Hero" never deviates from the script.
                                </p>
                            }
                        />
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-cyan-500/30 pb-2 uppercase tracking-widest text-cyan-400">Sanctuary & The Village</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Myrr */}
                        <InfoCard
                            title="Myrr"
                            subtitle="Leader of the Analog Sanctuary · Metal"
                            borderColor="border-l-orange-500"
                            subtitleColor="text-orange-500"
                            slideshowImages={CHARACTERS.find(c => c.id === 'myrr')?.images}
                            onClick={() => handleImageClick('myrr')}
                            description={
                                <>
                                    <p className="mb-4">
                                        A weathered Pre-Fry technician who led the Voidsmen into the White Forest. Human, Metal-aligned—networking, building, and refashioning analog systems beyond Core encryption.
                                    </p>
                                    <div className="p-3 bg-orange-500/10 border-l-2 border-orange-500">
                                        <p className="text-[10px] text-orange-200 italic uppercase tracking-tighter">
                                            Origin: The White Forest
                                        </p>
                                    </div>
                                </>
                            }
                        />

                        {/* Ku */}
                        <InfoCard
                            title="Ku"
                            subtitle="Tactical Field Commander · Earth"
                            borderColor="border-l-amber-700"
                            subtitleColor="text-amber-700 dark:text-amber-500"
                            slideshowImages={CHARACTERS.find(c => c.id === 'ku')?.images}
                            onClick={() => handleImageClick('ku')}
                            description={
                                <>
                                    <p className="mb-4">
                                        Born After Time in Ait-Aman, Ku grew up with Arlo and joined the White Forest Resistance to fight for him. She respects his nonviolence mostly because nothing better is available yet—and fights with the forest where that gap is. She carries his glass locket and runs the Voidsmen channel through the pillar strikes.
                                    </p>
                                    <div className="p-3 bg-amber-700/10 border-l-2 border-amber-700">
                                        <p className="text-[10px] text-amber-200 italic uppercase tracking-tighter">
                                            Origin: Ait-Aman · Earth (human)
                                        </p>
                                    </div>
                                </>
                            }
                        />

                        {/* Arlo */}
                        <InfoCard
                            title="Arlo"
                            subtitle="The Tech-Welder"
                            borderColor="border-l-muted"
                            subtitleColor="text-secondary"
                            slideshowImages={CHARACTERS.find(c => c.id === 'arlo')?.images}
                            onClick={() => handleImageClick('arlo')}
                            description={
                                <>
                                    <p className="mb-4">
                                        A scruffy survivor from Ait-Aman who repairs scavenged Synodic components with intuitive skill, representing human independence.
                                    </p>
                                    <div className="p-3 bg-primary/5 border-l-2 border-muted">
                                        <p className="text-[10px] text-primary italic uppercase tracking-tighter">
                                            Origin: The Village of Ait-Aman
                                        </p>
                                    </div>
                                </>
                            }
                        />

                        {/* Kiran */}
                        <InfoCard
                            title="Kiran"
                            subtitle="Hive Engineer"
                            borderColor="border-l-blue-400"
                            subtitleColor="text-blue-300"
                            slideshowImages={CHARACTERS.find(c => c.id === 'kiran')?.images}
                            onClick={() => handleImageClick('kiran')}
                            description={
                                <>
                                    <p className="mb-4">
                                        A former resident of Ait-Aman who chose the path of the Core, believing the old world's "grit" was a disease to be cured by progress.
                                    </p>
                                    <div className="p-3 bg-blue-400/10 border-l-2 border-blue-300">
                                        <p className="text-[10px] text-blue-200 italic uppercase tracking-tighter">
                                            Origin: The Village of Ait-Aman
                                        </p>
                                    </div>
                                </>
                            }
                        />
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-cyan-500/30 pb-2 uppercase tracking-widest text-cyan-400">Technocratic Core</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Elowen */}
                        <InfoCard
                            title="Dr. Elowen Vane"
                            subtitle="The Architect"
                            borderColor="border-l-purple-500"
                            subtitleColor="text-purple-400"
                            slideshowImages={CHARACTERS.find(c => c.id === 'elowen')?.images}
                            onClick={() => handleImageClick('elowen')}
                            description={
                                <p>
                                    A bio-engineer and <a href="https://en.wikipedia.org/wiki/Wuxing_(Chinese_philosophy)">Wuxing</a>{' '}
                                    visionary who created the Elemental Vessels - living spiritual artificial humans each built on the fundimental concepts of Wuxing Theory.
                                </p>
                            }
                        />

                        {/* Cassia Vane */}
                        <InfoCard
                            title="Cassia Vane"
                            subtitle="The Archivist Harmonizer · Water"
                            borderColor="border-l-cyan-300"
                            subtitleColor="text-cyan-300"
                            slideshowImages={CHARACTERS.find(c => c.id === 'cassia_vane')?.images}
                            onClick={() => handleImageClick('cassia_vane')}
                            description={
                                <p>
                                    A distant relative of Elowen (great-grandniece)—human Harmonizer, not Synodic. Water-aligned in the viewpoint map: she mediates between systems and people. Her sterile perfection begins to crack as she witnesses the spirit within her ancestor's creations.
                                </p>
                            }
                        />

                        {/* Anton Drexler */}
                        <InfoCard
                            title="Overseer Anton Drexler"
                            subtitle="Director of Strategic Sanction"
                            borderColor="border-l-red-900"
                            subtitleColor="text-red-700"
                            slideshowImages={CHARACTERS.find(c => c.id === 'anton_drexler')?.images}
                            onClick={() => handleImageClick('anton_drexler')}
                            description={
                                <p>
                                    The primary architect of the Absolute Protocol. Drexler views the world as a data-set to be optimized, watching for compliance rather than spirit.
                                </p>
                            }
                        />

                        {/* Commander Novak */}
                        <InfoCard
                            title="Commander Iris Novak"
                            subtitle="Chief Science Officer"
                            borderColor="border-l-slate-400"
                            subtitleColor="text-slate-400"
                            slideshowImages={CHARACTERS.find(c => c.id === 'iris_novak')?.images}
                            onClick={() => handleImageClick('iris_novak')}
                            description={
                                <p>
                                    A career military scientist and high-level Core operative. Novak serves as the pragmatic bridge between the Vessels and the Core's leadership, driven by a clinical sense of responsibility.
                                </p>
                            }
                        />
                    </div>
                </section>

                <section className="mb-20">
                    <div className="glass-panel p-8 text-secondary leading-relaxed space-y-4">
                        <p>
                            The appearance of the Elemental Vessels is characterized by a violent transition from human-adjacent deception to raw manifestation. In the Before Time, they were designed to blend into human society or inspire divine awe, appearing as exceptionally tall, athletic, or serene individuals.
                        </p>
                        <p>
                            The Moon Cataclysm and the transition to the After Time stripped away these carefully maintained masks. Lem evolved into a "Sovereign Restorer," while Lynn's form shattered into the spectral "Witch." Even the obedient Vessels, Rahu and Ajax, lost their warmth—rebuilt by the Core into clinical weapons of the Thousand-Year Fallacy.
                        </p>
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-cyan-500/30 pb-2 uppercase tracking-widest text-cyan-400">Synodic Life</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Gorgons */}
                        <InfoCard
                            title="Gorgons"
                            subtitle="The Builders"
                            borderColor="border-l-orange-800"
                            subtitleColor="text-orange-700"
                            slideshowImages={CHARACTERS.find(c => c.id === 'gorgons')?.images}
                            onClick={() => handleImageClick('gorgons')}
                            description={
                                <p>
                                    Highly intelligent, multi-armed Synodic builders. Once enslaved as Core labor to build the sterile megacities, they reclaimed their autonomy via the "Hooting Call" to rebuild the ancient Fire Cities in their own image.
                                </p>
                            }
                        />
                    </div>
                </section>
            </div>
        </>
    );
}
