"use client";

import { MessageResponse } from "@/components/ai-elements/message";
import { ChatMessagePart } from "@/types/chat";

type TextMessagePartProps = {
  part: Extract<ChatMessagePart, { type: "text" }>;
  partKey: string;
};

export function TextMessagePart({ part, partKey }: TextMessagePartProps) {
  return (
    <>
      <MessageResponse key={partKey}>{part.text}</MessageResponse>
      {part.state === "streaming" && (
        <span className="inline-flex gap-0.5 ml-1">
          <span className="size-1 rounded-full bg-current animate-bounce [animation-delay:-0.3s]" />
          <span className="size-1 rounded-full bg-current animate-bounce [animation-delay:-0.15s]" />
          <span className="size-1 rounded-full bg-current animate-bounce" />
        </span>
      )}
    </>
  );
}
