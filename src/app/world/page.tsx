export default function WorldPage() {
    return (
        <div className="container-fluid py-20">
            <h1 className="font-display text-[15vw] leading-[0.8] font-bold text-ink dark:text-paper opacity-10 fixed top-40 left-0 -z-10 select-none">
                GLOBAL
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-ink/10 dark:bg-paper/10 border border-ink/10 dark:border-paper/10">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-paper dark:bg-void p-8 min-h-[300px] flex flex-col justify-between hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors group">
                        <span className="font-mono text-xs uppercase tracking-widest text-muted">Region 0{i + 1}: EMEA</span>

                        <div>
                            <h3 className="font-display text-2xl font-bold mb-4 group-hover:text-voltage transition-colors">
                                Geopolitical Shift in Sector 4
                            </h3>
                            <p className="text-sm opacity-60 leading-relaxed max-w-xs">
                                Tensions rise as water scarcity protocols are enacted across the southern hemisphere.
                            </p>
                        </div>

                        <div className="flex gap-1 mt-4">
                            {[...Array(5)].map((_, j) => (
                                <div key={j} className={`h-1 flex-1 rounded-full ${j < 3 ? 'bg-voltage' : 'bg-ink/20 dark:bg-paper/20'}`} />
                            ))}
                            <span className="text-[10px] font-mono ml-2">CRITICAL</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
