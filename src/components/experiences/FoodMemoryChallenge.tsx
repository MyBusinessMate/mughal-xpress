"use client";

import React, { useEffect, useState, useCallback } from "react";
import { MENU_ITEMS } from "@/data/menu";

interface MemoryCard {
  id: string;
  dishId: string;
  name: string;
  image: string;
  isTarget: boolean;
}

type GamePhase = "idle" | "preview" | "playing" | "won";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FoodMemoryChallenge() {
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [previewSeconds, setPreviewSeconds] = useState(5);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [wrongCardId, setWrongCardId] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const startGame = useCallback(() => {
    const pool = shuffleArray(MENU_ITEMS.filter((d) => d.available !== false)).slice(0, 9);
    const initialCards: MemoryCard[] = pool.map((d, idx) => ({
      id: `mc-${idx}-${d.id}`,
      dishId: d.id,
      name: d.name,
      image: d.image,
      isTarget: idx < 3, // First 3 cards are shown for 5 seconds
    }));
    setCards(initialCards);
    setFoundIds([]);
    setWrongCardId(null);
    setMoves(0);
    setElapsed(0);
    setPreviewSeconds(5);
    setPhase("preview");
  }, []);

  // 5-second preview countdown -> flip & shuffle
  useEffect(() => {
    if (phase !== "preview") return;
    if (previewSeconds <= 0) {
      setCards((prev) => shuffleArray(prev));
      setPhase("playing");
      return;
    }
    const t = setTimeout(() => setPreviewSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, previewSeconds]);

  // Play timer
  useEffect(() => {
    if (phase !== "playing") return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const handleCardClick = (card: MemoryCard) => {
    if (phase !== "playing") return;
    if (foundIds.includes(card.id) || wrongCardId) return;

    setMoves((m) => m + 1);
    if (card.isTarget) {
      const nextFound = [...foundIds, card.id];
      setFoundIds(nextFound);
      if (nextFound.length === 3) {
        setPhase("won");
      }
    } else {
      setWrongCardId(card.id);
      setTimeout(() => setWrongCardId(null), 650);
    }
  };

  return (
    <section
      aria-labelledby="memory-game-heading"
      className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 text-[#32151D] sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="memory-game-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[#641B2B] sm:text-4xl"
            >
              How Good Is Your Food Memory?
            </h2>
            <p className="mt-1.5 text-sm text-[#765D5D]">
              Memorize the 3 dishes shown for 5 seconds. After they flip and shuffle across the 9 cards, find all 3!
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-[#641B2B]">
            <span>Found: {foundIds.length} / 3</span>
            <span>Moves: {moves}</span>
            <span>Time: {elapsed}s</span>
          </div>
        </div>

        {phase === "idle" && (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCC9B8] bg-[#F2E7D5]/50 py-14 text-center">
            <p className="text-sm font-medium text-[#32151D]">
              9 cards total · 3 target dishes · 5-second preview
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 rounded-full bg-[#641B2B] px-7 py-3 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347]"
            >
              Start Game
            </button>
          </div>
        )}

        {phase !== "idle" && (
          <>
            {phase === "preview" && (
              <div className="mt-5 rounded-xl bg-[#641B2B] px-4 py-2.5 text-center font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase">
                Memorize these 3 dishes — flipping &amp; shuffling in {previewSeconds}s
              </div>
            )}

            {phase === "won" && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EDF3EC] px-5 py-3 text-xs font-bold text-[#346538]">
                <span>
                  You&apos;ve got a craving memory! Found all 3 in {moves} moves ({elapsed}s).
                </span>
                <button
                  type="button"
                  onClick={startGame}
                  className="rounded-full bg-[#641B2B] px-4 py-1.5 text-[#FFF9F0]"
                >
                  Play Again
                </button>
              </div>
            )}

            {/* 3x3 Grid (9 cards total) */}
            <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3 sm:gap-4">
              {cards.map((card) => {
                const isRevealed =
                  (phase === "preview" && card.isTarget) ||
                  foundIds.includes(card.id) ||
                  wrongCardId === card.id ||
                  phase === "won";

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardClick(card)}
                    disabled={phase !== "playing" || foundIds.includes(card.id)}
                    aria-label={isRevealed ? card.name : "Hidden dish card"}
                    className={`group relative aspect-square overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                      foundIds.includes(card.id)
                        ? "border-[#346538] ring-2 ring-[#346538]/30"
                        : wrongCardId === card.id
                        ? "border-[#E52B38]"
                        : "border-[#DCC9B8] hover:border-[#641B2B]"
                    }`}
                  >
                    {isRevealed ? (
                      <div className="relative h-full w-full bg-[#FFF9F0]">
                        <img
                          src={card.image}
                          alt={card.name}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-[#32151D]/80 px-1.5 py-1 text-[10px] font-bold text-[#FFF9F0] truncate">
                          {card.name}
                        </div>
                      </div>
                    ) : (
                      /* Custom Mughal Xpress Card Back */
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#641B2B] p-2 text-[#F2E7D5]">
                        <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#C59B57]/50">
                          <span className="font-display text-sm font-extrabold tracking-widest text-[#F2E7D5]">
                            MX
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
