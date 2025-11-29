"use client";

import {
  Conversation,
  ConversationContent,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { PokemonCard, PokemonCardSkeleton } from "@/components/pokemon-card";
import { UIMessage, UIDataTypes } from "ai";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { Tools } from "@/app/api/chat/tools/tools";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

type ChatMessage = UIMessage<never, UIDataTypes, Tools>;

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
                {parts.map((part, i) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <MessageResponse key={`${role}-${i}`}>
                          {part.text}
                        </MessageResponse>
                      );
                    case "tool-pokemon":
                      if (part.state === "input-available") {
                        return <PokemonCardSkeleton key={`${id}-${i}`} />;
                      }
                      if (part.state === "output-error") {
                        return (
                          <Alert key={`${id}-${i}`} variant="destructive">
                            <AlertCircleIcon />
                            <AlertTitle>Error loading Pokemon</AlertTitle>
                            <AlertDescription>
                              {part.errorText ||
                                "An error occurred while fetching Pokemon data."}
                            </AlertDescription>
                          </Alert>
                        );
                      }
                      if (part.state === "output-available" && part.output) {
                        return (
                          <PokemonCard
                            key={`${id}-${i}`}
                            pokemon={part.output.pokemon}
                          />
                        );
                      }
                      return (
                        <pre key={`${id}-${i}`}>
                          {JSON.stringify(part, null, 2)}
                        </pre>
                      );
                    default:
                      return null;
                  }
                })}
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
              sendMessage({ text: input.text });
              setInput("");
            }}
          >
            <PromptInputBody>
              <PromptInputTextarea
                onChange={(e) => setInput(e.currentTarget.value)}
                value={input}
              />
            </PromptInputBody>
            <PromptInputFooter>
              <PromptInputSubmit
                disabled={!(input.trim() || status) || status === "streaming"}
                status={status}
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
