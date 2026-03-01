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
}

export const ChatFeed = ({ messages }: ChatFeedProps) => {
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
            </div>
        </main>
    );
};
