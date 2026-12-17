"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCw, ArrowRight } from "lucide-react";
import { MENU_ITEMS, DishItem } from "@/data/menu";

const WHEEL_CATS = [
  { id: "all", label: "All Dishes" },
  { id: "biryani", label: "Biryani" },
  { id: "starters", label: "Starters" },
  { id: "seafood", label: "Seafood" },
  { id: "vegetarian", label: "Vegetarian" },
];

const SLICE_COLORS = ["#641B2B", "#3D101C", "#8E3347", "#521422", "#7A283B", "#32151D"];

export function LetFateDecide() {
  const [cat, setCat] = useState("all");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<DishItem | null>(null);

  const pool = (
    cat === "all"
      ? MENU_ITEMS.filter((d) => d.available)
      : MENU_ITEMS.filter((d) => d.available && d.category === cat)
  ).slice(0, 6);

  const spin = () => {
    if (spinning || pool.length === 0) return;
    setSpinning(true);
    const chosenIdx = Math.floor(Math.random() * pool.length);
    const sliceAngle = 360 / pool.length;
    const extraSpins = 1440; // 4 full rotations
    const targetAngle = extraSpins + (360 - chosenIdx * sliceAngle - sliceAngle / 2);
    setRotation((prev) => prev + targetAngle);

    setTimeout(() => {
      setWinner(pool[chosenIdx]);
      setSpinning(false);
    }, 3200);
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:p-10">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#641B2B] sm:text-4xl">
            CAN&apos;T DECIDE? LET FATE DECIDE.
          </h2>
          <p className="mt-2 text-sm text-[#765D5D]">Leave the tough decisions to us.</p>

          <div className="no-scrollbar mt-6 flex justify-center gap-2 overflow-x-auto pb-2">
            {WHEEL_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                disabled={spinning}
                onClick={() => {
                  setCat(c.id);
                  setWinner(null);
                }}
                className={`shrink-0 rounded-full border px-4 py-1.5 font-display text-xs font-bold uppercase transition ${
                  cat === c.id
                    ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                    : "border-[#DCC9B8] bg-[#F2E7D5]/60 text-[#32151D]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Custom SVG Spinning Wheel */}
          <div className="relative flex flex-col items-center lg:col-span-6">
            {/* Pointer */}
            <div
              aria-hidden="true"
              className="z-20 -mb-3 h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-[#32151D]"
            />

            <div className="relative h-72 w-72 sm:h-80 sm:w-80">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full drop-shadow-xl transition-transform duration-[3200ms] ease-[cubic-bezier(0.17,0.67,0.12,0.99)]"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                {pool.map((dish, i) => {
                  const angle = 360 / pool.length;
                  const startRad = ((i * angle - 90) * Math.PI) / 180;
                  const endRad = (((i + 1) * angle - 90) * Math.PI) / 180;
                  const x1 = 100 + 96 * Math.cos(startRad);
                  const y1 = 100 + 96 * Math.sin(startRad);
                  const x2 = 100 + 96 * Math.cos(endRad);
                  const y2 = 100 + 96 * Math.sin(endRad);
                  const largeArc = angle > 180 ? 1 : 0;
                  return (
                    <path
                      key={dish.id}
                      d={`M100,100 L${x1},${y1} A96,96 0 ${largeArc},1 ${x2},${y2} Z`}
                      fill={SLICE_COLORS[i % SLICE_COLORS.length]}
                      stroke="#FFF9F0"
                      strokeWidth="2"
                    />
                  );
                })}
                <circle cx="100" cy="100" r="22" fill="#FFF9F0" stroke="#641B2B" strokeWidth="3" />
              </svg>

              <button
                type="button"
                onClick={spin}
                disabled={spinning}
                className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B2B] px-3 py-3 font-display text-[10px] font-black text-[#FFF9F0] uppercase shadow-lg transition hover:bg-[#8E3347] disabled:opacity-60"
              >
                {spinning ? "..." : "SPIN"}
              </button>
            </div>
          </div>

          {/* Result Display */}
          <div className="lg:col-span-6">
            {winner ? (
              <div className="rounded-[22px] border border-[#DCC9B8] bg-[#F2E7D5]/60 p-6 text-center sm:text-left">
                <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
                  FATE HAS SPOKEN!
                </span>
                <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
                  <img
                    src={winner.image}
                    alt={winner.name}
                    className="h-32 w-32 shrink-0 rounded-[16px] bg-[#FFF9F0] object-contain p-2 shadow"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#32151D]">
                      {winner.name}
                    </h3>
                    {winner.tagline && (
                      <p className="mt-1 text-xs text-[#765D5D]">{winner.tagline}</p>
                    )}
                    <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                      <Link
                        href={`/menu/${winner.category}/${winner.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#641B2B] px-5 py-2.5 font-display text-xs font-extrabold text-[#FFF9F0] uppercase"
                      >
                        DISCOVER DISH <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={spin}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#641B2B] px-4 py-2.5 font-display text-xs font-bold text-[#641B2B] uppercase"
                      >
                        <RotateCw className="h-3.5 w-3.5" /> Spin Again
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[22px] border border-dashed border-[#DCC9B8] bg-[#F2E7D5]/40 p-8 text-center">
                <p className="font-display text-lg font-bold text-[#32151D]">
                  Tap SPIN to let fate pick your next dish.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
