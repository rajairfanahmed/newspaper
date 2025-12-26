"use client";
import { Search } from "lucide-react";

export default function SearchPage() {
    return (
        <div className="container-fluid min-h-screen py-32">
            <div className="relative border-b-2 border-ink dark:border-paper mb-20">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-muted" size={48} />
                <input
                    type="text"
                    placeholder="Search the archives..."
                    className="w-full bg-transparent text-5xl md:text-8xl font-black uppercase tracking-tighter placeholder:text-ink/10 dark:placeholder:text-paper/10 outline-none pl-20 pb-8"
                    autoFocus
                />
            </div>

            <div className="space-y-8">
                <h3 className="font-mono text-sm uppercase tracking-widest opacity-50">Top Searches</h3>
                <div className="flex flex-wrap gap-4">
                    {["Quantum Computing", "Mars Colony", "Neuralink", "Cybersecurity", "Climate Engineering", "Neo-Brutalism"].map(tag => (
                        <span key={tag} className="px-6 py-3 rounded-full border border-ink/10 dark:border-paper/10 hover:bg-voltage hover:text-white hover:border-voltage transition-all cursor-pointer">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
