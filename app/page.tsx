import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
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
    const heroImages = [
        prefixPath('/media/teaser/ff-title.png'),
        prefixPath('/media/teaser/hero_1_future_war_&_pillar_of_fire_1.png'),
        prefixPath('/media/teaser/hero_2_mechanical_white_forest_2.png'),
        prefixPath('/media/teaser/hero_3_desert_base_4.png'),
        prefixPath('/media/teaser/hero_background_spheres.png'),
        prefixPath('/media/teaser/hero_disintegrating_moon.png'),
        prefixPath('/media/teaser/hero_front_bg.png'),
        prefixPath('/media/teaser/hero_great_beast.png'),
        prefixPath('/media/teaser/hero_great_fry.png'),
        prefixPath('/media/teaser/hero_incubating_cube.png'),
        prefixPath('/media/teaser/hero_lem_moon.png'),
        prefixPath('/media/teaser/hero_lightning_scars.png'),
        prefixPath('/media/teaser/hero_melting_building.png'),
        prefixPath('/media/teaser/hero_moon_eruption_v2.png'),
        prefixPath('/media/teaser/hero_pillar_of_fire.png'),
        prefixPath('/media/teaser/hero_redacted_prophecy.png'),
        prefixPath('/media/teaser/hero_synodic_walkers.png'),
        prefixPath('/media/teaser/hero_windows_sigh.png'),
        prefixPath('/media/teaser/hero_witch_humanoids.png'),
    ];

    return (
        <main className="min-h-screen">
            <PwaRedirect />
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-b border-foreground/10">
                <HeroSlideshow images={heroImages} />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="inline-block mb-4 px-3 py-1 border border-accent/30 bg-accent/10 text-accent-bright text-xs font-bold tracking-[0.3em] uppercase animate-pulse backdrop-blur-sm">
                        Signal Detected // Era: post-Fry
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter italic">
                        Forgotten Future
                    </h1>
                    <p className="text-sm md:text-lg text-primary mb-8 tracking-wide max-w-xl mx-auto leading-relaxed backdrop-blur-sm bg-background/40 p-4 rounded-lg border border-white/5 shadow-2xl">
                        "We are eternal relics of creation." - Dr. Elowen Vane
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                        <Link href="/manuscript" className="btn-primary">
                            Read Manuscript
                        </Link>
                        <Link href="/story" className="btn-secondary backdrop-blur-sm">
                            Explore Lore
                        </Link>
                        <Link href="/chat" className="btn-secondary backdrop-blur-sm">
                            Discuss Forgotten Future
                        </Link>
                    </div>
                    <p className="relative z-10 mt-4 text-center text-sm text-white">
                        Ask questions, share ideas, and give feedback.
                    </p>
                </div>
            </section>

            {/* Development Status */}
            <section className="w-full max-w-7xl mx-auto px-6 mt-8 relative z-20">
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

            {/* Narrative Intro */}
            <section className="container mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
                <div className="glass-panel">
                    <h2 className="text-3xl mb-6">The Great Fry</h2>
                    <p className="text-secondary leading-relaxed mb-6">
                        When the Moon shattered, it wasn't just stone that fell. The Lunar Capacitor discharge—the event now known as
                        the <strong>Great Fry</strong>—incinerated the electronic foundations of our world. A hundred thousand years
                        of data, culture, and history vanished in a blinding flash.
                    </p>
                    <p className="text-secondary leading-relaxed">
                        In the aftermath, the ruling Council of the Technocratic Core rebranded themselves as the <strong>Archivists</strong>,
                        offering a new world of "no want and no pain." But their utopia is built on a lie: the
                        <strong>Thousand-Year Fallacy</strong>, a rewritten history designed to keep humanity in a state of
                        contented amnesia.
                    </p>
                </div>
                <div className="relative aspect-square bg-background/40 rounded-lg overflow-hidden border border-white/10">
                    <Image
                        src={prefixPath('/media/teaser/hero_great_fry.png')}
                        alt="The Great Fry"
                        fill
                        className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-1000"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
            </section>

            {/* The Elements */}
            <section className="w-full bg-background/50 py-24">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl text-center mb-16 underline decoration-accent underline-offset-8">THE FIVE ELEMENTS</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                        {[
                            { name: 'LEM', element: 'Wood', desc: 'Hidden in suburban anonymity until the Cataclysm revealed his nature.' },
                            { name: 'RAHU', element: 'Fire', desc: 'The exiled broadcast of the Moon, twisted into the Archivists\' propaganda.' },
                            { name: 'LYNN', element: 'Water', desc: 'Her software legacy remains as a spectral guide in the Aether-Drive.' },
                            { name: 'AJAX', element: 'Earth', desc: 'A general whose obedience shattered with the Moon, now a wanderer seeking purpose.' },
                            { name: 'METAL', element: 'Order', desc: 'Shared-consciousness enforcers led by Ajax and Rahu. Physically powerful, but devoid of individual spirits.' }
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
        </main>
    );
}
