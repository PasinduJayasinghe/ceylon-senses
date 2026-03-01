"use client";

import { useState } from "react";
import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { ChatFeed, MessageData } from "./components/ChatFeed";
import { ChatInput } from "./components/ChatInput";

const INITIAL_MESSAGES: MessageData[] = [
  {
    id: "1",
    role: "ai",
    content: "Ayubowan! I am your Ayurvedic wellness guide. How is your energy flow today?",
  },
];

export default function Home() {
  const [messages, setMessages] = useState<MessageData[]>(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: MessageData = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const aiResponse = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: aiResponse.content,
        },
      ]);
    } catch (error) {
      console.error("Error asking Gemini:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <Header />
      <ChatFeed messages={messages} isLoading={isLoading} />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </Layout>
  );
}
