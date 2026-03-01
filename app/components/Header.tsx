export const Header = () => {
    return (
        <header className="flex items-center justify-between border-b border-gold/10 bg-forest/90 backdrop-blur-md px-6 py-4 lg:px-40 sticky top-0 z-50">
            <div className="flex items-center gap-4 text-gold">
                <div className="size-8">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_6_535)">
                            <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
                        </g>
                        <defs>
                            <clipPath id="clip0_6_535"><rect fill="white" height="48" width="48"></rect></clipPath>
                        </defs>
                    </svg>
                </div>
                <h2 className="text-silk-white text-xl font-bold leading-tight tracking-[-0.015em]">Ceylon Senses</h2>
            </div>
            <div className="flex items-center gap-6">
                <nav className="hidden md:flex items-center gap-8 mr-4">
                    <a className="text-silk-white/60 hover:text-gold text-sm font-medium transition-colors" href="#">Consultations</a>
                    <a className="text-silk-white/60 hover:text-gold text-sm font-medium transition-colors" href="#">Shop</a>
                    <a className="text-silk-white/60 hover:text-gold text-sm font-medium transition-colors" href="#">Rituals</a>
                </nav>
                <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center rounded-full size-10 bg-gold/10 text-gold hover:bg-gold/20 transition-all">
                        <span className="material-symbols-outlined text-[22px]">notifications</span>
                    </button>
                    <div className="h-10 w-10 rounded-full border-2 border-gold/30 overflow-hidden">
                        <img className="w-full h-full object-cover" data-alt="User profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-WQG1ILDI_xZFGzVaTnKFpGuIxy5Eaf6enfVG-4jPYQNGP5usJLeoq2W2mrJ7jLpemt_5vkBCCpH-r52rE3cLjedqUqgeOUEKHv92nNvWRHhdhJqqgp5Qow4tLLLBkYs_NCt6wcsgxZSFggfqgNeZeFE3VvgT1Bi8YQwQ2r2id2AKYnA-s9VBHFBdfgKwhUXNQ3G1p3n5OHdgNdtuSddRdj9RMMbMSn1lSGNjj-x45SwH4WzCu74Tp8VvnpRRpAE2MsWvnP25ZIZU" />
                    </div>
                </div>
            </div>
        </header>
    );
};
