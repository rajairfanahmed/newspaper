import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="relative bg-ink text-paper dark:bg-paper dark:text-ink pt-20 pb-6 overflow-hidden">
            <div className="container-fluid flex flex-col justify-between h-full min-h-[60vh] gap-20">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Newsletter / CTA */}
                    <div className="md:col-span-6 flex flex-col gap-8">
                        <h3 className="font-display text-4xl leading-[1.1]">
                            Journalism that actually <br />
                            <span className="text-voltage italic">gives a damn.</span>
                        </h3>
                        <form className="flex w-full max-w-md border-b border-paper/20 dark:border-ink/20 py-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-transparent w-full outline-none placeholder:text-paper/40 dark:placeholder:text-ink/40 text-lg"
                            />
                            <button className="text-sm font-bold uppercase tracking-widest hover:text-voltage transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm font-medium tracking-wide">
                        <div className="flex flex-col gap-4">
                            <span className="text-voltage opacity-50 mb-2">Platform</span>
                            <a href="#" className="hover:text-voltage transition-colors">Latest News</a>
                            <a href="#" className="hover:text-voltage transition-colors">World</a>
                            <a href="#" className="hover:text-voltage transition-colors">Tech</a>
                            <a href="#" className="hover:text-voltage transition-colors">Opinion</a>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className="text-voltage opacity-50 mb-2">Company</span>
                            <a href="#" className="hover:text-voltage transition-colors">About</a>
                            <a href="#" className="hover:text-voltage transition-colors">Careers</a>
                            <a href="#" className="hover:text-voltage transition-colors">Press</a>
                            <a href="#" className="hover:text-voltage transition-colors">Contact</a>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className="text-voltage opacity-50 mb-2">Social</span>
                            <a href="#" className="hover:text-voltage transition-colors">Twitter / X</a>
                            <a href="#" className="hover:text-voltage transition-colors">Instagram</a>
                            <a href="#" className="hover:text-voltage transition-colors">LinkedIn</a>
                            <a href="#" className="hover:text-voltage transition-colors">RSS</a>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Massive Typography */}
                <div className="relative mt-auto border-t border-paper/10 dark:border-ink/10 pt-6 flex flex-col md:flex-row items-end justify-between gap-6">
                    <p className="text-xs uppercase tracking-widest opacity-40">
                        © 2026 Voltage Media Group. All rights reserved.
                    </p>

                    <h1 className="font-display text-[15vw] leading-[0.8] font-black tracking-tighter select-none mix-blend-overlay opacity-20 dark:opacity-100 dark:mix-blend-normal">
                        VOLTAGE
                    </h1>
                </div>
            </div>
        </footer>
    );
}
