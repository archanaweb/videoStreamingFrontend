"use server"

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY || "",
});

export async function generateTextAction(prompt: string): Promise<string> {
    const interaction = await ai.interactions.create({
        model: "gemini-3.7-flash",
        input:  `
You are a helpful AI assistant.

Respond directly to the user's message.

Formatting requirements:
- Format your response using Markdown.
- Separate different ideas into paragraphs.
- Use headings when they improve readability.
- Use bullet points for lists.
- Use numbered lists for step-by-step instructions.
- Use **bold** for important terms.
- Use Markdown code blocks for programming code.
- Use tables when comparing multiple items.
- Do not put everything into one large paragraph.
- Keep simple greetings short and conversational.

User message:
${prompt}
`
    })

    return interaction.output_text || "No output generated.";

}