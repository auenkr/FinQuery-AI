import { GOOGLE_API_KEY } from "@/config/index";
import { AIConfig } from "@/config/staticData";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText, tool } from "ai";
import { z } from "zod";

export async function googleAIResponse(message: string) {
  const google = createGoogleGenerativeAI({
    apiKey: GOOGLE_API_KEY,
  });
  const model = google(AIConfig.name)

  const result = await generateText({
    model: model,
    system: AIConfig.systemPrompt,
    tools: {
      weather: tool({
        description: 'Get the weather in a location',
        parameters: z.object({
          location: z.string().describe('The location to get the weather for'),
        }),
        execute: async ({ location }) => ({
          location,
          temperature: 72 + Math.floor(Math.random() * 21) - 10,
        }),
      }),
    },
    prompt: message
  })

  console.log("result: ", result)
}

googleAIResponse('What is the weather in San Francisco?')
