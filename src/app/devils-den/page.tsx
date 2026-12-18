"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Flame, Music, Sparkles } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/DevilsDenChrome";
import { DevilsDenHeroCarousel } from "@/components/DevilsDenHeroCarousel";
import { ScallopedDivider, StarburstBadge } from "@/components/CreativeAccents";
import { SECTION_IMAGES, DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import {
  CONFESSION_MOODS,
  DEVILS_DEN_CATEGORIES,
  DEVILS_DEN_DRINKS,
} from "@/data/devils-den";

export default function DevilsDenPage() {
  const [selectedMood, setSelectedMood] = useState<string>(CONFESSION_MOODS[0].id);
  const [dialIdx, setDialIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setDialIdx((i) => (i + 1) % 3), 3000);
    return () => clearInterval(t);
  }, []);

  const DIAL_DRINKS = [
    {
      name: "Iced Devil's Brew",
      tag: "ICED & BOLD",
      img: DEVILS_DEN_HERO_IMAGES.icedCoffee,
    },
    {
      name: "Hellfire Chocolate Shake",
      tag: "THICK & SWEET",
      img: DEVILS_DEN_HERO_IMAGES.hellfireShake,
    },
    {
      name: "Devil's Cold Brew",
      tag: "PURE CAFFEINE",
      img: DEVILS_DEN_HERO_IMAGES.coldBrew,
    },
  ];

  const matchingDrinks = DEVILS_DEN_DRINKS.filter((d) =>
    d.moodTags.includes(selectedMood)
  );

  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white selection:bg-[#E52B38] selection:text-white">
      <DevilsDenNavbar />

      <main>
        {/* 8.2 DEVIL'S DEN 3D FLOATING PRODUCT HERO */}
        <DevilsDenHeroCarousel />

        {/* TILTED RED-ON-BLACK SEGMENTED STRIP */}
        <div className="w-full -rotate-1 scale-[1.01] overflow-hidden border-y border-[#E52B38] bg-[#191316]">
          <div className="no-scrollbar mx-auto flex max-w-[1360px] items-center divide-x divide-[#39262B] overflow-x-auto">
            {[
              "CAFFEINE IS OUR LOVE LANGUAGE",
              "ICED. SHAKEN. DANGEROUS.",
              "ENTER THIRSTY. LEAVE DANGEROUS.",
              "NO SLEEP. JUST ESPRESSO.",
            ].map((txt) => (
              <span
                key={txt}
                className="shrink-0 px-6 py-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#FF4545] uppercase"
              >
                {txt}
              </span>
            ))}
          </div>
        </div>

        {/* 8.4 CONFESSION BOOTH */}
        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <span className="font-hand text-2xl font-bold text-[#E52B38]">
              the confession booth
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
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
                (() => {
                  const MOOD_FALLBACKS: Record<
                    string,
                    { name: string; note: string; image: string; tag: string }
                  > = {
                    focus: {
                      name: "Devil's Cold Brew",
                      note: "Slow-steeped, dark-roasted, and built to lock you in.",
                      image: DEVILS_DEN_HERO_IMAGES.coldBrew,
                      tag: "HIGH CAFFEINE",
                    },
                    energy: {
                      name: "Devil's Iced Coffee",
                      note: "Chilled espresso with a sharp, clean kick over ice.",
                      image: DEVILS_DEN_HERO_IMAGES.icedCoffee,
                      tag: "INSTANT WAKEUP",
                    },
                    treat: {
                      name: "Hellfire Chocolate Shake",
                      note: "Thick, dark cocoa indulgence with zero apologies.",
                      image: DEVILS_DEN_HERO_IMAGES.hellfireShake,
                      tag: "PURE INDULGENCE",
                    },
                    push: {
                      name: "Devil's Mocha",
                      note: "Bold espresso meets velvety dark chocolate.",
                      image: DEVILS_DEN_HERO_IMAGES.mocha,
                      tag: "SMOOTH KICK",
                    },
                    sweet: {
                      name: "Sinful Strawberry Frappe",
                      note: "Sweet, creamy chaos in a tall chilled glass.",
                      image: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry,
                      tag: "SWEET CRAVING",
                    },
                  };
                  const rec = MOOD_FALLBACKS[selectedMood] ?? MOOD_FALLBACKS.focus;
                  return (
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4 sm:gap-6">
                        <div className="h-28 w-20 shrink-0 sm:h-40 sm:w-28">
                          <img
                            src={rec.image}
                            alt={rec.name}
                            width={112}
                            height={160}
                            decoding="async"
                            className="block h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(229,43,56,0.28)]"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full bg-[#300B15] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#FF4545] uppercase">
                            {rec.tag}
                          </span>
                          <h3 className="mt-1.5 font-display text-lg font-extrabold text-white sm:text-2xl">
                            {rec.name}
                          </h3>
                          <p className="mt-1 max-w-md text-xs text-[#D7CDD0] sm:text-sm">
                            {rec.note}
                          </p>
                          <Link
                            href="/devils-den/menu"
                            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#E52B38] px-3.5 py-1.5 font-display text-[10px] font-bold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
                          >
                            Explore Dish <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>

                      {/* Desktop-only Tasting Notes */}
                      <div className="hidden shrink-0 gap-3 border-l border-[#39262B] pl-6 lg:grid lg:grid-cols-2">
                        <div className="rounded-xl border border-[#39262B] bg-[#191316] px-4 py-3">
                          <div className="text-[10px] font-bold tracking-wider text-[#FF4545] uppercase">
                            Serve
                          </div>
                          <div className="mt-0.5 font-display text-sm font-bold text-white">
                            Over Ice
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#39262B] bg-[#191316] px-4 py-3">
                          <div className="text-[10px] font-bold tracking-wider text-[#FF4545] uppercase">
                            Craft
                          </div>
                          <div className="mt-0.5 font-display text-sm font-bold text-white">
                            Fresh Pour
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        </section>

        {/* 8.5 PICK YOUR SIN */}
        <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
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

        {/* SCALLOPED CREAM BAND — EXPLORE OUR SINS (Starburst Badges) */}
        <ScallopedDivider topColor="#0D0B0D" bottomColor="#FFF9F0" />
        <section className="bg-[#FFF9F0] py-14 text-[#32151D]">
          <div className="mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-black tracking-tight uppercase sm:text-4xl">
              EXPLORE OUR SINS
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {DEVILS_DEN_CATEGORIES.slice(0, 4).map((cat, idx) => {
                const colors = ["#E52B38", "#300B15", "#FF4545", "#0D0B0D"];
                return (
                  <Link
                    key={cat.slug}
                    href={`/devils-den/menu/${cat.slug}`}
                    className="flex justify-center"
                  >
                    <StarburstBadge
                      image={cat.image}
                      label={cat.sinLabel}
                      bgColor={colors[idx % colors.length]}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <ScallopedDivider topColor="#FFF9F0" bottomColor="#0D0B0D" />

        {/* INTERACTIVE TASTING SPOTLIGHT */}
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Left: Numbered Drink Selector */}
              <div className="space-y-3 lg:col-span-6">
                <span className="font-hand text-2xl font-bold text-[#FF4545]">
                  house pours
                </span>
                <div className="space-y-2.5 pt-2">
                  {DIAL_DRINKS.map((drink, i) => {
                    const active = dialIdx === i;
                    return (
                      <button
                        key={drink.name}
                        type="button"
                        onClick={() => setDialIdx(i)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${
                          active
                            ? "border-[#E52B38] bg-[#300B15]/70 text-white"
                            : "border-[#39262B] bg-[#0D0B0D]/60 text-[#D7CDD0] hover:border-[#E52B38]/50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`font-display text-sm font-black ${
                              active ? "text-[#E52B38]" : "text-[#D7CDD0]/40"
                            }`}
                          >
                            0{i + 1}
                          </span>
                          <div>
                            <div className="font-display text-lg font-extrabold">
                              {drink.name}
                            </div>
                            <div className="text-[11px] font-bold tracking-widest text-[#FF4545] uppercase">
                              {drink.tag}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 transition-transform ${
                            active ? "translate-x-1 text-[#E52B38]" : "opacity-30"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Spotlight Glass */}
              <div className="relative flex items-center justify-center py-4 lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#E52B38]/20 blur-3xl lg:h-80 lg:w-80"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dialIdx}
                    initial={{ scale: 0.9, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="relative z-10 h-72 w-56 sm:h-80 sm:w-64 lg:h-96 lg:w-72"
                  >
                    <img
                      src={DIAL_DRINKS[dialIdx].img}
                      alt={DIAL_DRINKS[dialIdx].name}
                      width={256}
                      height={320}
                      decoding="async"
                      className="block h-full w-full object-contain drop-shadow-[0_25px_45px_rgba(229,43,56,0.35)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* THE RED ROOM (3-Card Dark Wine Showcase) */}
        <section className="bg-[#300B15]/60 py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="font-hand text-2xl font-bold text-[#FF4545]">
                  signature pours
                </span>
                <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                  The Red Room.
                </h2>
              </div>
              <Link
                href="/devils-den/menu"
                className="font-display text-xs font-extrabold tracking-wider text-[#FF4545] uppercase hover:underline"
              >
                Full Drinks Menu →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Iced Devil's Brew",
                  tag: "COLD & BOLD",
                  img: DEVILS_DEN_HERO_IMAGES.icedCoffee,
                },
                {
                  title: "Hellfire Chocolate Shake",
                  tag: "THICK & SWEET",
                  img: DEVILS_DEN_HERO_IMAGES.hellfireShake,
                },
                {
                  title: "Devil's Cold Brew",
                  tag: "PURE CAFFEINE",
                  img: DEVILS_DEN_HERO_IMAGES.coldBrew,
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  href="/devils-den/menu"
                  className="group relative flex flex-col items-center rounded-[24px] border border-[#39262B] bg-[#0D0B0D]/80 p-6 text-center transition hover:border-[#E52B38]"
                >
                  <div className="relative h-52 w-40 transition-transform duration-300 group-hover:-translate-y-2 lg:h-64 lg:w-48">
                    <img
                      src={card.img}
                      alt={card.title}
                      width={160}
                      height={208}
                      decoding="async"
                      className="block h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(229,43,56,0.28)]"
                    />
                  </div>
                  <span className="mt-4 block font-display text-[10px] font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
                    {card.tag}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-extrabold">{card.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHY PEOPLE LOVE DEVIL'S DEN (Radial Orbit Callout Section) */}
        <section className="mx-auto max-w-[1320px] px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-black tracking-tight uppercase sm:text-4xl">
            WHY PEOPLE LOVE DEVIL&apos;S DEN
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#D7CDD0] sm:text-base">
            Whether you&apos;re chasing a late-night focus boost or just here for a sweet treat,
            there&apos;s a pour for that.
          </p>

          <div className="relative mx-auto mt-12 flex max-w-xl items-center justify-center py-8">
            {/* Dashed Orbit Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 rounded-full border border-dashed border-[#E52B38]/60 sm:h-96 sm:w-96"
            />

            {/* Floating Center PNG Drink (No Card Border) */}
            <div className="relative z-10 h-60 w-44 rotate-12 sm:h-72 sm:w-52 lg:h-80 lg:w-60">
              <img
                src={DEVILS_DEN_HERO_IMAGES.icedCoffee}
                alt="Devil's Den Iced Coffee"
                loading="lazy"
                className="h-full w-full object-contain drop-shadow-[0_24px_36px_rgba(229,43,56,0.28)]"
              />
            </div>

            {/* 4 Orbit Checkmark Nodes */}
            {[
              { label: "Bold Espresso", pos: "top-4 left-2 sm:top-8 sm:left-6" },
              { label: "Ice-Cold Shakes", pos: "top-4 right-2 sm:top-8 sm:right-6" },
              { label: "Zero Apologies", pos: "bottom-4 left-2 sm:bottom-8 sm:left-6" },
              { label: "Crafted Fresh", pos: "bottom-4 right-2 sm:bottom-8 sm:right-6" },
            ].map((node) => (
              <div
                key={node.label}
                className={`absolute z-20 flex items-center gap-1.5 rounded-full border border-[#39262B] bg-[#191316] px-3 py-1.5 text-xs font-bold text-white shadow-lg ${node.pos}`}
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E52B38] text-[10px] font-black text-white">
                  ✓
                </span>
                <span>{node.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Link
              href="/devils-den/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-8 py-3.5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
            >
              EXPLORE DRINKS <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="font-display text-sm font-extrabold tracking-wider text-[#D7CDD0]">
              #StayDangerous
            </span>
          </div>
        </section>

        {/* KEEP THE LATE-NIGHT RITUAL (4-Step Ritual Card) */}
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <div className="text-center">
              <h2 className="font-display text-3xl font-black tracking-tight uppercase sm:text-4xl">
                KEEP THE LATE-NIGHT <span className="text-[#E52B38]">RITUAL</span>
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#D7CDD0]">
                Four steps from thirsty to dangerous.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { num: "01", title: "PICK YOUR SIN", desc: "Sweet, strong, cold, or unhinged." },
                { num: "02", title: "DOUBLE SHOT ENERGY", desc: "Bold espresso pulled fresh." },
                { num: "03", title: "ICE-COLD POUR", desc: "Shaken hard over crystal ice." },
                { num: "04", title: "STAY DANGEROUS", desc: "Caffeine is our love language." },
              ].map((step) => (
                <div
                  key={step.num}
                  className="group relative overflow-hidden rounded-[20px] border border-[#39262B] bg-[#0D0B0D] p-6 transition hover:border-[#E52B38]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 right-3 font-display text-6xl font-black text-[#E52B38]/10 transition group-hover:text-[#E52B38]/25"
                  >
                    {step.num}
                  </span>
                  <span className="relative font-display text-xs font-black tracking-widest text-[#E52B38]">
                    STEP {step.num}
                  </span>
                  <h3 className="relative mt-2 font-display text-base font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="relative mt-1.5 text-xs leading-relaxed text-[#D7CDD0]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE AFTER-HOURS CRAVING (Bold Red Banner) */}
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] bg-[#E52B38] p-8 text-white sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="relative inline-block pb-3">
                <span className="font-display text-6xl leading-none font-black tracking-tighter text-white sm:text-7xl">
                  100%
                </span>
                <span className="font-hand absolute -bottom-1 left-2 -rotate-6 text-3xl font-bold text-[#0D0B0D] sm:text-4xl">
                  dangerous
                </span>
              </div>
              <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">
                STAY HYDRATED. STAY DANGEROUS.
              </h2>
              <p className="text-sm text-white/90 sm:text-base">
                Whether you need a focus boost or a sweet midnight shake, Devil&apos;s Den has
                your back.
              </p>
              <Link
                href="/devils-den/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D0B0D] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#191316]"
              >
                VIEW DRINKS MENU <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative flex items-center justify-center py-4 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#0D0B0D]/20 blur-2xl"
              />
              <img
                src={DEVILS_DEN_HERO_IMAGES.coldBrew}
                alt="Devil's Cold Brew"
                loading="lazy"
                className="relative z-10 -mr-5 h-36 w-20 -rotate-12 object-contain drop-shadow-xl sm:h-44 sm:w-24"
              />
              <img
                src={SECTION_IMAGES.devilsDenMascot}
                alt="Devil's Den Mascot"
                loading="lazy"
                className="relative z-20 h-44 w-44 rounded-full border-4 border-white object-cover shadow-2xl sm:h-52 sm:w-52"
              />
              <img
                src={DEVILS_DEN_HERO_IMAGES.hellfireShake}
                alt="Hellfire Chocolate Shake"
                loading="lazy"
                className="relative z-10 -ml-5 h-36 w-20 rotate-12 object-contain drop-shadow-xl sm:h-44 sm:w-24"
              />
            </div>
          </div>
        </section>

        {/* 8.10 BEHIND THE BREW & PLAYLIST */}
        <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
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
            {/* 5 Transparent PNGs in a Larger Auto-Rotating Curved Arc (3s) */}
            <div className="relative flex h-56 items-end justify-center gap-2 sm:h-64 sm:gap-3 lg:col-span-5">
              {(() => {
                const BREW_DRINKS = [
                  { src: DEVILS_DEN_HERO_IMAGES.coldBrew, alt: "Devil's Cold Brew" },
                  { src: DEVILS_DEN_HERO_IMAGES.icedCoffee, alt: "Devil's Iced Coffee" },
                  { src: DEVILS_DEN_HERO_IMAGES.hellfireShake, alt: "Hellfire Chocolate Shake" },
                  { src: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry, alt: "Sinful Strawberry Frappe" },
                  { src: DEVILS_DEN_HERO_IMAGES.mocha, alt: "Devil's Mocha" },
                ];
                const slotClasses = [
                  "h-24 w-12 sm:h-32 sm:w-14 opacity-80",
                  "h-32 w-14 sm:h-40 sm:w-18 opacity-95",
                  "z-10 h-48 w-22 sm:h-60 sm:w-28 opacity-100",
                  "h-32 w-14 sm:h-40 sm:w-18 opacity-95",
                  "h-24 w-12 sm:h-32 sm:w-14 opacity-80",
                ];
                return BREW_DRINKS.map((_, slotIdx) => {
                  const item = BREW_DRINKS[(slotIdx + dialIdx) % BREW_DRINKS.length];
                  return (
                    <div
                      key={slotIdx}
                      className={`transition-all duration-500 ${slotClasses[slotIdx]}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={112}
                        height={240}
                        decoding="async"
                        className="block h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(0,0,0,0.75)]"
                      />
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
