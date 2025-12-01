"use client";

import { MessageResponse } from "@/components/ai-elements/message";
import { ChatMessagePart } from "@/types/chat";

type TextMessagePartProps = {
  part: Extract<ChatMessagePart, { type: "text" }>;
  partKey: string;
};

export function TextMessagePart({ part, partKey }: TextMessagePartProps) {
  return <MessageResponse key={partKey}>{part.text}</MessageResponse>;
}
