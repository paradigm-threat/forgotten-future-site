import Link from 'next/link';
import { prefixPath } from '@/lib/utils';
import { AudioTrack } from '../components/AudioTrack';
import { ResponsiveArtwork } from '../components/ResponsiveArtwork';

const songs = [
    {
        path: '/media/game/songs/Ambient_Forest.mp3',
        title: 'Ambient Forest',
        description: 'Song concept for White Forest and the electric snake'
    },
    {
        path: '/media/game/songs/Forgotten_Future_-_Desolation_Title_Theme.mp3',
        title: 'Desolation Title Theme',
        description: 'Song concept for title theme'
    },
    {
        path: '/media/game/songs/Forgotten_Future_-_Intro_Mission_Demo.mp3',
        title: 'Intro Mission Demo',
        description: 'Song concept for moon mission theme at beginning of story'
    },
    {
        path: '/media/game/songs/MMX2_Bubble_Crab_-_Sea.mp3',
        title: 'Deep Sea Exploration',
        description: 'An exploration theme inspired by the Bubble Crab stage in Mega Man X2.'
    },
    {
        path: '/media/game/songs/Traveling_in_Rain_Original_2005.mp3',
        title: 'Traveling in Rain',
        description: 'Song concept for traveling'
    }
];

export default function GamePage() {
    return (
        <div className="container mx-auto max-w-6xl px-6 py-12 lg:px-12">
            <header className="mb-14 max-w-3xl space-y-4">
                <h1 className="break-words text-3xl tracking-tight text-glow md:text-5xl">The Forgotten Future Game</h1>
                <p className="text-lg leading-relaxed text-secondary">
                    We’re designing an open-world game set on Earth after the Great Fry. The story centers on particular
                    places, but you’ll be able to travel anywhere on the planet and help build what you find there.
                </p>
            </header>

            <section className="mb-16 grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
                <div className="min-w-0 space-y-4">
                    <h2 className="text-xl tracking-tight md:text-2xl">Earth after the Great Fry</h2>
                    <p className="leading-relaxed text-secondary">
                        We’ll start with a map of Earth and simulate the Great Fry, with northern Africa as ground zero.
                        The terrain generator will use that event to calculate what any location looks like in Forgotten Future,
                        from fractured inland terrain to exposed seabeds and flooded coastlines.
                    </p>
                    <p className="leading-relaxed text-secondary">
                        We’ll refine the model over time as the world takes shape. The manuscript’s key locations will anchor
                        the main story, while the terrain model makes it possible to explore far beyond them.
                    </p>
                    <Link href="/locations" className="inline-block font-semibold text-accent underline underline-offset-4">
                        Explore the story’s locations
                    </Link>
                </div>
                <figure className="min-w-0">
                    <div className="relative aspect-video overflow-hidden rounded-lg border border-foreground/15">
                        <ResponsiveArtwork
                            src={prefixPath('/media/settings/after-time/moon/great-fry-northern-africa.png')}
                            alt="A broad band of damaged ground crosses northern Africa, with exposed shelves along the Mediterranean."
                            className="absolute inset-0 h-full w-full object-cover"
                            sizes="(max-width: 1023px) calc(100vw - 3rem), 510px"
                        />
                    </div>
                    <figcaption className="mt-2 text-sm text-muted">
                        Concept art for northern Africa during the Great Fry.
                    </figcaption>
                </figure>
            </section>

            <section className="mb-16 border-t border-foreground/15 pt-8">
                <h2 className="mb-4 text-xl tracking-tight md:text-2xl">Play and share through Relay</h2>
                <div className="max-w-3xl space-y-4 leading-relaxed text-secondary">
                    <p>
                        Relay is a mesh network that mirrors Git repositories. The game plan is to record updates of all kinds
                        in repositories that follow shared publishing rules, then let Relay nodes freely distribute published updates
                        across the mesh. Git provides a history for saves, choices, and changes to a playthrough.
                    </p>
                    <p>
                        Players will be able to load assets, scripts, and customizations shared by other creators. A playthrough
                        could pick up a new subplot, a local storyline, or a character made by another player.
                    </p>
                </div>
            </section>

            <section className="mb-16 border-t border-foreground/15 pt-8">
                <h2 className="mb-4 text-xl tracking-tight md:text-2xl">Help build the world</h2>
                <div className="max-w-3xl space-y-4 leading-relaxed text-secondary">
                    <p>
                        Players will be able to publish their work through the repository mesh and submit characters, locations,
                        and stories for inclusion in the shared world. Reviewers will check each proposal against the timeline,
                        geography, and existing characters and events.
                    </p>
                    <p>
                        When a contribution is accepted, it will be placed where it fits and connected to the people and events
                        already there. With Earth as the map, there’s room for new settlements, side stories, and characters
                        far beyond the places the main story visits.
                    </p>
                </div>
            </section>

            <section className="border-t border-foreground/15 pt-8">
                <h2 className="mb-4 text-xl tracking-tight md:text-2xl">Soundtrack concepts</h2>
                <p className="mb-6 text-secondary">Early music for the game’s locations, journeys, and missions.</p>
                <div className="space-y-4">
                    {songs.map(song => (
                        <AudioTrack
                            key={song.path}
                            title={song.title}
                            description={song.description}
                            path={song.path}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
