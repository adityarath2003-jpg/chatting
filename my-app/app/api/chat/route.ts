import { google } from "@ai-sdk/google";
import { streamText } from "ai";



export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();
  
   const normalizedMessages = Array.isArray(messages)
    ? messages
    : [{ role: "user", content: messages }];

  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages:[{role: "user", content: messages }]
  });
  return result.toUIMessageStreamResponse();
}