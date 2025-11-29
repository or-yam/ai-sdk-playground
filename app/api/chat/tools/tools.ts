import { InferUITools } from "ai";
import { pokemonTool } from "./pokemon";

export const tools = {
  pokemon: pokemonTool,
} as const;

export type Tools = InferUITools<typeof tools>;
