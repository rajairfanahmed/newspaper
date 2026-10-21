"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    return (
        <div ref={containerRef} className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden rounded-2xl md:rounded-3xl mx-auto max-w-[96%] md:max-w-[98%] mt-2 md:mt-4">
            {/* Parallax Background */}
            <motion.div
                style={{ y, scale }}
                className="absolute inset-0 bg-void"
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(var(--color-voltage),0.15),transparent_70%)] opacity-60 mix-blend-screen" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale contrast-125" />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 flex h-full flex-col justify-end p-4 md:p-12 lg:p-20"
            >
                <div className="flex flex-col gap-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="flex items-center gap-3 md:gap-4 text-voltage font-mono text-[10px] md:text-sm uppercase tracking-widest"
                    >
                        <span className="h-px w-8 md:w-12 bg-voltage" />
                        <span>Daily Briefing • Vol 4.0</span>
                    </motion.div>

                    <h1 className="font-display text-[15vw] md:text-[12vw] leading-[0.85] font-black tracking-tighter text-paper mix-blend-difference">
                        <motion.span
                            initial={{ y: "100%", clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                            animate={{ y: 0, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                            className="block"
                        >
                            QUANTUM
                        </motion.span>
                        <motion.span
                            initial={{ y: "100%", clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                            animate={{ y: 0, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                            transition={{ delay: 0.1, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                            className="block text-transparent stroke-white stroke-2 ml-0 md:ml-10 lg:ml-32"
                            style={{ WebkitTextStroke: "1px var(--color-paper)" }}
                        >
                            ECONOMY
                        </motion.span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="max-w-xl text-sm md:text-lg lg:text-xl text-paper/80 font-medium leading-relaxed mt-3 md:mt-8"
                    >
                        When algorithms dream of electric sheep, the market wakes up screaming.
                        An in-depth look at the chaotic intersection of AI trading and human emotion.
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
}
