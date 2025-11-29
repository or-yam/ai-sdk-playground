import { streamText, UIMessage, convertToModelMessages, stepCountIs } from "ai";

import { pokemonTool } from "./tools/pokemon";
import { systemPrompt } from "./prompts/system";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: "openai/gpt-4o-mini",
    messages: convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    system: systemPrompt,
    tools: {
      pokemon: pokemonTool,
    },
  });

  return result.toUIMessageStreamResponse();
}
