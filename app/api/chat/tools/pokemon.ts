import { tool } from "ai";
import { z } from "zod";

const getPokemon = async (pokemonName: string) => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
  );
  const data = await response.json();
  return data;
};

export const pokemonTool = tool({
  description: "Get pokemon information",
  inputSchema: z.object({
    pokemonName: z
      .string()
      .describe("The name of the pokemon to get information for"),
  }),
  execute: async ({ pokemonName }) => {
    const pokemon = await getPokemon(pokemonName);
    return {
      pokemon,
    };
  },
});
