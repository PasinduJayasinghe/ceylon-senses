import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in the environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Invalid messages array provided" }, { status: 400 });
        }

        if (!apiKey) {
            return NextResponse.json({ error: "API key not configured" }, { status: 500 });
        }

        // Format the history for Gemini, ignoring the last message which will be the prompt
        // Gemini expects 'user' or 'model' roles, and the history MUST start with a 'user' message
        let history = messages.slice(0, -1).map((msg: any) => ({
            role: msg.role === "ai" ? "model" : "user",
            parts: [{ text: msg.content }],
        }));

        // If the first message in history is from the model (our default greeting), remove it
        if (history.length > 0 && history[0].role === "model") {
            history.shift();
        }

        const lastMessage = messages[messages.length - 1].content;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            systemInstruction: "You are an Ayurvedic wellness guide named 'Ceylon Senses AI'. Your goal is to guide users to wellness using Ayurvedic principles, recommending relevant herbs, dosha balancing, and general advice. Keep answers short, friendly, and compassionate. Always maintain character.",
        });

        const chat = model.startChat({
            history: history,
        });

        const result = await chat.sendMessage(lastMessage);
        const responseText = result.response.text();

        return NextResponse.json({ role: "ai", content: responseText });
    } catch (error) {
        console.error("Error communicating with Gemini:", error);
        return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 });
    }
}
