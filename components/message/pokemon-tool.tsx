"use client";

import { ChatMessagePart } from "@/types/chat";
import { PokemonCard, PokemonCardSkeleton } from "@/components/pokemon-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

type PokemonToolPartProps = {
  part: Extract<ChatMessagePart, { type: "tool-pokemon" }>;
  partKey: string;
};

export function PokemonToolPart({ part, partKey }: PokemonToolPartProps) {
  if (part.state === "input-available" || part.state === "input-streaming") {
    return <PokemonCardSkeleton key={partKey} />;
  }

  if (part.state === "output-error") {
    return (
      <Alert key={partKey} variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Error loading Pokemon</AlertTitle>
        <AlertDescription>
          {part.errorText || "An error occurred while fetching Pokemon data."}
        </AlertDescription>
      </Alert>
    );
  }

  if (part.state === "output-available" && part.output) {
    return <PokemonCard key={partKey} pokemon={part.output.pokemon} />;
  }
  return <pre key={partKey}>{JSON.stringify(part, null, 2)}</pre>;
}
