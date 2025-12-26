"use client";
import Image from "next/image";

export default function CulturePage() {
    return (
        <div className="container-fluid py-20">
            <h1 className="font-display text-[12vw] leading-none mb-12">CULTURE</h1>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="break-inside-avoid relative group overflow-hidden rounded-xl">
                        <Image
                            src={`https://images.unsplash.com/photo-${i % 2 === 0 ? '1518998053901-53069778e485' : '1506784983877-45594efa4cbe'}?q=80&w=800&auto=format&fit=crop`}
                            alt="Culture"
                            width={800}
                            height={i % 2 === 0 ? 1200 : 800}
                            className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center">
                            <div>
                                <span className="text-voltage text-xs font-bold uppercase tracking-widest">Exhibition</span>
                                <h3 className="text-white font-display text-2xl font-bold mt-2">The Aesthetics of Decay</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
