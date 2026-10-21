"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const articles = [
    { id: 1, title: "The End of the Surgeon", category: "Health", date: "Oct 12" },
    { id: 2, title: "Mars is Lonely", category: "Space", date: "Oct 11" },
    { id: 3, title: "Code as Law", category: "Policy", date: "Oct 10" },
    { id: 4, title: "The Quantum Depression", category: "Economy", date: "Oct 09" },
    { id: 5, title: "Silence in the Grid", category: "Infrastructure", date: "Oct 08" },
];

export function EditorialFeed() {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section className="container-fluid py-20 relative z-10 bg-paper dark:bg-void">
            <div className="flex flex-col gap-2 mb-12">
                <span className="text-voltage font-mono text-sm uppercase tracking-widest">
                    Editorial Picks
                </span>
                <h2 className="font-display text-4xl font-bold">Deep Dives</h2>
            </div>

            <div className="flex flex-col">
                {articles.map((article) => (
                    <motion.div
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group relative flex items-center justify-between border-t border-ink/10 dark:border-paper/10 py-12 transition-colors hover:bg-ink/5 dark:hover:bg-paper/5 px-4"
                        onMouseEnter={() => setHovered(article.id)}
                        onMouseLeave={() => setHovered(null)}
                        data-cursor="pointer"
                    >
                        <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                            <span className="font-mono text-xs md:text-sm text-muted uppercase tracking-widest w-24">
                                0{article.id} / {article.category}
                            </span>
                            <h3 className="font-display text-2xl md:text-5xl font-bold group-hover:translate-x-4 transition-transform duration-500 ease-out">
                                {article.title}
                            </h3>
                        </div>

                        <span className="hidden md:block font-mono text-sm opacity-50 group-hover:text-voltage transition-colors">
                            {article.date} • • Read Now
                        </span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
