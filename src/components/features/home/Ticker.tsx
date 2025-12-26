"use client";

import { motion } from "framer-motion";

const headlines = [
    "SpaceX confirms Mars orbital trajectory for Starship V",
    "Neuralink human trials show 300% cognitive boost",
    "Global crypto regulation summit ends in deadlock",
    "Antarctica reveals ancient tropical fossils under ice",
    "Metaverse real estate market crashes, then rallies",
];

export function Ticker() {
    return (
        <div className="relative w-full overflow-hidden border-y border-ink/10 dark:border-paper/10 bg-paper dark:bg-void py-3">
            <div className="flex w-fit animate-marquee items-center gap-12 whitespace-nowrap">
                {[...headlines, ...headlines, ...headlines].map((text, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <span className="text-sm font-bold uppercase tracking-widest text-voltage">BREAKING</span>
                        <span className="font-display text-lg font-medium text-ink dark:text-paper">{text}</span>
                        <span className="text-voltage/50">///</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
