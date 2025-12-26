"use client";

import Image from "next/image";

const opinions = [
    { id: 1, author: "Sarah Jenkins", role: "AI Ethicist", title: "Why We Must Let the Machines Weep", quote: "Empathy is a bug, not a feature, in the new OS." },
    { id: 2, author: "Marcus Thorne", role: "Urban Planner", title: "The City represents the ultimate failure of connection.", quote: "We built high-rises to house our loneliness." },
    { id: 3, author: "Dr. Aris", role: "Ex-SpaceX", title: "Mars is not a backup drive.", quote: "Plan B implies Plan A has failed. It hasn't. Yet." },
];

export default function OpinionPage() {
    return (
        <div className="container-fluid py-20 max-w-5xl mx-auto">
            <div className="text-center mb-20">
                <h1 className="font-display text-6xl md:text-8xl font-black tracking-tighter mb-6">OPINION</h1>
                <p className="font-serif italic text-2xl opacity-60">"Truth is just a perspective with a budget."</p>
            </div>

            <div className="space-y-32">
                {opinions.map((op, i) => (
                    <div key={op.id} className="flex flex-col md:flex-row gap-12 items-start group">
                        <div className="w-full md:w-1/3 relative aspect-[3/4] grayscale group-hover:grayscale-0 transition-all duration-700">
                            <Image
                                src={`https://images.unsplash.com/photo-${i === 0 ? '1544005313-94ddf0286df2' : i === 1 ? '1500648767791-00dcc994a43e' : '1506794778202-cad84cf45f1d'}?q=80&w=800&auto=format&fit=crop`}
                                alt={op.author}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="w-full md:w-2/3 pt-8">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="h-px w-8 bg-voltage" />
                                <span className="uppercase tracking-widest font-mono text-xs">{op.author} // {op.role}</span>
                            </div>
                            <h2 className="font-display text-5xl font-bold leading-tight mb-8 group-hover:text-voltage transition-colors">
                                {op.title}
                            </h2>
                            <p className="font-serif text-2xl leading-relaxed opacity-80 border-l-2 border-ink/20 dark:border-paper/20 pl-6">
                                &ldquo;{op.quote}&rdquo;
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
