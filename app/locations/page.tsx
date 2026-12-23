'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { ResponsiveArtwork } from '../components/ResponsiveArtwork';
import { ImageModal } from '../components/ImageModal';
import { prefixPath } from '@/lib/utils';
import { InfoCard } from '../components/InfoCard';

interface Location {
    id: string;
    name: string;
    category: string;
    images: { src: string; alt: string }[];
}

const LOCATIONS: Location[] = [
    {
        id: 'moon',
        name: 'The Moon',
        category: 'Celestial',
        images: [
            { src: prefixPath('/media/settings/after-time/moon/lunar-approach-near-side.png'), alt: 'A small intact Moon shares Earth’s blue atmospheric haze, its near-side ring pointed toward Earth' },
            { src: prefixPath('/media/settings/after-time/moon/lunar-approach-far-side.png'), alt: 'A ring arcs through the bare far-side crust above the hidden pyramid' },
            { src: prefixPath('/media/settings/after-time/moon/moon.png'), alt: 'Lunar shell fragments drift close above Earth within its upper haze' },
            { src: prefixPath('/media/settings/after-time/moon/moon1.png'), alt: 'Cradle Prime stays rooted to a lunar slab as it breaks away above Earth' },
            { src: prefixPath('/media/settings/after-time/moon/moon2.png'), alt: 'Broken lunar slabs above Earth’s scarred horizon' },
            { src: prefixPath('/media/settings/after-time/moon/moon4.png'), alt: 'A concave shard of the Moon drifts above clouds and fractured North African terrain' }
        ]
    },
    {
        id: 'fire-city',
        name: 'Fire City (Cradle Zero)',
        category: 'Industrial',
        images: [
            { src: prefixPath('/media/settings/after-time/fire_city/fire_city.png'), alt: 'Fire City - The Energy Nests' },
            { src: prefixPath('/media/settings/after-time/fire_city/fire_city2.png'), alt: 'Fire City - Surface Vents' },
            { src: prefixPath('/media/settings/after-time/fire_city/fire_city3.png'), alt: 'Fire City - Energy Core' },
            { src: prefixPath('/media/settings/after-time/fire_city/cradle_zero_as_fire_city.png'), alt: 'Cradle Zero as a Fire City' }
        ]
    },
    {
        id: 'white-forest',
        name: 'The White Forest',
        category: 'Ecological',
        images: [
            { src: prefixPath('/media/settings/after-time/white_forest/white_forest.png'), alt: 'The White Forest - Mechanical-Biological Hybrid' },
            { src: prefixPath('/media/settings/after-time/white_forest/white_forest2.png'), alt: 'White Forest - Internal Glow' },
            { src: prefixPath('/media/settings/after-time/white_forest/white_forest3.png'), alt: 'A White Forest shelter walker at a flooded crossing' },
            { src: prefixPath('/media/settings/after-time/white_forest/white-forest-tripod-gait.png'), alt: 'Three poses of a White Forest cargo tripod placing one flexible leg at a time' },
            { src: prefixPath('/media/settings/after-time/white_forest/white-forest-solar-bull.png'), alt: 'A hill-sized solar bull asleep in sunlight at the White Forest edge' }
        ]
    },
    {
        id: 'northern-villages',
        name: 'Northern Villages',
        category: 'Settlement',
        images: [
            { src: prefixPath('/media/settings/after-time/northern_villages/northern_villages_ait_aman.png'), alt: 'Northern Villages - Ait Aman' },
            { src: prefixPath('/media/settings/after-time/northern_villages/northern_villages.png'), alt: 'Northern Villages - Human Resistance' },
            { src: prefixPath('/media/settings/after-time/northern_villages/northern_villages2.png'), alt: 'Northern Villages - Winter Settlement' },
            { src: prefixPath('/media/settings/after-time/northern_villages/northern_villages_storyboard.png'), alt: 'Northern Villages - Storyboard' }
        ]
    },
    {
        id: 'archipelago',
        name: 'The Core Archipelago',
        category: 'Military',
        images: [
            { src: prefixPath('/media/settings/after-time/archipelago/archipelago-desktop.png'), alt: 'Core city islands hover on cratered lunar slabs over northern Africa' },
            { src: prefixPath('/media/settings/after-time/archipelago/archipelago-portrait.png'), alt: 'A city built into a lunar slab hangs over fractured cliffs and coastal settlements' },
            { src: prefixPath('/media/settings/after-time/archipelago/archipelago_storyboard.png'), alt: 'Salvage crews convert a curved lunar fragment into a floating island base' }
        ]
    },
    {
        id: 'megacities',
        name: 'The Megacities',
        category: 'Urban',
        images: [
            { src: prefixPath('/media/settings/after-time/megacities/megacities.png'), alt: 'Megacities - Archivist Control Hubs' },
            { src: prefixPath('/media/settings/after-time/megacities/megacities2.png'), alt: 'Megacities - Aerial View' },
            { src: prefixPath('/media/settings/after-time/megacities/megacities3.png'), alt: 'Megacities - Control Center' }
        ]
    },
    {
        id: 'dead-zone',
        name: 'The Equatorial Dead Zone',
        category: 'Wasteland',
        images: [{ src: prefixPath('/media/settings/after-time/fire_city/dead_zone.png'), alt: 'The Dead Zone - Scorched Earth' }]
    },
    {
        id: 'gorgons',
        name: 'Gorgon Settlements',
        category: 'Entity Habitat',
        images: [
            { src: prefixPath('/media/entities/gorgons/gorgons-landscape.png'), alt: 'Gorgon Builders' },
            { src: prefixPath('/media/entities/gorgons/gorgons-landscape2.png'), alt: 'Gorgon Industrial Site' },
            { src: prefixPath('/media/entities/gorgons/gorgon_character_sheet.png'), alt: 'Gorgon - Character Sheet' },
            { src: prefixPath('/media/entities/gorgons/gorgon_character_sheet_visual.png'), alt: 'Gorgon - Visual Reference' }
        ]
    },
    { id: 'map1', name: 'Global Projection', category: 'Geography', images: [{ src: prefixPath('/media/geography/map1.png'), alt: 'Global Map of the After Time' }] },
    { id: 'map2', name: 'The Ember Basin', category: 'Geography', images: [{ src: prefixPath('/media/geography/map2.png'), alt: 'Detailed Map of the Ember Basin' }] },
    { id: 'map3', name: 'The High Enclave', category: 'Geography', images: [{ src: prefixPath('/media/geography/map3.png'), alt: 'Topographical Map of the High Enclave' }] },
    { id: 'map4', name: 'Silver Bight Coastline', category: 'Geography', images: [{ src: prefixPath('/media/geography/map4.png'), alt: 'The Silver Bight and White Forest' }] },
    { id: 'map5', name: 'Core Infrastructure', category: 'Geography', images: [{ src: prefixPath('/media/geography/map5.png'), alt: 'Network of Cable Trails and Beacons' }] },
];

export default function LocationsPage() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [imageIndex, setImageIndex] = useState(0);

    const selectedItem = selectedId
        ? LOCATIONS.find((l) => l.id === selectedId)
        : null;

    const handleNext = useCallback(() => {
        if (!selectedItem) return;
        if (imageIndex < selectedItem.images.length - 1) {
            setImageIndex(imageIndex + 1);
        } else {
            // Go to next location
            const currentIndex = LOCATIONS.findIndex((l) => l.id === selectedId);
            const nextIndex = (currentIndex + 1) % LOCATIONS.length;
            setSelectedId(LOCATIONS[nextIndex].id);
            setImageIndex(0);
        }
    }, [selectedItem, imageIndex, selectedId]);

    const handlePrev = useCallback(() => {
        if (!selectedItem) return;
        if (imageIndex > 0) {
            setImageIndex(imageIndex - 1);
        } else {
            // Go to previous location's last image
            const currentIndex = LOCATIONS.findIndex((l) => l.id === selectedId);
            const prevIndex = (currentIndex - 1 + LOCATIONS.length) % LOCATIONS.length;
            const prevItem = LOCATIONS[prevIndex];
            setSelectedId(prevItem.id);
            setImageIndex(prevItem.images.length - 1);
        }
    }, [selectedItem, imageIndex, selectedId]);

    const handleImageClick = (id: string, index = 0) => {
        setSelectedId(id);
        setImageIndex(index);
    };

    const handleClose = useCallback(() => {
        setSelectedId(null);
        setImageIndex(0);
    }, []);

    const currentImage = selectedItem?.images[imageIndex];

    return (
        <>
            {selectedItem && currentImage && (
                <ImageModal
                    image={{
                        src: currentImage.src,
                        alt: currentImage.alt,
                        title: `${selectedItem.name} ${selectedItem.images.length > 1 ? `(${imageIndex + 1}/${selectedItem.images.length})` : ''}`,
                        meta: currentImage.alt
                    }}
                    onClose={handleClose}
                    onNext={handleNext}
                    onPrev={handlePrev}
                />
            )}

            <div className="container mx-auto px-6 py-12 max-w-5xl">
                <h1 className="text-3xl md:text-5xl text-glow uppercase tracking-tighter mb-12">Locations & Environments</h1>
                <p className="mb-10 max-w-2xl text-secondary">Start in Ait-Aman and the White Forest, then follow the Core’s reach from the Fire Cities to the Moon. <Link className="underline" href="/characters">Meet the people who live there</Link> or <Link className="underline" href="/manuscript">read the manuscript</Link>.</p>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-accent/30 pb-2 uppercase tracking-widest text-accent">Places in the After Time</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Northern Villages */}
                        <InfoCard
                            title="Northern Villages"
                            subtitle="Human Resistance"
                            borderColor="border-l-element-earth"
                            subtitleColor="text-element-earth"
                            slideshowImages={LOCATIONS.find(l => l.id === 'northern-villages')?.images}
                            onClick={() => handleImageClick('northern-villages')}
                            description={
                                <p className="text-sm">
                                    Far from the direct heat of the Fire Cities, independent human settlements survive in the shadows, repurposing Synodic tech to endure the smog.
                                </p>
                            }
                        />

                        {/* White Forest */}
                        <InfoCard
                            title="The White Forest"
                            subtitle="Analog Sanctuary"
                            borderColor="border-l-element-wood"
                            subtitleColor="text-element-wood"
                            slideshowImages={LOCATIONS.find(l => l.id === 'white-forest')?.images}
                            onClick={() => handleImageClick('white-forest')}
                            description={
                                <p>
                                    At Silver Bight, living Cloud-Piercers shelter <strong className="text-primary">Myrr’s Analog Sanctuary</strong>. The Voidsmen grow carts and flexible-legged walkers from seeds. Wild solar bulls sleep in sunny clearings beyond the grove.
                                </p>
                            }
                        />

                        {/* Fire City */}
                        <InfoCard
                            title="Fire City (Cradle Zero)"
                            subtitle="The Energy Nests"
                            borderColor="border-l-element-fire"
                            subtitleColor="text-element-fire"
                            slideshowImages={LOCATIONS.find(l => l.id === 'fire-city')?.images}
                            onClick={() => handleImageClick('fire-city')}
                            description={
                                <p>
                                    Burning mountains of technology where machines consolidate energy. These cities stay permanently ionized with arcs of electricity feeding vertical pillars of fire that reach the upper atmosphere.
                                </p>
                            }
                        />

                        {/* Equatorial Dead Zone */}
                        <InfoCard
                            title="Equatorial Dead Zone"
                            subtitle="Scorched Territory"
                            borderColor="border-l-element-metal"
                            subtitleColor="text-muted"
                            slideshowImages={LOCATIONS.find(l => l.id === 'dead-zone')?.images}
                            onClick={() => handleImageClick('dead-zone')}
                            description={
                                <p className="text-sm">
                                    The vitrified remains of the planet's mid-section, scorched by the initial descent and maintained by the extreme thermal output of Cradle Zero.
                                </p>
                            }
                        />

                        {/* Megacities */}
                        <InfoCard
                            title="The Megacities"
                            subtitle="Archivist Control Hubs"
                            borderColor="border-l-element-water"
                            subtitleColor="text-element-water"
                            slideshowImages={LOCATIONS.find(l => l.id === 'megacities')?.images}
                            onClick={() => handleImageClick('megacities')}
                            description={
                                <p>
                                    Vast high-tech urban centers established by the Core to maintain order. They represent the "Sterile Sky"—perfectly controlled environments that shield their residents from the chaos of the After Time.
                                </p>
                            }
                        />

                        {/* The Core Archipelago */}
                        <InfoCard
                            title="The Core Archipelago"
                            subtitle="The Sky Paradise"
                            borderColor="border-l-element-ethics"
                            subtitleColor="text-element-ethics"
                            slideshowImages={LOCATIONS.find(l => l.id === 'archipelago')?.images}
                            onClick={() => handleImageClick('archipelago')}
                            description={
                                <p>
                                    The Core built these floating bases from captured pieces of the lunar shell. Their <strong className="text-primary">Anti-Gravity Engines</strong> maintain a "Sky Paradise," holding the keys to Synodic technology while keeping the human population safely isolated from the ground.
                                </p>
                            }
                        />

                        {/* Moon */}
                        <InfoCard
                            title="The Moon"
                            subtitle="The Shattered Cradle"
                            borderColor="border-l-element-metal"
                            subtitleColor="text-element-metal"
                            slideshowImages={LOCATIONS.find(l => l.id === 'moon')?.images}
                            onClick={() => handleImageClick('moon')}
                            description={
                                <p>
                                    Military authorities hid the Moon’s real size and orbit for centuries. It shared Earth’s air at the inner reaches of the Van Allen belts. Its near-side ring always pointed at Earth’s core. A second ring on the far side concealed the <strong className="text-primary">Cradle Prime</strong> pyramid inside the shell. During the Great Fry, the slab it grew into broke away with the pyramid still on it.
                                </p>
                            }
                        />
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-accent/30 pb-2 uppercase tracking-widest text-accent">Mechanical Ecology</h2>
                    <InfoCard
                        layout="horizontal"
                        title="Gorgons & Synodics"
                        subtitle="Mechanical Entities"
                        borderColor="border-l-violet-500"
                        subtitleColor="text-violet-400"
                        slideshowImages={LOCATIONS.find(l => l.id === 'gorgons')?.images}
                        onClick={() => handleImageClick('gorgons')}
                        description={
                            <>
                                <p>
                                    The landscape is inhabited by <span>Synodic entities</span>—from the stadium-sized <strong>Monoliths</strong> that dismantle power grids to the nimble <strong>Striders</strong> used for patrols.
                                </p>
                                <p>
                                    The <strong>Gorgons (Builders)</strong> are wise, metallic mechanical entities engineered on the Moon. They inhabit Fire Cities and pilot Striders, maintaining the infrastructure of the machine world while remaining tethered to the Core's secret Master Lock.
                                </p>
                                <p>
                                    These entities are Fire-aligned, requiring constant heat sources to maintain function, which is why they cluster around the massive energy output of the Fire Cities.
                                </p>
                            </>
                        }
                    />
                </section>

                <section className="mb-20">
                    <h2 className="text-2xl mb-8 border-b border-cyan-500/30 pb-2 uppercase tracking-widest">Geography & Strategic Maps</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {['map1', 'map2', 'map3', 'map4', 'map5'].map((mapId) => {
                            const map = LOCATIONS.find(l => l.id === mapId);
                            if (!map) return null;
                            const firstImage = map.images[0];
                            return (
                                <button
                                    type="button"
                                    aria-haspopup="dialog"
                                    key={mapId}
                                    className="group relative cursor-pointer overflow-hidden border border-cyan-500/20 hover:border-cyan-400 transition-all aspect-square bg-slate-900"
                                    onClick={() => handleImageClick(mapId)}
                                >
                                    <ResponsiveArtwork
                                        src={firstImage.src}
                                        alt={firstImage.alt}
                                        className="absolute inset-0 h-full w-full object-cover"
                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
                                    />
                                    <span className="absolute inset-x-0 bottom-0 bg-background p-2 text-sm font-bold text-foreground">{map.name}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="mt-6 p-4 border border-l-4 border-cyan-500/20 border-l-cyan-500 bg-cyan-950/20">
                        <p className="text-sm text-cyan-600 dark:text-cyan-200/80 italic">
                            Strategic cartography recovered from the Archivist network, detailing the three primary zones: the Ember Basin, the High Enclave, and the Silver Bight.
                        </p>
                    </div>
                </section>

            </div>
        </>
    );
}
