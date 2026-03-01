export const ChatInput = () => {
    return (
        <footer className="bg-forest border-t border-gold/10 px-4 py-4 md:px-40 backdrop-blur-md">
            <div className="max-w-[800px] mx-auto flex items-center gap-4">
                <button className="hidden sm:flex min-w-[120px] items-center justify-center gap-2 rounded-xl bg-gold/5 text-gold border border-gold/20 hover:bg-gold/10 transition-all h-12 px-4">
                    <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
                    <span className="text-sm font-bold">View Cart</span>
                </button>
                <div className="relative flex-1 group">
                    <input
                        className="w-full bg-background-dark/50 border-gold/20 text-silk-white placeholder-silk-white/30 rounded-xl h-12 pl-4 pr-12 focus:ring-gold focus:border-gold transition-all"
                        placeholder="Describe your symptoms or ask about Doshas..."
                        type="text"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-silk-white/40 hover:text-gold transition-colors">
                        <span className="material-symbols-outlined">mic</span>
                    </button>
                </div>
                <button className="flex items-center justify-center rounded-xl bg-gold text-dark-forest h-12 w-12 hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all shrink-0">
                    <span className="material-symbols-outlined font-bold">send</span>
                </button>
            </div>
            <p className="text-[10px] text-center text-silk-white/30 mt-3 uppercase tracking-[3px] font-bold">Ceylon Senses Premium Ayurvedic Care</p>
        </footer>
    );
};
