"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Share2, Check } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";

const QUESTIONS = [
  {
    id: "hunger",
    question: "HOW HUNGRY ARE YOU?",
    options: ["Slightly Hungry", "Very Hungry", "Dangerously Hungry"],
  },
  {
    id: "mood",
    question: "WHAT'S YOUR MOOD?",
    options: ["Something Spicy", "Comfort Food", "Something Crispy"],
  },
  {
    id: "personality",
    question: "WHAT'S YOUR FOOD PERSONALITY?",
    options: ["Rice Lover", "Meat Lover", "Snack Hunter"],
  },
  {
    id: "heat",
    question: "HOW ADVENTUROUS ARE YOUR TASTE BUDS?",
    options: ["Keep It Classic", "Surprise Me", "Bring The Heat"],
  },
];

function computeResult(answers: Record<string, string>) {
  const { mood, personality, heat } = answers;
  if (heat === "Bring The Heat" || mood === "Something Spicy") {
    return {
      title: "THE SPICE SEEKER",
      desc: "Bold, fearless, and always chasing that next fiery hit.",
      dish: MENU_ITEMS.find((d) => d.id === "chicken-65-biryani") ?? MENU_ITEMS[0],
    };
  }
  if (personality === "Rice Lover") {
    return {
      title: "THE BIRYANI BEAST",
      desc: "Fragrant basmati, slow-sealed dum, and zero regrets.",
      dish: MENU_ITEMS.find((d) => d.id === "chicken-dum-biryani") ?? MENU_ITEMS[0],
    };
  }
  if (mood === "Something Crispy" || personality === "Snack Hunter") {
    return {
      title: "THE CRUNCH ADDICT",
      desc: "Charred edges, crispy bites, and starters that steal the show.",
      dish: MENU_ITEMS.find((d) => d.id === "chicken-tikka") ?? MENU_ITEMS[0],
    };
  }
  return {
    title: "THE COMFORT FOOD SOUL",
    desc: "Rich, velvety gravies and timeless classics that feel like home.",
    dish: MENU_ITEMS.find((d) => d.id === "paneer-butter-masala") ?? MENU_ITEMS[0],
  };
}

export function CravingDecoder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const isDone = step >= QUESTIONS.length;
  const currentQ = QUESTIONS[step];
  const result = isDone ? computeResult(answers) : null;

  const selectOption = (opt: string) => {
    const next = { ...answers, [currentQ.id]: opt };
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const shareResult = () => {
    if (!result) return;
    const text = `I got ${result.title} on Mughal Xpress! My match: ${result.dish.name}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-[#D4AF37] bg-[#F6EFE3] p-6 shadow-sm sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F30805] sm:text-4xl">
            WHAT&apos;S YOUR CRAVING PERSONALITY?
          </h2>
          <p className="mt-2 text-sm text-[#765D5D] sm:text-base">
            Answer a few questions. We&apos;ll find your perfect match.
          </p>
        </div>

        {!isDone ? (
          <div className="mx-auto mt-8 max-w-xl">
            {/* Progress */}
            <div className="mb-4 flex items-center justify-between text-xs font-bold text-[#765D5D]">
              <span>
                Question {step + 1} of {QUESTIONS.length}
              </span>
              <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDE0CB]">
              <div
                className="h-full rounded-full bg-[#F30805] transition-all duration-300"
                style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h3 className="mt-8 text-center font-display text-2xl font-extrabold text-[#000000]">
              {currentQ.question}
            </h3>

            <div className="mt-6 grid gap-3">
              {currentQ.options.map((opt) => {
                const selected = answers[currentQ.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(opt)}
                    className={`rounded-[16px] border px-5 py-4 text-left font-display text-sm font-bold transition ${
                      selected
                        ? "border-[#F30805] bg-[#F30805] text-[#F6EFE3]"
                        : "border-[#D4AF37] bg-[#EDE0CB]/60 text-[#000000] hover:border-[#F30805]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="mt-5 text-xs font-bold text-[#765D5D] hover:text-[#F30805]"
              >
                ← Back
              </button>
            )}
          </div>
        ) : (
          result && (
            <div className="mx-auto mt-8 grid max-w-3xl items-center gap-6 rounded-[22px] bg-[#000000] p-6 text-[#F6EFE3] sm:p-8 md:grid-cols-12">
              <div className="aspect-square overflow-hidden rounded-[18px] bg-[#F6EFE3] p-3 md:col-span-5">
                <img
                  src={result.dish.image}
                  alt={result.dish.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="space-y-3 md:col-span-7">
                <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#EDE0CB] uppercase">
                  Your Craving Match
                </span>
                <h3 className="font-display text-2xl font-black sm:text-3xl">
                  {result.title}
                </h3>
                <p className="text-sm text-[#EDE0CB]/90">{result.desc}</p>
                <p className="font-display text-base font-bold text-[#F6EFE3]">
                  Recommended: {result.dish.name}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/menu/${result.dish.category}/${result.dish.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F6EFE3] px-5 py-2.5 font-display text-xs font-extrabold text-[#F30805] uppercase"
                  >
                    DISCOVER YOUR DISH <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={shareResult}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F6EFE3]/40 px-4 py-2.5 font-display text-xs font-bold text-[#F6EFE3] uppercase"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Share"}
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F6EFE3]/40 px-4 py-2.5 font-display text-xs font-bold text-[#F6EFE3] uppercase"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Retake
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
