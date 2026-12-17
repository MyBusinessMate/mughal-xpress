"use client";

import { useState, useEffect, useCallback } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { DISH_IMAGES } from "@/data/assets";

type Difficulty = "EASY" | "MEDIUM" | "HARD";

const DIFF_CONFIG: Record<Difficulty, { pairs: number; cols: string }> = {
  EASY: { pairs: 6, cols: "grid-cols-3 sm:grid-cols-4" },
  MEDIUM: { pairs: 8, cols: "grid-cols-4" },
  HARD: { pairs: 12, cols: "grid-cols-4 sm:grid-cols-6" },
};

const ALL_DISH_POOL = Object.entries(DISH_IMAGES).map(([key, src]) => ({
  key,
  src,
}));

interface CardState {
  uid: number;
  key: string;
  src: string;
  flipped: boolean;
  matched: boolean;
}

function buildDeck(pairs: number): CardState[] {
  const picked = ALL_DISH_POOL.slice(0, pairs);
  const doubled = [...picked, ...picked];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((item, idx) => ({
    uid: idx,
    key: item.key,
    src: item.src,
    flipped: false,
    matched: false,
  }));
}

export function FoodMemoryChallenge() {
  const [difficulty, setDifficulty] = useState<Difficulty>("EASY");
  const [cards, setCards] = useState<CardState[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [locked, setLocked] = useState(false);

  const resetGame = useCallback(
    (diff: Difficulty = difficulty) => {
      setCards(buildDeck(DIFF_CONFIG[diff].pairs));
      setSelected([]);
      setMoves(0);
      setSeconds(0);
      setRunning(false);
      setLocked(false);
    },
    [difficulty]
  );

  useEffect(() => {
    resetGame(difficulty);
  }, [difficulty, resetGame]);

  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const totalPairs = DIFF_CONFIG[difficulty].pairs;
  const isComplete = cards.length > 0 && matchedPairs === totalPairs;

  useEffect(() => {
    if (!running || isComplete) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running, isComplete]);

  const handleCardClick = (uid: number) => {
    if (locked || isComplete) return;
    const target = cards.find((c) => c.uid === uid);
    if (!target || target.flipped || target.matched) return;

    if (!running) setRunning(true);

    const nextCards = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setCards(nextCards);

    const nextSelected = [...selected, uid];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [aId, bId] = nextSelected;
      const a = nextCards.find((c) => c.uid === aId)!;
      const b = nextCards.find((c) => c.uid === bId)!;

      if (a.key === b.key) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === aId || c.uid === bId ? { ...c, matched: true } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 300);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === aId || c.uid === bId ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#641B2B] sm:text-4xl">
              HOW GOOD IS YOUR FOOD MEMORY?
            </h2>
            <p className="mt-1 text-sm text-[#765D5D]">
              Find the matching dishes. Prove you&apos;re a true food lover.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["EASY", "MEDIUM", "HARD"] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-bold uppercase transition ${
                  difficulty === d
                    ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                    : "border-[#DCC9B8] bg-[#F2E7D5]/60 text-[#32151D]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Game Stats */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[16px] bg-[#F2E7D5]/70 px-4 py-3 text-xs font-bold text-[#32151D]">
          <div className="flex flex-wrap gap-5">
            <span>Moves: {moves}</span>
            <span>Time: {seconds}s</span>
            <span>
              Matched: {matchedPairs} / {totalPairs}
            </span>
          </div>
          <button
            type="button"
            onClick={() => resetGame(difficulty)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#641B2B] px-4 py-1.5 font-display text-[11px] font-bold text-[#FFF9F0] uppercase"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
        </div>

        {isComplete ? (
          <div className="mt-8 rounded-[22px] bg-[#3D101C] p-8 text-center text-[#FFF9F0]">
            <Trophy className="mx-auto h-10 w-10 text-[#D4AF37]" />
            <h3 className="mt-3 font-display text-2xl font-black sm:text-3xl">
              YOU&apos;VE GOT A CRAVING MEMORY!
            </h3>
            <p className="mt-2 text-sm text-[#F2E7D5]">
              Completed {difficulty} in {moves} moves and {seconds} seconds.
            </p>
            <button
              type="button"
              onClick={() => resetGame(difficulty)}
              className="mt-5 rounded-full bg-[#FFF9F0] px-6 py-2.5 font-display text-xs font-extrabold text-[#641B2B] uppercase"
            >
              Play Again
            </button>
          </div>
        ) : (
          <div className={`mt-6 grid gap-3 ${DIFF_CONFIG[difficulty].cols}`}>
            {cards.map((card) => {
              const revealed = card.flipped || card.matched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardClick(card.uid)}
                  aria-label={revealed ? card.key : "Hidden dish card"}
                  className={`relative aspect-square overflow-hidden rounded-[14px] border-2 transition-all duration-300 ${
                    card.matched
                      ? "border-emerald-700 bg-[#FFF9F0]"
                      : revealed
                        ? "border-[#641B2B] bg-[#FFF9F0]"
                        : "border-[#D4AF37]/40 bg-[#3D101C] hover:border-[#D4AF37]"
                  }`}
                >
                  {revealed ? (
                    <img
                      src={card.src}
                      alt={card.key}
                      className="h-full w-full object-contain p-1.5"
                    />
                  ) : (
                    /* Custom Coded Mughal Xpress Card Back */
                    <div className="flex h-full w-full flex-col items-center justify-center p-2">
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-[10px] border border-[#D4AF37]/45">
                        <span className="font-display text-sm font-black text-[#D4AF37]">
                          MX
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
