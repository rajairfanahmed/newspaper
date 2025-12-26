"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const items = [
    {
        id: 1,
        cols: "md:col-span-8",
        title: "The Death of Privacy was Just the Beginning",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
    },
    {
        id: 2,
        cols: "md:col-span-4",
        title: "Silicon Valley's New God is Code",
        category: "Opinion",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
    },
    {
        id: 3,
        cols: "md:col-span-4",
        title: "Synthetics: The Rise of Lab-Grown Life",
        category: "Science",
        image: "https://images.unsplash.com/photo-1535376472810-5d229c65da09?q=80&w=2564&auto=format&fit=crop",
    },
    {
        id: 4,
        cols: "md:col-span-8",
        title: "Carbon Reborn: A Green Manifesto",
        category: "Climate",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2670&auto=format&fit=crop",
    },
];

export function TrendingGrid() {
    return (
        <section className="container-fluid py-12 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 border-b border-ink/10 dark:border-paper/10 pb-4 md:pb-6 gap-2">
                <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter">
                    Trending <span className="text-voltage">Now</span>
                </h2>
                <span className="text-[10px] md:text-sm font-mono uppercase tracking-widest opacity-60">
                    Curated by AI • Validated by Humans
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[400px] md:auto-rows-[600px]">
                {items.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`group relative overflow-hidden rounded-2xl bg-muted ${item.cols}`}
                    >
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 grayscale contrast-125"
                        />

                        <div className="absolute bottom-0 left-0 z-20 p-4 md:p-8 w-full">
                            <div className="flex items-center justify-between mb-3 md:mb-4 transform translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <span className="bg-voltage text-white text-[10px] md:text-xs font-bold uppercase tracking-widest px-2 md:px-3 py-1 rounded-full">
                                    {item.category}
                                </span>
                                <div className="h-8 w-8 md:h-10 md:w-10 bg-white text-black rounded-full flex items-center justify-center">
                                    <ArrowUpRight size={16} className="md:hidden" />
                                    <ArrowUpRight size={20} className="hidden md:block" />
                                </div>
                            </div>

                            <h3 className="font-display text-xl md:text-3xl lg:text-4xl font-bold leading-tight text-white group-hover:text-voltage transition-colors duration-300">
                                {item.title}
                            </h3>
                        </div>

                        {/* Hover overlay for interaction cue */}
                        <div
                            className="absolute inset-0 z-30"
                            data-cursor="pointer"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
