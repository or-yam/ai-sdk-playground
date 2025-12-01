"use client";
import { ChatMessagePart } from "@/types/chat";
import { ReactNode } from "react";
import { TextMessagePart } from "./text-message";
import { PokemonToolPart } from "./pokemon-tool";

export type PartByType<T extends ChatMessagePart["type"]> = Extract<
  ChatMessagePart,
  { type: T }
>;

type PartRenderer<T extends ChatMessagePart["type"]> = (props: {
  part: PartByType<T>;
  partKey: string;
}) => ReactNode;

const partComponentMap: { [K in ChatMessagePart["type"]]?: PartRenderer<K> } = {
  text: TextMessagePart,
  "tool-pokemon": PokemonToolPart,
};

export function MessagePart({
  part,
  partKey,
}: {
  part: ChatMessagePart;
  partKey: string;
}) {
  const Renderer = partComponentMap[part.type] as
    | PartRenderer<typeof part.type>
    | undefined;

  if (!Renderer) {
    console.log(part.type);
  }

  return Renderer ? (
    <Renderer part={part as PartByType<typeof part.type>} partKey={partKey} />
  ) : null;
}
