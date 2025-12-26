"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function ArticleHeader({ title, category }: { title: string, category: string }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={ref} className="relative h-[80vh] w-full overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2668&auto=format&fit=crop"
                    alt="Article Hero"
                    fill
                    className="object-cover brightness-50"
                    priority
                />
            </motion.div>

            <motion.div
                style={{ opacity }}
                className="absolute inset-0 flex flex-col justify-end p-6 md:p-20 container-fluid"
            >
                <span className="text-voltage font-mono uppercase tracking-widest mb-4">{category}</span>
                <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight text-white max-w-5xl mb-8">
                    {title}
                </h1>

                <div className="flex items-center gap-4 text-white/60 font-mono text-sm uppercase tracking-widest border-t border-white/20 pt-6 max-w-xl">
                    <span>By Elena Vance</span>
                    <span className="h-1 w-1 rounded-full bg-voltage"></span>
                    <span>Oct 12, 2026</span>
                    <span className="h-1 w-1 rounded-full bg-voltage"></span>
                    <span>8 Min Read</span>
                </div>
            </motion.div>
        </div>
    );
}
