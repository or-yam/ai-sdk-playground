import { streamText, UIMessage, convertToModelMessages, stepCountIs } from "ai";

import { systemPrompt } from "./prompts/system";
import { tools } from "./tools/tools";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: "openai/gpt-4o-mini",
    messages: convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    system: systemPrompt.trim(),
    tools,
  });

  return result.toUIMessageStreamResponse();
}
