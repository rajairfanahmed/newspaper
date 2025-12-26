export default function ContactPage() {
    return (
        <div className="min-h-screen bg-void text-green-500 font-mono flex items-center justify-center p-6">
            <div className="w-full max-w-lg border border-green-900/50 p-8 bg-black">
                <h1 className="text-2xl mb-8 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 animate-pulse rounded-full"></span>
                    SECURE_UPLINK
                </h1>

                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest opacity-50">Identity Hash (Email)</label>
                        <input type="email" className="w-full bg-green-900/10 border border-green-900/30 p-3 outline-none focus:border-green-500 text-white transition-colors" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest opacity-50">Subject Protocol</label>
                        <select className="w-full bg-green-900/10 border border-green-900/30 p-3 outline-none focus:border-green-500 text-white transition-colors">
                            <option>Whistleblower</option>
                            <option>Correction</option>
                            <option>Sponsorship</option>
                            <option>Fan Mail</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest opacity-50">Payload (Message)</label>
                        <textarea rows={6} className="w-full bg-green-900/10 border border-green-900/30 p-3 outline-none focus:border-green-500 text-white transition-colors font-mono"></textarea>
                    </div>

                    <button className="w-full bg-green-500 text-black font-bold uppercase tracking-widest py-4 hover:bg-white hover:text-black transition-colors">
                        Transmit Data
                    </button>
                </form>

                <div className="text-[10px] text-center mt-8 opacity-40">
                    ENCRYPTION: AES-256 // NO LOGS RETAINED
                </div>
            </div>
        </div>
    );
}
