"use client";

import { useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import { ProductCard } from "./ProductCard";

export interface MessageData {
    id: string;
    role: "user" | "ai";
    content: string;
    product?: {
        name: string;
        price: string;
        description: string;
        imageUrl: string;
    };
}

interface ChatFeedProps {
    messages: MessageData[];
    isLoading?: boolean;
}

export const ChatFeed = ({ messages, isLoading }: ChatFeedProps) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    return (
        <main className="flex-1 overflow-y-auto px-4 py-8 md:px-40 scroll-smooth">
            <div className="max-w-[800px] mx-auto space-y-8">
                {messages.map((message) => (
                    <div key={message.id}>
                        <MessageBubble role={message.role} content={message.content} />
                        {message.role === "ai" && message.product && (
                            <div className="flex items-start gap-4">
                                {/* Spacer for AI icon alignment */}
                                <div className="size-10 shrink-0 invisible block pointer-events-none"></div>
                                <div className="flex flex-col gap-1.5 items-start w-full">
                                    <ProductCard product={message.product} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-4">
                        <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30 animate-pulse">
                            <span className="material-symbols-outlined text-primary text-[20px]">psychology_alt</span>
                        </div>
                        <div className="flex flex-col gap-1.5 items-start">
                            <p className="text-gold text-[10px] font-bold uppercase tracking-widest ml-1">Ceylon Senses AI</p>
                            <div className="flex space-x-2 rounded-2xl rounded-tl-none px-5 py-5 bg-primary text-silk-white shadow-lg shadow-black/20 w-fit">
                                <div className="w-2 h-2 bg-silk-white/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 bg-silk-white/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 bg-silk-white/50 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>
        </main>
    );
};
