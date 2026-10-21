import { ArticleHeader } from "@/components/features/article/ArticleHeader";
import { ProgressBar } from "@/components/features/article/ProgressBar";

export function generateStaticParams() {
    return [
        { slug: "mars-colony-one" },
        { slug: "the-end-of-the-surgeon" },
        { slug: "mars-is-lonely" },
        { slug: "code-as-law" },
        { slug: "the-quantum-depression" },
        { slug: "silence-in-the-grid" },
        { slug: "quantum-economy" }
    ];
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    return (
        <>
            <ProgressBar />
            <ArticleHeader
                title="The Silent Architectural Revolution of Mars Colony One"
                category="Infrastructure"
            />

            <article className="container-fluid max-w-4xl mx-auto py-20 px-6">
                <p className="font-display text-3xl md:text-4xl leading-tight font-medium mb-12 text-ink dark:text-paper">
                    <span className="float-left text-7xl md:text-9xl font-bold mr-4 mt-[-10px] text-voltage">W</span>
                    hen the first habitat modules touched down on Isidis Planitia, they weren't designed for beauty. They were designed for survival. But three years later, a new philosophy is emerging from the red dust.
                </p>

                <div className="prose prose-lg md:prose-xl dark:prose-invert font-serif leading-loose text-ink/80 dark:text-paper/80 space-y-8">
                    <p>
                        The functionality of early Martian architecture was brutalist in the most literal sense. Radiation shielding dictated form. Pressurization dictated volume. There was no room for the human spirit in the equation of keeping oxygen inside and vacuum outside.
                    </p>
                    <p>
                        "We realized we were building a prison," says Dr. Aris Thorne, Lead Habitation Architect at SpaceX. "A safe prison, but a prison nonetheless. To build a civilization, you need more than walls. You need dominance over the void."
                    </p>

                    <h3 className="font-display text-3xl font-bold mt-12 mb-6 text-ink dark:text-paper">The Glass Cathedral</h3>
                    <p>
                        New advancements in transparent aluminum oxynitride have allowed for the construction of the Atrium—a massive, transparent dome that offers residents a view of the stars without the visual obstruction of structural ribs. It is a cathedral to human hubris, a statement that we are here to stay.
                    </p>

                    <blockquote className="border-l-4 border-voltage pl-6 my-12 italic text-2xl font-display">
                        "To build a civilization, you need more than walls. You need dominance over the void."
                    </blockquote>

                    <p>
                        The psychological impact has been measurable. Cortisol levels in the colony have dropped by 40% since the Atrium opened. Productivity in the hydroponic labs is up 15%. Beauty, it turns out, is a mission-critical life support system.
                    </p>
                </div>
            </article>
        </>
    );
}
