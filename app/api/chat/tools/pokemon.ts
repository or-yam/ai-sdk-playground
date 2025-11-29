import { PokemonResponse } from "@/app/types/pokemon-response";
import { tool } from "ai";
import { z } from "zod";

const getPokemon = async (pokemonName: string) => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        `Pokemon "${pokemonName}" not found. Please check the spelling and try again.`
      );
    }
    throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
  }

  const data = await response.json();
  return data as PokemonResponse;
};

export const pokemonTool = tool({
  description: "Get pokemon information",
  inputSchema: z.object({
    pokemonName: z
      .string()
      .describe("The name of the pokemon to get information for"),
  }),
  outputSchema: z.object({
    pokemon: z.custom<PokemonResponse>(),
  }),
  execute: async ({ pokemonName }) => {
    const pokemon = await getPokemon(pokemonName);
    return {
      pokemon,
    };
  },
});
