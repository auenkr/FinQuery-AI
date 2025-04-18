"use server";

import { GOOGLE_API_KEY } from "@/config/index";
import { AIConfig } from "@/config/staticData";
import { mcpClient } from "@/mcp";
import { MessageType } from "@/store/chat";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { CoreMessage, generateText } from "ai";

export type GoogleGenerativeAIModelId = 'gemini-2.0-flash-001' | 'gemini-1.5-flash' | 'gemini-1.5-flash-latest' | 'gemini-1.5-flash-001' | 'gemini-1.5-flash-002' | 'gemini-1.5-flash-8b' | 'gemini-1.5-flash-8b-latest' | 'gemini-1.5-flash-8b-001' | 'gemini-1.5-pro' | 'gemini-1.5-pro-latest' | 'gemini-1.5-pro-001' | 'gemini-1.5-pro-002' | 'gemini-2.5-pro-exp-03-25' | 'gemini-2.0-flash-lite-preview-02-05' | 'gemini-2.0-pro-exp-02-05' | 'gemini-2.0-flash-thinking-exp-01-21' | 'gemini-2.0-flash-exp' | 'gemini-exp-1206' | 'gemma-3-27b-it' | 'learnlm-1.5-pro-experimental' | (string & {});

const google = createGoogleGenerativeAI({
  apiKey: GOOGLE_API_KEY,
});

const model = google(AIConfig.name);

export async function generateAiResponse(messages: MessageType[]) {
  const formatMessages = messages.map((message) => {
    const data: CoreMessage = {
      role: message.role,
      content: message.content as never,
    };
    return data;
  });

  const tools = await mcpClient.tools();

  const result = await generateText({
    model: model,
    tools,
    system: AIConfig.systemPrompt,
    messages: formatMessages,
  })

  return JSON.stringify(result);
}
