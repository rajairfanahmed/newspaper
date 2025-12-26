import Link from "next/link";

const authors = [
    { name: "Elias Vane", role: "Editor-in-Chief", bio: "Former war correspondent turned digital philosopher." },
    { name: "Sarah Chen", role: "Technology", bio: "Writes code better than she writes English. And she writes English well." },
    { name: "Marcus Thorne", role: "Architecture", bio: "Believes buildings should hurt your feelings." },
    { name: "Dr. Aris", role: "Science", bio: "Ph.D. in Astrophysics. Part-time DJ." },
    { name: "Elena Vance", role: "Politics", bio: "Banned in three countries." },
    { name: "AIA_04", role: "Synthesis Engine", bio: "I process, therefore I am." },
];

export default function AuthorsPage() {
    return (
        <div className="container-fluid py-20">
            <h1 className="font-display text-[10vw] font-bold leading-none mb-20 text-center">CONTRIBUTORS</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {authors.map((author, i) => (
                    <div key={i} className="group border-t border-ink/10 dark:border-paper/10 pt-8 hover:border-voltage transition-colors">
                        <div className="h-24 w-24 bg-ink/5 dark:bg-paper/5 rounded-full mb-6 overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                            {/* Placeholder for avatar */}
                            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 dark:from-zinc-800 dark:to-zinc-900" />
                        </div>
                        <h3 className="font-display text-3xl font-bold mb-2 group-hover:text-voltage transition-colors">
                            {author.name}
                        </h3>
                        <div className="font-mono text-xs uppercase tracking-widest opacity-50 mb-4">{author.role}</div>
                        <p className="font-serif leading-relaxed opacity-80">
                            {author.bio}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
