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
    { src: prefixPath('/media/teaser/hero_lem_moon.png'), title: 'Lem on the Moon' },
    { src: prefixPath('/media/teaser/hero_disintegrating_moon.png'), title: 'The Hollow Moon fractures while Earth remains intact' },
    { src: prefixPath('/media/settings/after-time/white_forest/white-forest-solar-bull.png'), title: 'The solar bull sleeps at Silver Bight' },
    { src: prefixPath('/media/teaser/hero_pillar_of_fire.png'), title: 'The Pillar of Fire' },
    { src: prefixPath('/media/settings/after-time/white_forest/white_forest.png'), title: 'A White Forest wagon at the coast' },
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
            <HeroSlideshow slides={heroSlides}>
                <div className="container relative z-10 mx-auto px-12 text-center sm:px-16">
                    <h1 className="text-5xl md:text-7xl text-white font-black mb-6 tracking-tighter italic">
                        Forgotten Future
                    </h1>
                    <p className="text-sm md:text-lg text-white mb-8 tracking-wide max-w-xl mx-auto leading-relaxed backdrop-blur-sm bg-background/40 p-4 rounded-lg border border-white/5 shadow-2xl">
                        Lem was built to heal and grow. When the Moon shatters and the Core draws him into its war, he has to decide what is still worth saving.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                        <Link href="/manuscript" className="btn-primary">
                            Read Manuscript
                        </Link>
                        <Link href="/locations" className="btn-secondary bg-background">
                            Explore the World
                        </Link>
                    </div>
                </div>
            </HeroSlideshow>

            {/* Narrative Intro */}
            <section className="container mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
                <div className="glass-panel">
                    <h2 className="text-3xl mb-6">The Great Fry</h2>
                    <p className="text-secondary leading-relaxed mb-6">
                        The Lunar Capacitor discharge, now known as the <strong>Great Fry</strong>, burned through Earth’s electronic infrastructure. The Hollow Moon broke apart during the failed reset. Earth survived, and communities had to rebuild without systems they had relied on.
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
                        alt="The Hollow Moon breaks open while Earth remains intact"
                        className="absolute inset-0 w-full h-full object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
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
