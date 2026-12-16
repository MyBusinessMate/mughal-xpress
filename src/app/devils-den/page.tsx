"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Music } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/DevilsDenChrome";
import { SECTION_IMAGES } from "@/data/assets";
import {
  CONFESSION_MOODS,
  DEVILS_DEN_CATEGORIES,
  DEVILS_DEN_DRINKS,
} from "@/data/devils-den";

export default function DevilsDenPage() {
  const [selectedMood, setSelectedMood] = useState<string>(CONFESSION_MOODS[0].id);

  const matchingDrinks = DEVILS_DEN_DRINKS.filter((d) =>
    d.moodTags.includes(selectedMood)
  );

  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white selection:bg-[#E52B38] selection:text-white">
      <DevilsDenNavbar />

      <main>
        {/* 8.2 DEVIL'S DEN HERO */}
        <section className="relative overflow-hidden border-b border-[#39262B] py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#39262B] bg-[#191316] px-4 py-1.5 font-display text-[11px] font-extrabold tracking-[0.2em] text-[#FF4545] uppercase">
                <Flame className="h-3.5 w-3.5" /> COFFEE. DRINKS. QUESTIONABLE DECISIONS.
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                GOOD PEOPLE. BAD COFFEE DECISIONS.
              </h1>
              <p className="max-w-lg text-base text-[#D7CDD0]">
                Bold brews, ice-cold shakes, and late-night caffeine rituals.
              </p>
              <div className="pt-2">
                <Link
                  href="/devils-den/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-7 py-3.5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
                >
                  EXPLORE THE MENU <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-[28px] border border-[#39262B] bg-[#191316]">
                <img
                  src={SECTION_IMAGES.devilsDenIcedCoffee}
                  alt="Devil's Den Iced Coffee"
                  className="h-full w-full object-cover"
                />
              </div>
              <img
                src={SECTION_IMAGES.devilsDenMascot}
                alt="Devil's Den Mascot"
                className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full border-2 border-[#E52B38] bg-[#0D0B0D] object-cover shadow-xl sm:h-28 sm:w-28"
              />
            </div>
          </div>
        </section>

        {/* 8.4 CONFESSION BOOTH */}
        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
              The Confession Booth
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              WHAT&apos;S YOUR CAFFEINE SIN?
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {CONFESSION_MOODS.map((mood) => {
                const active = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setSelectedMood(mood.id)}
                    className={`rounded-full border px-5 py-2.5 font-display text-xs font-bold tracking-wider uppercase transition ${
                      active
                        ? "border-[#E52B38] bg-[#E52B38] text-white"
                        : "border-[#39262B] bg-[#0D0B0D] text-[#D7CDD0] hover:border-[#FF4545]"
                    }`}
                  >
                    {mood.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-[16px] border border-dashed border-[#39262B] bg-[#0D0B0D] p-6">
              {matchingDrinks.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  {matchingDrinks.map((drink) => (
                    <Link
                      key={drink.id}
                      href={`/devils-den/drinks/${drink.slug}`}
                      className="rounded-[12px] border border-[#39262B] bg-[#191316] p-4"
                    >
                      <p className="font-display font-bold">{drink.name}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#D7CDD0]">
                  Drink recommendations for this mood will appear here once the Devil&apos;s Den
                  drink menu is configured.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 8.5 PICK YOUR SIN */}
        <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pick Your Sin.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DEVILS_DEN_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/devils-den/menu/${cat.slug}`}
                className="group relative overflow-hidden rounded-[22px] border border-[#39262B] bg-[#191316] p-4 transition hover:border-[#E52B38]"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[14px]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
                    {cat.sinLabel}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-extrabold">{cat.name}</h3>
                  <p className="mt-1 text-xs text-[#D7CDD0]">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 8.10 SPECIAL SECTIONS: PLAYLIST & BEHIND THE BREW */}
        <section className="mx-auto max-w-[1320px] space-y-8 px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] border border-[#39262B] bg-[#300B15] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-display text-xs font-extrabold tracking-[0.2em] text-[#FF4545] uppercase">
                <Music className="h-4 w-4" /> The Devil&apos;s Playlist
              </span>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Behind The Brew.
              </h2>
              <p className="text-sm text-[#D7CDD0] sm:text-base">
                Dark roasts, cold-foam pours, and late-night energy.
              </p>
            </div>
            <div className="aspect-[3/2] overflow-hidden rounded-[18px] lg:col-span-5">
              <img
                src={SECTION_IMAGES.devilsDenSpecialityCoffee}
                alt="Devil's Den Speciality Coffee"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
