"use client";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="container-fluid py-32 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center"
            >
                <h1 className="font-display text-6xl md:text-9xl font-black mb-12">WE ARE THE <br /><span className="text-voltage">SIGNAL</span></h1>
            </motion.div>

            <div className="space-y-20 font-serif text-2xl md:text-3xl leading-relaxed opacity-80 text-center">
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                    In an ocean of noise, silence is a luxury. Truth is an asset.
                    And clarity is the only currency that matters.
                </motion.p>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                    Voltage was founded in 2024 to document the transition of humanity
                    from the Biological Era to the Quantum Era.
                </motion.p>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-voltage font-bold not-italic font-display">
                    We do not report the news.<br />We interpret the future.
                </motion.p>
            </div>

            <div className="mt-32 border-t border-ink/10 dark:border-paper/10 pt-20">
                <h3 className="font-mono text-sm uppercase tracking-widest text-center mb-12 opacity-50">The Masthead</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-sm">
                    <div>
                        <div className="font-bold">Elias Vane</div>
                        <div className="opacity-50">Editor-in-Chief</div>
                    </div>
                    <div>
                        <div className="font-bold">Sarah Chen</div>
                        <div className="opacity-50">Head of Tech</div>
                    </div>
                    <div>
                        <div className="font-bold">Marcus Orey</div>
                        <div className="opacity-50">Creative Director</div>
                    </div>
                    <div>
                        <div className="font-bold">AIA_04</div>
                        <div className="opacity-50">Synthesis Engine</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
