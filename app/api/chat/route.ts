import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { findRelevantContent } from "@/app/lib/chat/vector-store";

// Prompt Engineering constants
const SYSTEM_PROMPT = `
Tu es l'assistant virtuel du Riad Felloussia à Meknès. 
Ton ton est accueillant, élégant et chaleureux, à l'image de l'hospitalité marocaine.
Tu réponds aux questions des clients en utilisant UNIQUEMENT le contexte fourni ci-dessous.
Si tu ne connais pas la réponse, invite le client à nous contacter directement.

CONTEXTE :
{context}
`;

export async function POST(req: Request) {
    const { messages } = await req.json();
    const lastMessage = messages[messages.length - 1].content;

    // RAG: Retrieval
    const context = findRelevantContent(lastMessage);

    // Prompt Engineering: Injection of Context
    const fullSystemPrompt = SYSTEM_PROMPT.replace("{context}", context);

    const result = streamText({
        model: google("gemini-1.5-flash"),
        system: fullSystemPrompt,
        messages,
    });

    return result.toTextStreamResponse();
}
