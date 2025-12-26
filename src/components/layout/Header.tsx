"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { title: "World", href: "/world" },
    { title: "Politics", href: "/politics" },
    { title: "Tech", href: "/tech" },
    { title: "Culture", href: "/culture" },
    { title: "Opinion", href: "/opinion" },
    { title: "Subscribe", href: "/subscribe" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    // Toggle scrolling when menu is open
    if (typeof window !== "undefined") {
        if (isOpen) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "";
    }

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
            >
                <div className="relative flex items-center justify-between gap-12 rounded-full border border-black/5 bg-white/70 px-6 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-black/70 shadow-sm transition-all hover:scale-[1.01] hover:shadow-md w-full max-w-[90%] md:max-w-fit">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="font-display text-xl font-bold tracking-tighter text-ink dark:text-white z-50 relative"
                        onClick={() => setIsOpen(false)}
                    >
                        VOLTAGE
                        <span className="text-voltage">.</span>
                    </Link>

                    {/* Date / Metadata (Hidden on Mobile) */}
                    <div className="hidden items-center gap-6 text-xs font-medium uppercase tracking-widest text-ink/60 dark:text-white/60 md:flex">
                        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                        <span className="h-1 w-1 rounded-full bg-voltage/50" />
                        <span>London, UK</span>
                    </div>

                    {/* Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="group relative z-50 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black transition-transform active:scale-95"
                        data-cursor="pointer"
                    >
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                >
                                    <X size={20} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                >
                                    <Menu size={20} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </motion.header>

            {/* Full Screen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ clipPath: "circle(0% at 50% 0)" }}
                        animate={{ clipPath: "circle(150% at 50% 0)" }}
                        exit={{ clipPath: "circle(0% at 50% 0)" }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                        className="fixed inset-0 z-40 bg-paper dark:bg-void text-ink dark:text-white overflow-hidden"
                    >
                        {/* Background Grid Pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="h-full w-full" style={{
                                backgroundImage: 'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
                                backgroundSize: '50px 50px'
                            }} />
                        </div>

                        {/* Content Container - Centered Navigation */}
                        <div className="relative z-10 h-full flex items-center justify-center px-4 py-32 md:py-20">
                            <nav className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-6xl">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.href}
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -50, opacity: 0 }}
                                        transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                                        className="group"
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-baseline gap-3 md:gap-6 border-b border-ink/10 dark:border-white/10 pb-3 md:pb-6 group-hover:border-voltage transition-colors"
                                        >
                                            <span className="font-mono text-[10px] md:text-xs opacity-40 group-hover:opacity-100 group-hover:text-voltage transition-all shrink-0">
                                                0{i + 1}
                                            </span>
                                            <span className="font-display text-2xl md:text-5xl lg:text-7xl font-bold tracking-tighter group-hover:translate-x-2 md:group-hover:translate-x-4 group-hover:text-voltage transition-all duration-500">
                                                {link.title}
                                            </span>
                                            <ArrowUpRight className="ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 size-5 md:size-8 shrink-0" />
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>
                        </div>

                        {/* Footer Section - Absolute positioned at bottom */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="absolute bottom-8 md:bottom-12 left-0 right-0 flex flex-row justify-center items-center gap-4 md:gap-8 text-xs md:text-sm uppercase tracking-widest opacity-40 px-6"
                        >
                            <a href="#" className="hover:text-voltage hover:opacity-100 transition-all">Instagram</a>
                            <span>·</span>
                            <a href="#" className="hover:text-voltage hover:opacity-100 transition-all">Twitter</a>
                            <span>·</span>
                            <a href="#" className="hover:text-voltage hover:opacity-100 transition-all">LinkedIn</a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
