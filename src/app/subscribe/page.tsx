"use client";

import { Check } from "lucide-react";

export default function SubscribePage() {
    return (
        <div className="container-fluid py-20">
            <div className="text-center max-w-2xl mx-auto mb-20">
                <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">Join the <span className="text-voltage">Inner Circle</span></h1>
                <p className="text-lg opacity-60">Information is the new currency. Don't be poor.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Free Tier */}
                <div className="p-8 rounded-3xl border border-ink/10 dark:border-paper/10 flex flex-col items-start bg-paper dark:bg-void">
                    <h3 className="font-display text-2xl font-bold mb-2">Observer</h3>
                    <div className="text-4xl font-black mb-8">$0<span className="text-sm font-medium opacity-50">/mo</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2"><Check size={16} /> <span>3 Articles / Month</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Daily Briefing</span></li>
                    </ul>
                    <button className="w-full py-4 rounded-full border border-ink/20 dark:border-paper/20 font-bold uppercase tracking-widest hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors">
                        Sign Up
                    </button>
                </div>

                {/* Pro Tier (Featured) */}
                <div className="p-8 rounded-3xl border border-voltage bg-voltage/5 relative flex flex-col items-start transform md:-translate-y-8 shadow-[0_0_50px_rgba(var(--color-voltage),0.2)]">
                    <div className="absolute top-0 right-0 bg-voltage text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">Recommended</div>
                    <h3 className="font-display text-2xl font-bold mb-2 text-voltage">Operative</h3>
                    <div className="text-4xl font-black mb-8">$12<span className="text-sm font-medium opacity-50">/mo</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Unlimited Access</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Ad-Free Experience</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Audio Versions</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Comment Privileges</span></li>
                    </ul>
                    <button className="w-full py-4 rounded-full bg-voltage text-white font-bold uppercase tracking-widest hover:bg-voltage/90 transition-colors shadow-lg shadow-voltage/20">
                        Subscribe Now
                    </button>
                </div>

                {/* Elite Tier */}
                <div className="p-8 rounded-3xl border border-ink/10 dark:border-paper/10 flex flex-col items-start bg-paper dark:bg-void">
                    <h3 className="font-display text-2xl font-bold mb-2">Architect</h3>
                    <div className="text-4xl font-black mb-8">$29<span className="text-sm font-medium opacity-50">/mo</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Everything in Operative</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Direct Author Access</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>Quarterly Print Issue</span></li>
                        <li className="flex items-center gap-2"><Check size={16} /> <span>API Access</span></li>
                    </ul>
                    <button className="w-full py-4 rounded-full border border-ink/20 dark:border-paper/20 font-bold uppercase tracking-widest hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors">
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
}
