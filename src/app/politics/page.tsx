export default function PoliticsPage() {
    return (
        <div className="container-fluid py-20 flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3">
                <span className="text-voltage font-mono text-sm uppercase tracking-widest block mb-4">Politics</span>
                <h1 className="font-display text-6xl font-bold leading-tight mb-8">Power Dynamics in the 21st Century</h1>
                <p className="opacity-60 leading-relaxed font-serif text-lg">
                    Observations on the shifting alliances and digital sovereignty of the modern state.
                </p>
            </div>

            <div className="md:w-2/3 grid grid-cols-1 gap-8">
                <div className="aspect-video bg-ink dark:bg-paper/10 rounded-xl relative overflow-hidden flex items-center justify-center">
                    <span className="text-ink/20 dark:text-paper/20 font-display text-4xl">[INTERACTIVE MAP MODULE]</span>
                    <div className={`absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?q=80&w=2600&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-overlay`} />
                </div>

                {[1, 2, 3].map((i) => (
                    <div key={i} className="border-t border-ink/10 dark:border-paper/10 py-8 flex gap-8 group cursor-pointer">
                        <span className="font-mono opacity-40">0{i}</span>
                        <div>
                            <h3 className="text-2xl font-bold group-hover:text-voltage transition-colors">The Senate's New Algorithm</h3>
                            <p className="text-sm opacity-50 mt-2">Lawmaking by prediction models raises constitutional questions.</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
