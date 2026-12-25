import Link from 'next/link';
import type { Metadata } from 'next';
import { ResponsiveArtwork } from './components/ResponsiveArtwork';
import HeroSlideshow from './components/HeroSlideshow';
import PwaRedirect from './components/PwaRedirect';
import RepoStatus from './components/RepoStatus';
import gitHistory from '@/lib/git-history.json';
import { VesselCard } from './components/VesselCard';
import { pageMetadata } from '@/lib/seo';

const prefixPath = (path: string) => {
    const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';
    return `${prefix}${path}`;
};

const heroSlides = [
    { src: prefixPath("/media/teaser/hero_lem_moon.png"), caption: "From a lunar fragment, Lem looks down through the same air at the scars the Great Fry left across northern Africa." },
    { src: prefixPath("/media/settings/after-time/moon/lunar-approach-near-side.png"), caption: "On the first lunar approach, the small Moon hangs in Earth’s upper air. Its near-side ring points straight at Earth’s core." },
    { src: prefixPath("/media/settings/after-time/moon/lunar-approach-far-side.png"), caption: "Only a second accelerator ring appears on the far side. Cradle Prime lies hidden inside the shell." },
    { src: prefixPath("/media/teaser/hero_disintegrating_moon.png"), caption: "The shell cracks and a slab breaks free with the grown pyramid still rooted into it. Earth fills the opening below." },
    { src: prefixPath("/media/settings/after-time/moon/great-fry-northern-africa.png"), caption: "The Great Fry devastates northern Africa coast to coast, scars nearby continents, and reshapes coastal shelves." },
    { src: prefixPath("/media/settings/after-time/moon/moon.png"), caption: "Broken lunar shells linger in the same blue haze as Earth. The Core later captures slabs for its floating islands." },
    { src: prefixPath("/media/settings/after-time/white_forest/white-forest-solar-bull.png"), caption: "At Silver Bight, a hill-sized Wood Monolith sleeps in the clearing and draws power from sunlight." },
    { src: prefixPath("/media/settings/after-time/fire_city/ember-basin-fire-city.png"), caption: "Gorgon builders maintain the Ember Basin Fire City beneath its pillar of fire." },
    { src: prefixPath("/media/settings/after-time/white_forest/white_forest.png"), caption: "A White Forest wagon follows the coast. Its body and wheels were grown from a seed." },
    { src: prefixPath("/media/settings/after-time/white_forest/white_forest2.png"), caption: "Light filters through living structures that the White Forest grows to fit its surroundings." },
    { src: prefixPath("/media/settings/after-time/white_forest/white_forest3.png"), caption: "A grown shelter walker carries a dry refuge to a flooded crossing." },
    { src: prefixPath("/media/settings/after-time/white_forest/white-forest-tripod-gait.png"), caption: "A cargo tripod rocks its weight onto two flexible legs to set the third one down." },
    { src: prefixPath("/media/settings/after-time/white_forest/electronic-serpent.png"), caption: "Beyond the forest, an electronic serpent hunts unfamiliar sources of energy. It can hear people without obeying them." },
    { src: prefixPath("/media/teaser/hero_2_mechanical_white_forest_2.png"), caption: "A seed-grown water wagon reaches a city where public services have stopped." },
    { src: prefixPath("/media/settings/after-time/northern_villages/northern_villages_ait_aman.png"), caption: "Ait-Aman is home to people making a life in the northern villages." },
    { src: prefixPath("/media/characters/ku/ku-outreach.png"), caption: "Ku wears her grown Resistance outfit during outreach to people living beyond the forest." },
    { src: prefixPath("/media/characters/lem/lem-landscape.png"), caption: "Lem carries the same wood technology the White Forest uses for healing and growth." },
    { src: prefixPath("/media/characters/lynn/lynn-landscape.png"), caption: "Lynn, the Water Vessel, persists as a voice within the Aether-Drive." },
    { src: prefixPath("/media/characters/ajax/ajax-landscape.png"), caption: "Ajax, the Earth Vessel, must find a purpose after the Moon’s fall shatters his obedience." },
    { src: prefixPath("/media/characters/rahu/rahu-fire-city-encounter.png"), caption: "Rahu faces the one Gorgon that holds its ground in the Fire City." },
    { src: prefixPath("/media/characters/myrr/myrr-landscape.png"), caption: "Myrr navigates the lives reshaped by the Archivists after the Great Fry." },
    { src: prefixPath("/media/characters/vector/vector-wide.png"), caption: "In a Core fabrication room, several bodies share a single mind. Together they are Vector." },
    { src: prefixPath("/media/characters/vector/vector-white-forest.png"), caption: "A squad of Vector’s Core-built bodies enters the White Forest." },
    { src: prefixPath("/media/settings/after-time/megacities/megacities2.png"), caption: "From above, the Archivists’ megacities still look orderly while the systems that sustain them deteriorate." },
    { src: prefixPath("/media/settings/after-time/fire_city/fire_city2.png"), caption: "Heat escapes through the surface vents of a Fire City." },
    { src: prefixPath("/media/settings/after-time/fire_city/dead_zone.png"), caption: "Scorched ground stretches across the Equatorial Dead Zone." },
    { src: prefixPath("/media/entities/gorgons/gorgons-landscape2.png"), caption: "The Gorgons build industrial settlements across the wasteland." },
    { src: prefixPath("/media/settings/after-time/archipelago/archipelago-desktop.png"), caption: "The Core salvages slabs of lunar shell and uses them as the foundations of its floating island bases." },
];

export const metadata: Metadata = {
    ...pageMetadata({
        title: 'Forgotten Future | AI-Driven Sci-Fi Epic',
        description: 'Explore Forgotten Future, an AI-driven sci-fi narrative experiment. Experience a world shaped by the Great Fry through its novel, imagery, and upcoming game engine.',
        path: '/',
    }),
    title: {
        absolute: 'Forgotten Future | AI-Driven Sci-Fi Epic',
    },
};

export default function Home() {
    return (
        <div className="min-h-screen">
            <PwaRedirect />
            {/* Hero Section */}
            <HeroSlideshow slides={heroSlides} heading="Forgotten Future">
                <Link href="/manuscript" className="hero-action hero-action-primary">
                    Read Manuscript
                </Link>
                <Link href="/locations" className="hero-action hero-action-secondary">
                    Explore the World
                </Link>
                <Link href="/chat" className="hero-action hero-action-secondary">
                    Discuss Forgotten Future
                </Link>
            </HeroSlideshow>
            <p className="container mx-auto px-6 pt-6 text-center">
                Ask questions, share ideas, and give feedback.
            </p>

            {/* Narrative Intro */}
            <section className="container mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
                <div className="glass-panel">
                    <h2 className="text-3xl mb-6">The Great Fry</h2>
                    <p className="text-secondary leading-relaxed mb-6">
                        The Lunar Capacitor discharge, now known as the <strong>Great Fry</strong>, burned through Earth’s electronic infrastructure. Northern Africa suffered coast-to-coast devastation that spread into neighboring continents. Some coastal shelves rose and basins dried. Other shores slipped underwater. The Hollow Moon broke apart before the reset could rupture Earth.
                    </p>
                    <p className="text-secondary leading-relaxed">
                        In the aftermath, the ruling Council of the Technocratic Core rebranded themselves as the <strong>Archivists</strong>,
                        offering a new world of "no want and no pain." But their utopia is built on a lie: the
                        <strong>Thousand-Year Fallacy</strong>, a rewritten history designed to keep humanity in a state of
                        contented amnesia.
                    </p>
                </div>
                <div className="relative aspect-square bg-background/40 rounded-lg overflow-hidden border border-white/10">
                    <ResponsiveArtwork
                        src={prefixPath('/media/teaser/hero_disintegrating_moon.png')}
                        alt="The lunar slab carrying Cradle Prime breaks loose above the scarred North African coast"
                        className="absolute inset-0 w-full h-full object-cover"
                        sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1200px) calc(50vw - 3.5rem), 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
            </section>

            {/* The Elements */}
            <section className="w-full bg-background/50 py-24">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl text-center mb-8 underline decoration-accent underline-offset-8">THE FIVE ELEMENTS</h2>
                    <p className="mb-8 text-center"><Link className="underline" href="/characters">Meet the characters</Link></p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                        {[
                            { name: 'LEM', element: 'Wood', desc: 'Hidden in suburban anonymity until the Cataclysm revealed his nature.' },
                            { name: 'RAHU', element: 'Fire', desc: 'The exiled broadcast of the Moon, twisted into the Archivists\' propaganda.' },
                            { name: 'LYNN', element: 'Water', desc: 'Her software legacy remains as a spectral guide in the Aether-Drive.' },
                            { name: 'AJAX', element: 'Earth', desc: 'A general whose obedience shattered with the Moon, now a wanderer seeking purpose.' },
                            { name: 'VECTOR', element: 'Metal', desc: 'The Core’s humanoid Metal Vessel shares one soul across a squad of clones. If one body falls, another takes over.' }
                        ].map((vessel) => (
                            <VesselCard
                                key={vessel.name}
                                name={vessel.name}
                                element={vessel.element}
                                description={vessel.desc}
                            />
                        ))}
                    </div>
                </div>
            </section>
            {/* Development Status */}
            <section className="w-full max-w-7xl mx-auto px-6 py-16">
                <h2 className="mb-6 text-2xl">Project updates</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <RepoStatus
                        name="Story"
                        repoKey="ff-story"
                        repoUrl="https://gitlab.com/clevertree/ff-story/-/commits/main"
                        initialData={(gitHistory as any)['ff-story']}
                    />
                    <RepoStatus
                        name="Teaser"
                        repoKey="ff-teaser"
                        repoUrl="https://gitlab.com/clevertree/ff-teaser/-/commits/main"
                        initialData={(gitHistory as any)['ff-teaser']}
                    />
                    <RepoStatus
                        name="Site"
                        repoKey="forgotten-future-site"
                        repoUrl="https://gitlab.com/clevertree/forgotten-future-site/-/commits/master"
                        initialData={(gitHistory as any)['forgotten-future-site']}
                    />
                </div>
            </section>
        </div>
    );
}
