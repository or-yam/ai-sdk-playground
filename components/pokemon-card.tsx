"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PokemonResponse } from "@/app/types/pokemon-response";
import { cn } from "@/lib/utils";
import Image from "next/image";

type PokemonCardProps = {
  pokemon: PokemonResponse;
  className?: string;
};

const TYPE_COLORS: Record<string, string> = {
  normal: "bg-[var(--type-normal)]",
  fire: "bg-[var(--type-fire)]",
  water: "bg-[var(--type-water)]",
  electric: "bg-[var(--type-electric)]",
  grass: "bg-[var(--type-grass)]",
  ice: "bg-[var(--type-ice)]",
  fighting: "bg-[var(--type-fighting)]",
  poison: "bg-[var(--type-poison)]",
  ground: "bg-[var(--type-ground)]",
  flying: "bg-[var(--type-flying)]",
  psychic: "bg-[var(--type-psychic)]",
  bug: "bg-[var(--type-bug)]",
  rock: "bg-[var(--type-rock)]",
  ghost: "bg-[var(--type-ghost)]",
  dragon: "bg-[var(--type-dragon)]",
  dark: "bg-[var(--type-dark)]",
  steel: "bg-[var(--type-steel)]",
  fairy: "bg-[var(--type-fairy)]",
  unknown: "bg-[var(--type-unknown)]",
};

const TYPE_TEXT_COLORS: Record<string, string> = {
  normal: "text-white",
  fire: "text-white",
  water: "text-white",
  electric: "text-black",
  grass: "text-white",
  ice: "text-black",
  fighting: "text-white",
  poison: "text-white",
  ground: "text-black",
  flying: "text-white",
  psychic: "text-white",
  bug: "text-white",
  rock: "text-white",
  ghost: "text-white",
  dragon: "text-white",
  dark: "text-white",
  steel: "text-black",
  fairy: "text-black",
  unknown: "text-white",
};

const STAT_NAMES: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

function formatStatName(statName: string): string {
  return STAT_NAMES[statName] || statName;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function PokemonCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn("w-full max-w-2xl overflow-hidden", className)}>
      <CardHeader className="relative overflow-hidden border-b-0 pb-0 bg-muted animate-pulse">
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="h-7 w-32 bg-muted-foreground/20 rounded" />
            <div className="h-4 w-16 bg-muted-foreground/20 rounded" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <div className="h-6 w-16 bg-muted-foreground/20 rounded-full" />
            <div className="h-6 w-20 bg-muted-foreground/20 rounded-full" />
          </div>
        </div>
        <div className="relative -mb-8 mt-4 flex justify-center">
          <div className="relative size-48 bg-muted-foreground/10 rounded-full" />
        </div>
      </CardHeader>

      <CardContent className="pt-10">
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <div className="h-4 w-20 bg-muted-foreground/20 rounded mb-1" />
                <div className="h-5 w-16 bg-muted-foreground/20 rounded" />
              </div>
            ))}
          </div>

          {/* Abilities */}
          <div>
            <div className="h-4 w-20 bg-muted-foreground/20 rounded mb-2" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="h-6 w-24 bg-muted-foreground/20 rounded-full"
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <div className="h-4 w-24 bg-muted-foreground/20 rounded mb-3" />
            <div className="space-y-2.5">
              {[35, 45, 55, 40, 50, 60].map((width, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-16 bg-muted-foreground/20 rounded" />
                    <div className="h-3 w-8 bg-muted-foreground/20 rounded" />
                  </div>
                  <div className="h-2 w-full bg-muted-foreground/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-muted-foreground/20 rounded-full"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function PokemonCard({ pokemon, className }: PokemonCardProps) {
  const primaryType = pokemon.types[0]?.type.name || "unknown";
  const primaryTypeColor = TYPE_COLORS[primaryType] || TYPE_COLORS.unknown;
  const primaryTextColor =
    TYPE_TEXT_COLORS[primaryType] || TYPE_TEXT_COLORS.unknown;

  const pokemonImage =
    pokemon.sprites.other["official-artwork"]?.front_default ||
    pokemon.sprites.front_default ||
    "";

  const totalStats = pokemon.stats.reduce(
    (sum, stat) => sum + stat.base_stat,
    0
  );

  return (
    <Card className={cn("w-full max-w-2xl overflow-hidden", className)}>
      <CardHeader
        className={cn(
          "relative overflow-hidden border-b-0 pb-0",
          primaryTypeColor
        )}
      >
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <CardTitle className={cn("text-2xl font-bold", primaryTextColor)}>
              {capitalize(pokemon.name)}
            </CardTitle>
            <CardDescription className={cn(primaryTextColor, "opacity-90")}>
              #{String(pokemon.id).padStart(4, "0")}
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {pokemon.types.map((type) => {
              const typeName = type.type.name;
              const bgColor = TYPE_COLORS[typeName] || TYPE_COLORS.unknown;
              const textColor =
                TYPE_TEXT_COLORS[typeName] || TYPE_TEXT_COLORS.unknown;
              return (
                <Badge
                  key={type.slot}
                  className={cn("border-0 font-semibold", bgColor, textColor)}
                >
                  {capitalize(typeName)}
                </Badge>
              );
            })}
          </div>
        </div>
        {pokemonImage && (
          <div className="relative -mb-8 mt-4 flex justify-center">
            <div className="relative size-48">
              <Image
                src={pokemonImage}
                alt={pokemon.name}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-10">
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground font-medium">Height</div>
              <div className="text-foreground mt-0.5">
                {(pokemon.height / 10).toFixed(1)} m
              </div>
            </div>
            <div>
              <div className="text-muted-foreground font-medium">Weight</div>
              <div className="text-foreground mt-0.5">
                {(pokemon.weight / 10).toFixed(1)} kg
              </div>
            </div>
            <div>
              <div className="text-muted-foreground font-medium">
                Base Experience
              </div>
              <div className="text-foreground mt-0.5">
                {pokemon.base_experience}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground font-medium">
                Total Stats
              </div>
              <div className="text-foreground mt-0.5">{totalStats}</div>
            </div>
          </div>

          {/* Abilities */}
          {pokemon.abilities.length > 0 && (
            <div>
              <h3 className="text-muted-foreground mb-2 text-sm font-semibold uppercase tracking-wide">
                Abilities
              </h3>
              <div className="flex flex-wrap gap-2">
                {pokemon.abilities.map((ability, index) => (
                  <Badge key={index} variant="outline" className="font-normal">
                    {capitalize(ability.ability.name)}
                    {ability.is_hidden && (
                      <span className="text-muted-foreground ml-1 text-xs">
                        (Hidden)
                      </span>
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Stats */}
          {pokemon.stats.length > 0 && (
            <div>
              <h3 className="text-muted-foreground mb-3 text-sm font-semibold uppercase tracking-wide">
                Base Stats
              </h3>
              <div className="space-y-2.5">
                {pokemon.stats.map((stat) => {
                  const statName = stat.stat.name.replace("special-", "sp-");
                  const maxStat = 255;
                  const percentage = (stat.base_stat / maxStat) * 100;
                  return (
                    <div key={stat.stat.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground font-medium">
                          {formatStatName(stat.stat.name)}
                        </span>
                        <span className="text-foreground font-semibold tabular-nums">
                          {stat.base_stat}
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
