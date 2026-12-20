"use client";

import { useState } from "react";
import GameCard from "@/components/GameCard";
import type { Game } from "@/lib/games";

const PAGE_SIZE = 6;

export default function LatestGames({ games }: { games: Game[] }) {
  const [shown, setShown] = useState(PAGE_SIZE);
  const visible = games.slice(0, shown);
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6 xl:grid-cols-8">
        {visible.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
      {shown < games.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShown((v) => v + PAGE_SIZE)}
            className="min-h-11 rounded-lg border border-line bg-surface px-6 font-bold hover:bg-surface2"
          >
            Xem thêm game ({games.length - shown} game nữa)
          </button>
        </div>
      )}
    </div>
  );
}
