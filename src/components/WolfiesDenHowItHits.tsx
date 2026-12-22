"use client";

import React, { useState } from "react";

interface HitProfile {
  id: string;
  name: string;
  note: string;
  intensity: number; // 1 to 6
  metrics: {
    label: string;
    score: number; // 1 to 5
    color: string;
  }[];
}

const HIT_PROFILES: HitProfile[] = [
  {
    id: "cold-brew",
    name: "WOLFI'S Cold Brew",
    note: "Dark cocoa upfront, clean espresso bite in the middle, and a lingering roasted finish.",
    intensity: 5,
    metrics: [
      { label: "Caffeine Kick", score: 5, color: "#E52B38" },
      { label: "Roast Depth", score: 5, color: "#FF4545" },
      { label: "Creaminess", score: 2, color: "#D7CDD0" },
      { label: "Sweetness", score: 1, color: "#F2C94C" },
      { label: "Aftertaste", score: 4, color: "#E52B38" },
    ],
  },
  {
    id: "iced-coffee",
    name: "WOLFI'S Iced Coffee",
    note: "Chilled espresso over ice with a balanced sweet-bitter snap that wakes you up fast.",
    intensity: 4,
    metrics: [
      { label: "Caffeine Kick", score: 4, color: "#E52B38" },
      { label: "Roast Depth", score: 4, color: "#FF4545" },
      { label: "Creaminess", score: 3, color: "#D7CDD0" },
      { label: "Sweetness", score: 3, color: "#F2C94C" },
      { label: "Aftertaste", score: 4, color: "#E52B38" },
    ],
  },
  {
    id: "mocha",
    name: "WOLFI'S Mocha",
    note: "Velvety dark chocolate meets bold espresso — rich, smooth, and dangerously easy to finish.",
    intensity: 4,
    metrics: [
      { label: "Caffeine Kick", score: 3, color: "#E52B38" },
      { label: "Roast Depth", score: 4, color: "#FF4545" },
      { label: "Creaminess", score: 4, color: "#D7CDD0" },
      { label: "Sweetness", score: 4, color: "#F2C94C" },
      { label: "Aftertaste", score: 4, color: "#E52B38" },
    ],
  },
  {
    id: "hellfire-shake",
    name: "Hellfire Shake",
    note: "Thick, indulgent dark chocolate shake with a rich cocoa punch and zero apologies.",
    intensity: 3,
    metrics: [
      { label: "Caffeine Kick", score: 2, color: "#E52B38" },
      { label: "Roast Depth", score: 3, color: "#FF4545" },
      { label: "Creaminess", score: 5, color: "#D7CDD0" },
      { label: "Sweetness", score: 5, color: "#F2C94C" },
      { label: "Aftertaste", score: 4, color: "#E52B38" },
    ],
  },
];

export function DevilsDenHowItHits() {
  const [selectedId, setSelectedId] = useState(HIT_PROFILES[0].id);
  const active = HIT_PROFILES.find((p) => p.id === selectedId) ?? HIT_PROFILES[0];

  return (
    <section
      aria-labelledby="how-it-hits-heading"
      className="border-b border-[#39262B] bg-[#0D0B0D] py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Drink Switcher Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {HIT_PROFILES.map((profile) => {
            const isActive = profile.id === active.id;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setSelectedId(profile.id)}
                className={`rounded-full px-4 py-2 font-display text-xs font-bold tracking-wide transition ${
                  isActive
                    ? "bg-[#E52B38] text-white"
                    : "border border-[#39262B] bg-[#191316] text-[#D7CDD0] hover:border-[#E52B38]/60 hover:text-white"
                }`}
              >
                {profile.name}
              </button>
            );
          })}
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Title, Note & 6-Step Intensity Meter */}
          <div className="space-y-5 lg:col-span-5">
            <h2
              id="how-it-hits-heading"
              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              How it hits.
            </h2>
            <p className="text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
              {active.note}
            </p>

            {/* 6-step Intensity Bar */}
            <div className="pt-2">
              <div className="grid grid-cols-6 gap-2">
                {[1, 2, 3, 4, 5, 6].map((level) => {
                  const isCurrent = level === active.intensity;
                  const isFilled = level <= active.intensity;
                  return (
                    <div
                      key={level}
                      className={`flex h-9 items-center justify-center rounded-md text-xs font-bold transition-all duration-300 ${
                        isCurrent
                          ? "border-2 border-white bg-[#E52B38] text-white scale-105"
                          : isFilled
                          ? "bg-[#E52B38]/65 text-transparent"
                          : "bg-[#191316] text-transparent"
                      }`}
                    >
                      {isCurrent ? level : ""}
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-[#D7CDD0]">
                <span>Just vibes</span>
                <span>Pure chaos</span>
              </div>
            </div>
          </div>

          {/* Right: 5 Segmented Flavour Bars */}
          <div className="space-y-5 lg:col-span-7">
            {active.metrics.map((m) => (
              <div key={m.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold sm:text-sm">
                  <span className="text-white">{m.label}</span>
                  <span style={{ color: m.color }}>{m.score}/5</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {[1, 2, 3, 4, 5].map((seg) => (
                    <div
                      key={seg}
                      className="h-2.5 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: seg <= m.score ? m.color : "#191316",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
