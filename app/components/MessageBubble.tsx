interface MessageBubbleProps {
    role: "user" | "ai";
    content: string;
    avatarUrl?: string;
}

export const MessageBubble = ({ role, content, avatarUrl }: MessageBubbleProps) => {
    const isAI = role === "ai";

    if (isAI) {
        return (
            <div className="flex items-start gap-4">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                    <span className="material-symbols-outlined text-primary text-[20px]">psychology_alt</span>
                </div>
                <div className="flex flex-col gap-1.5 items-start">
                    <p className="text-gold text-[10px] font-bold uppercase tracking-widest ml-1">Ceylon Senses AI</p>
                    <div className="text-base font-normal leading-relaxed rounded-2xl rounded-tl-none px-5 py-3.5 bg-primary text-silk-white shadow-lg shadow-black/20 max-w-[85%] lg:max-w-[75%]">
                        {content}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-start gap-4 justify-end">
            <div className="flex flex-col gap-1.5 items-end">
                <p className="text-silk-white/40 text-[10px] font-bold uppercase tracking-widest mr-1">User</p>
                <div className="text-base font-medium leading-relaxed rounded-2xl rounded-tr-none px-5 py-3.5 bg-background-light text-dark-forest shadow-md max-w-[85%] lg:max-w-[75%]">
                    {content}
                </div>
            </div>
            <div className="size-10 rounded-full overflow-hidden shrink-0 border border-gold/20">
                <img
                    className="w-full h-full object-cover"
                    alt="User avatar"
                    src={avatarUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Mc_NRu99AWoc_TJpFwo-3BBtI7e6KcXfhApZhzon3cGH___rex4OputxiStKSx2RUaNyjpfmTrRKmkhunfjSTOg683t-NF2yWnWbDxnbgxUMK4C7V7z3faVM9RpXOOWQWn5KyuMvCxPFBsarUqG-S3S9LOitVFOW2wZJIthR5GShAFFHanwDv4RdMqTNCo69jf7sOGw_w3WMQ8Jl_--J5OMuhVhMGTDdejJku6BIRYwUM_kg9SvfDTfn_R-v5vwdYoZOospHFKN-"}
                />
            </div>
        </div>
    );
};
