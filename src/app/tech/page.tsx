"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TechPage() {
    return (
        <div className="min-h-screen bg-black text-green-500 font-mono selection:bg-green-500 selection:text-black">
            <div className="container-fluid py-20">
                <header className="mb-20 border-b border-green-900 pb-8 relative overflow-hidden">
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-[12vw] font-bold leading-none tracking-tighter mix-blend-difference"
                    >
                        FUTURE_
                    </motion.h1>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 blur-3xl rounded-full" />
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="group relative border border-green-900/30 bg-green-900/5 p-6 hover:bg-green-900/10 transition-colors">
                            <div className="absolute top-0 right-0 p-2 opacity-50 text-xs">SYS.00{i}</div>

                            <div className="relative h-64 w-full mb-6 overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                                <div className="absolute inset-0 bg-green-500/10 z-10 mix-blend-overlay" />
                                <Image
                                    src={`https://images.unsplash.com/photo-${i === 1 ? '1518770660439-4636190af475' : i === 2 ? '1550751827-4bd374c3f58b' : '1535376472810-5d229c65da09'}?q=80&w=800&auto=format&fit=crop`}
                                    alt="Cyber"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <h2 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                                NEURAL_INTERFACE_UPDATE_V{i}.0
                            </h2>
                            <p className="text-green-500/60 text-sm leading-relaxed">
                                Direct cortex injection protocols have been approved by the global ethics committee.
                                Latency reduced to 4ms. Reality is now optional.
                            </p>

                            <button className="mt-6 text-xs uppercase tracking-widest border border-green-500/30 px-4 py-2 hover:bg-green-500 hover:text-black transition-all">
                                Initialize
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
