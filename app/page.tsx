"use client";

import {
  Conversation,
  ConversationContent,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { ChatMessage } from "@/types/chat";
import { MessagePart } from "@/components/message";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat<ChatMessage>();

  return (
    <div className="relative flex size-full flex-col divide-y overflow-hidden px-6">
      <Conversation>
        <ConversationContent>
          {messages.map(({ role, parts, id }, index) => (
            <Message from={role} key={index}>
              <MessageContent>
                {parts.map((part, i) => (
                  <MessagePart
                    key={`${role}-${i}`}
                    part={part}
                    partKey={`${id}-${i}`}
                  />
                ))}
              </MessageContent>
            </Message>
          ))}
        </ConversationContent>
      </Conversation>
      <div className="grid shrink-0 gap-4 pt-4">
        <div className="w-full px-4 pb-4">
          <PromptInput
            onSubmit={(input, e) => {
              e.preventDefault();
              if (!input.text.trim()) return;
              sendMessage({ text: input.text });
              setInput("");
            }}
          >
            <PromptInputBody>
              <PromptInputTextarea
                onChange={(e) => setInput(e.currentTarget.value)}
                value={input}
                placeholder="Ask me anything about Pokemon..."
              />
            </PromptInputBody>
            <PromptInputFooter>
              <PromptInputSubmit
                disabled={!input.trim() || status === "streaming"}
                status={status}
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
