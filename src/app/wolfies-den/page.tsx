"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Flame, Music, Sparkles } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { WolfiesDenVideoHero } from "@/components/WolfiesDenVideoHero";
import { DevilsDenHeroCarousel } from "@/components/WolfiesDenHeroCarousel";
import { WolfiesDenGallery } from "@/components/WolfiesDenGallery";
import { EditorialMenuSection } from "@/components/wolf/EditorialMenuSection";
import { WolfClawMark, WolfDivider, WolfSparkStar } from "@/components/wolf/WolfBrandElements";
import { CakeSlice, Calendar, Coffee, Dumbbell, Mic2, UtensilsCrossed, Zap } from "lucide-react";
import { ScallopedDivider, StarburstBadge } from "@/components/CreativeAccents";
import { SECTION_IMAGES, DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import {
  WOLFIES_EXPERIENCE_PILLARS,
  getUpcomingEvents,
} from "@/data/wolfies-events";
import {
  CONFESSION_MOODS,
  DEVILS_DEN_CATEGORIES,
  DEVILS_DEN_DRINKS,
} from "@/data/wolfies-den";

export default function DevilsDenPage() {
  const [selectedMood, setSelectedMood] = useState<string>(CONFESSION_MOODS[0].id);
  const [dialIdx, setDialIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setDialIdx((i) => (i + 1) % 3), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const moodTimer = setInterval(() => {
      setSelectedMood((prev) => {
        const idx = CONFESSION_MOODS.findIndex((m) => m.id === prev);
        return CONFESSION_MOODS[(idx + 1) % CONFESSION_MOODS.length].id;
      });
    }, 4000);
    return () => clearInterval(moodTimer);
  }, []);

  const DIAL_DRINKS = [
    {
      name: "Iced WOLFI'S Brew",
      tag: "ICED & BOLD",
      img: DEVILS_DEN_HERO_IMAGES.icedCoffee,
    },
    {
      name: "Hellfire Chocolate Shake",
      tag: "THICK & SWEET",
      img: DEVILS_DEN_HERO_IMAGES.hellfireShake,
    },
    {
      name: "WOLFI'S Cold Brew",
      tag: "PURE CAFFEINE",
      img: DEVILS_DEN_HERO_IMAGES.coldBrew,
    },
  ];

  const matchingDrinks = DEVILS_DEN_DRINKS.filter((d) =>
    d.moodTags.includes(selectedMood)
  );

  return (
    <div className="wolf-theme min-h-screen bg-black text-white selection:bg-[#8B0000] selection:text-white">
      <DevilsDenNavbar />

      <main>
        {/* SECTION 01: NEW CINEMATIC VIDEO HERO */}
        <WolfiesDenVideoHero />

        {/* SECTION 02: EXISTING HERO CAROUSEL (kept as second section) */}
        <DevilsDenHeroCarousel />

        {/* SECTION 03: BRAND INTRODUCTION & ROOFTOP ATMOSPHERE */}
        <section
          id="brand-intro"
          className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#8B0000]" />
                <span className="font-wolf-body text-[11px] font-bold tracking-[0.26em] text-[#808080] uppercase">
                  The Rooftop Destination
                </span>
              </div>
              <h2 className="font-wolf-display text-4xl leading-[1.05] text-white sm:text-6xl">
                More Than A Cafe.
                <span className="mt-1 block text-[#8B0000]">A Rooftop Culture.</span>
              </h2>
              <p className="max-w-xl font-wolf-body text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
                Wolfi&apos;s Den is built for slow pours, late-night dining, live music,
                open mic nights, themed evenings, and creative gatherings—all under the
                open sky.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/wolfies-den/events"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
                >
                  Upcoming Events <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact#book-table"
                  className="inline-flex items-center rounded-full border border-[#262626] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-[#D7CDD0] uppercase transition hover:border-white hover:text-white"
                >
                  Book a Table
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#262626] bg-[#0D0B0D]">
                <img
                  src={SECTION_IMAGES.restaurantAtmosphere}
                  alt="WOLFI'S Den rooftop ambience and seating"
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-72"
                />
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#262626] bg-[#0D0B0D] sm:mt-10">
                <img
                  src={SECTION_IMAGES.foodPlatter}
                  alt="Evening plates and rooftop hospitality at WOLFI'S Den"
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-72"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: THE WOLF'S FAVOURITES */}
        <section id="wolf-favourites" className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-wolf-display text-3xl text-white sm:text-5xl">
                Not Every Drink Makes The Pack.
              </h2>
              <p className="mt-2 text-sm text-[#808080]">These earned their place.</p>
            </div>
            <Link
              href="/wolfies-den/menu"
              className="font-wolf-body text-xs font-bold tracking-widest text-[#8B0000] uppercase hover:text-white"
            >
              View Full Menu →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <Link
              href="/wolfies-den/menu"
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#262626] bg-[#0D0B0D] p-8 lg:col-span-6"
            >
              <span className="font-wolf-accent text-sm tracking-widest text-[#8B0000] uppercase">
                01 · Signature
              </span>
              <div className="my-6 flex h-64 items-center justify-center">
                <img
                  src={DEVILS_DEN_HERO_IMAGES.coldBrew}
                  alt="WOLFI'S Cold Brew"
                  width={220}
                  height={280}
                  decoding="async"
                  className="block h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-wolf-accent text-3xl text-white">Devil&apos;s Cold Brew</h3>
                  <p className="mt-1 text-xs text-[#808080]">Slow-steeped &amp; dangerously smooth.</p>
                </div>
                <ArrowRight className="h-5 w-5 text-[#8B0000]" />
              </div>
            </Link>
            <div className="grid gap-6 lg:col-span-6">
              {[
                { num: "02", name: "Hellfire Chocolate Shake", desc: "Thick, dark & unapologetic.", img: DEVILS_DEN_HERO_IMAGES.hellfireShake },
                { num: "03", name: "Sinful Strawberry Frappe", desc: "Sweet chaos in a tall glass.", img: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry },
              ].map((item) => (
                <Link
                  key={item.num}
                  href="/wolfies-den/menu"
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-[#262626] bg-[#0D0B0D] p-6 transition hover:border-[#8B0000]"
                >
                  <div>
                    <span className="font-wolf-accent text-xs tracking-widest text-[#8B0000]">
                      {item.num}
                    </span>
                    <h3 className="mt-1 font-wolf-accent text-2xl text-white">{item.name}</h3>
                    <p className="mt-1 text-xs text-[#808080]">{item.desc}</p>
                  </div>
                  <img
                    src={item.img}
                    alt={item.name}
                    width={96}
                    height={130}
                    decoding="async"
                    className="block h-28 w-20 shrink-0 object-contain transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* INSPIRATION SECTION: STICKER PILL COLLAGE */}
        <section className="bg-[#000000] py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-wolf-display text-4xl leading-tight text-white sm:text-5xl">
                Built For <span className="text-[#8B0000]">Late Nights.</span>
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#808080] sm:text-base">
                Every cup is tuned for bold flavour, sharp focus, and zero compromises. Pick your vibe and pour it cold.
              </p>
              <Link
                href="/wolfies-den/menu"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-black uppercase transition hover:bg-[#8B0000] hover:text-white"
              >
                Explore Drinks <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-7 lg:justify-end">
              {[
                { label: "Cold Brew", cls: "bg-[#8B0000] text-white -rotate-3" },
                { label: "Double Shot", cls: "bg-white text-black rotate-2" },
                { label: "Thick Shakes", cls: "bg-[#191316] text-white border border-[#8B0000] -rotate-1" },
                { label: "Iced & Bold", cls: "bg-white text-black -rotate-2" },
                { label: "Dark Roast", cls: "bg-[#8B0000] text-white rotate-3" },
                { label: "Zero Apologies", cls: "bg-[#191316] text-[#D7CDD0] border border-[#262626] rotate-1" },
                { label: "Midnight Pours", cls: "bg-white text-black rotate-2" },
                { label: "Pure Chaos", cls: "bg-[#8B0000] text-white -rotate-2" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  className={`inline-block rounded-full px-5 py-2.5 font-wolf-body text-xs font-extrabold tracking-wider uppercase shadow-lg transition-transform duration-200 hover:scale-105 ${pill.cls}`}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* TWO-WAY CROSSING X-STYLE INFINITE MARQUEE STRIP */}
        <div
          className="relative h-32 w-full overflow-hidden sm:h-44"
          aria-hidden="true"
        >
          {/* Back black strip angled up-right, travelling left */}
          <div className="absolute top-1/2 left-[-6%] flex w-[112%] -translate-y-1/2 -rotate-[4deg] overflow-hidden border-y border-[#8B0000] bg-[#000000] py-2.5 text-white shadow-lg sm:py-3">
            <div className="wolf-marquee-left flex shrink-0 items-center gap-8 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div
                  key={`top-dup-${dup}`}
                  className="flex shrink-0 items-center gap-8 pr-8"
                >
                  {[
                    "CAFFEINE IS OUR LOVE LANGUAGE",
                    "ICED. SHAKEN. DANGEROUS.",
                    "ENTER THIRSTY. LEAVE DANGEROUS.",
                    "NO SLEEP. JUST ESPRESSO.",
                    "GOOD PEOPLE. BAD COFFEE DECISIONS.",
                  ].map((txt) => (
                    <span
                      key={`top-${dup}-${txt}`}
                      className="inline-flex items-center gap-8 font-wolf-body text-xs font-extrabold tracking-[0.18em] uppercase sm:text-sm"
                    >
                      <span>{txt}</span>
                      <span className="text-[#8B0000]">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Front deep-red strip angled down-right, travelling right */}
          <div className="absolute top-1/2 left-[-6%] z-10 flex w-[112%] -translate-y-1/2 rotate-[4deg] overflow-hidden border-y border-black bg-[#8B0000] py-2.5 text-white shadow-lg sm:py-3">
            <div className="wolf-marquee-right flex shrink-0 items-center gap-8 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div
                  key={`bot-dup-${dup}`}
                  className="flex shrink-0 items-center gap-8 pr-8"
                >
                  {[
                    "NO SLEEP. JUST ESPRESSO.",
                    "COLD BREW. DARK ROAST. THICK SHAKES.",
                    "ICED. SHAKEN. DANGEROUS.",
                    "BUILT FOR LATE NIGHTS.",
                    "CAFFEINE IS OUR LOVE LANGUAGE",
                  ].map((txt) => (
                    <span
                      key={`bot-${dup}-${txt}`}
                      className="inline-flex items-center gap-8 font-wolf-body text-xs font-extrabold tracking-[0.18em] uppercase sm:text-sm"
                    >
                      <span>{txt}</span>
                      <span className="text-black">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <style jsx>{`
            .wolf-marquee-left {
              animation: wolf-marquee-left 42s linear infinite;
            }
            .wolf-marquee-right {
              animation: wolf-marquee-right 46s linear infinite;
            }
            @keyframes wolf-marquee-left {
              0% {
                transform: translate3d(0%, 0, 0);
              }
              100% {
                transform: translate3d(-50%, 0, 0);
              }
            }
            @keyframes wolf-marquee-right {
              0% {
                transform: translate3d(-50%, 0, 0);
              }
              100% {
                transform: translate3d(0%, 0, 0);
              }
            }
            @media (prefers-reduced-motion: reduce) {
              .wolf-marquee-left,
              .wolf-marquee-right {
                animation: none;
              }
            }
          `}</style>
        </div>

        {/* EDITORIAL 4-DISH MENU SECTION (Japanese Menu Inspired) */}
        <EditorialMenuSection />

        {/* 8.4 CONFESSION BOOTH */}
        <section className="wolf-glow-crimson mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
          {/* Headline */}
          <h2 className="font-wolf-accent text-4xl leading-none tracking-tight text-white sm:text-6xl">
            What&apos;s Your{" "}
            <span className="relative inline-block text-[#8B0000]">
              Caffeine Sin?
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#8B0000]/80"
              />
            </span>
          </h2>

          {/* 5 Notched Ticket Mood Buttons */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CONFESSION_MOODS.map((mood) => {
              const active = selectedMood === mood.id;
              const MoodIcon =
                mood.id === "focus"
                  ? Coffee
                  : mood.id === "low-energy"
                  ? Zap
                  : mood.id === "treat"
                  ? UtensilsCrossed
                  : mood.id === "extra-push"
                  ? Dumbbell
                  : CakeSlice;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setSelectedMood(mood.id)}
                  style={{
                    clipPath:
                      "polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)",
                  }}
                  className={`group flex flex-col items-center justify-center gap-2 border px-4 py-5 text-center transition ${
                    active
                      ? "border-[#D7CDD0]/70 bg-[#8B0000] text-white shadow-[0_0_24px_rgba(139,0,0,0.45)]"
                      : "border-[#3A3A3A] bg-black text-[#D7CDD0] hover:border-[#8B0000] hover:text-white"
                  }`}
                >
                  <MoodIcon
                    className={`h-5 w-5 ${active ? "text-white" : "text-[#D7CDD0] group-hover:text-[#8B0000]"}`}
                  />
                  <span className="font-wolf-body text-[10px] leading-snug font-extrabold tracking-[0.14em] uppercase sm:text-[11px]">
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Notched Result Plaque */}
          <div
            style={{
              clipPath:
                "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",
            }}
            className="mt-8 border border-[#3A3A3A] bg-[#080808] p-6 sm:p-8"
          >
            {matchingDrinks.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-3">
                {matchingDrinks.map((drink) => (
                  <Link
                    key={drink.id}
                    href={`/drinks/${drink.slug}`}
                    className="border border-[#262626] bg-black p-4 transition hover:border-[#8B0000]"
                  >
                    <p className="font-wolf-accent text-xl text-white">{drink.name}</p>
                  </Link>
                ))}
              </div>
            ) : (
              (() => {
                const MOOD_FALLBACKS: Record<
                  string,
                  { name: string; note: string; image: string; tag: string; serve: string; craft: string }
                > = {
                  focus: {
                    name: "WOLFI'S Cold Brew",
                    note: "Slow-steeped, dark-roasted, and built to lock you in.",
                    image: DEVILS_DEN_HERO_IMAGES.coldBrew,
                    tag: "HIGH CAFFEINE",
                    serve: "Over Ice",
                    craft: "Fresh Pour",
                  },
                  "low-energy": {
                    name: "WOLFI'S Iced Coffee",
                    note: "Chilled espresso with a sharp, clean kick over ice.",
                    image: DEVILS_DEN_HERO_IMAGES.icedCoffee,
                    tag: "INSTANT WAKEUP",
                    serve: "Over Ice",
                    craft: "Shaken Cold",
                  },
                  treat: {
                    name: "Hellfire Chocolate Shake",
                    note: "Thick, dark cocoa indulgence with zero apologies.",
                    image: DEVILS_DEN_HERO_IMAGES.hellfireShake,
                    tag: "PURE INDULGENCE",
                    serve: "Thick & Cold",
                    craft: "Hand Blended",
                  },
                  "extra-push": {
                    name: "WOLFI'S Mocha",
                    note: "Bold espresso meets velvety dark chocolate.",
                    image: DEVILS_DEN_HERO_IMAGES.mocha,
                    tag: "SMOOTH KICK",
                    serve: "Chilled",
                    craft: "Double Shot",
                  },
                  sweet: {
                    name: "Sinful Strawberry Frappe",
                    note: "Sweet, creamy chaos in a tall chilled glass.",
                    image: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry,
                    tag: "SWEET CRAVING",
                    serve: "Ice Cold",
                    craft: "Whipped Top",
                  },
                };
                const rec = MOOD_FALLBACKS[selectedMood] ?? MOOD_FALLBACKS.focus;
                return (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedMood}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
                    >
                    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                      <div className="h-36 w-24 shrink-0 sm:h-44 sm:w-28">
                        <img
                          src={rec.image}
                          alt={rec.name}
                          width={112}
                          height={176}
                          decoding="async"
                          className="block h-full w-full object-contain drop-shadow-[0_18px_30px_rgba(139,0,0,0.35)]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="font-wolf-body text-[10px] font-extrabold tracking-[0.22em] text-[#8B0000] uppercase">
                            {rec.tag}
                          </span>
                          <span aria-hidden="true" className="h-px w-10 bg-[#8B0000]/60" />
                        </div>
                        <h3 className="mt-1.5 font-wolf-accent text-3xl text-white sm:text-4xl">
                          {rec.name}
                        </h3>
                        <p className="mt-2 max-w-md font-wolf-body text-xs leading-relaxed text-[#D7CDD0] sm:text-sm">
                          {rec.note}
                        </p>
                        <Link
                          href="/drinks"
                          style={{
                            clipPath:
                              "polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%)",
                          }}
                          className="mt-5 inline-flex items-center gap-2 bg-[#8B0000] px-6 py-2.5 font-wolf-body text-[11px] font-extrabold tracking-[0.18em] text-white uppercase transition hover:bg-white hover:text-black"
                        >
                          Explore Drink <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Center Crimson Star Divider + Right Tasting Notes */}
                    <div className="flex items-center gap-6 border-t border-[#262626] pt-5 lg:border-t-0 lg:pt-0">
                      <div className="hidden flex-col items-center gap-2 lg:flex">
                        <span aria-hidden="true" className="h-10 w-px bg-[#8B0000]/50" />
                        <WolfSparkStar className="h-5 w-5" color="#8B0000" />
                        <span aria-hidden="true" className="h-10 w-px bg-[#8B0000]/50" />
                      </div>
                      <div className="grid grid-cols-2 gap-6 sm:gap-8">
                        <div className="flex flex-col items-center text-center">
                          <Sparkles className="h-5 w-5 text-[#D7CDD0]" />
                          <span className="mt-2 font-wolf-body text-[10px] font-extrabold tracking-[0.2em] text-[#8B0000] uppercase">
                            Serve
                          </span>
                          <span className="mt-0.5 font-wolf-accent text-lg text-white">
                            {rec.serve}
                          </span>
                        </div>
                        <div className="flex flex-col items-center border-l border-[#262626] pl-6 text-center sm:pl-8">
                          <Flame className="h-5 w-5 text-[#D7CDD0]" />
                          <span className="mt-2 font-wolf-body text-[10px] font-extrabold tracking-[0.2em] text-[#8B0000] uppercase">
                            Craft
                          </span>
                          <span className="mt-0.5 font-wolf-accent text-lg text-white">
                            {rec.craft}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
                );
              })()
            )}
          </div>
        </section>

        {/* SCALLOPED CREAM BAND — EXPLORE OUR SINS (Starburst Badges) */}
        <ScallopedDivider topColor="#000000" bottomColor="#FFF9F0" />
        <section className="bg-[#FFF9F0] py-14 text-[#32151D]">
          <div className="mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-wolf-accent text-4xl tracking-tight text-black uppercase sm:text-5xl">
              Explore Our Sins
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                {
                  slug: "desserts",
                  label: "DESSERTS",
                  image: "/images/wd-menu-images/classic-italian-tiramisu.png",
                  bgColor: "#8B0000",
                },
                {
                  slug: "coffee",
                  label: "COFFEE",
                  image: DEVILS_DEN_HERO_IMAGES.coldBrew,
                  bgColor: "#141010",
                },
                {
                  slug: "burgers",
                  label: "PIZZA & BURGERS",
                  image: "/images/wd-menu-images/double-crispy-chicken-cheese-burger.png",
                  bgColor: "#8B0000",
                },
                {
                  slug: "pasta",
                  label: "ITALIAN",
                  image: "/images/wd-menu-images/spaghetti-in-tomato-basil-sauce.png",
                  bgColor: "#000000",
                },
              ].map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/drinks/${cat.slug}`}
                  className="flex justify-center transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <StarburstBadge
                    image={cat.image}
                    label={cat.label}
                    bgColor={cat.bgColor}
                    variant="scratch"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ScallopedDivider topColor="#FFF9F0" bottomColor="#000000" />

        {/* INTERACTIVE TASTING SPOTLIGHT (hidden for now)
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                <span className="font-wolf-body text-2xl font-bold text-[#FF4545]">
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
                            className={`font-wolf-accent text-sm font-black ${
                              active ? "text-[#E52B38]" : "text-[#D7CDD0]/40"
                            }`}
                          >
                            0{i + 1}
                          </span>
                          <div>
                            <div className="font-wolf-accent text-lg font-extrabold">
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
        */}

        {/* THE RED ROOM (hidden for now)
        <section className="bg-[#300B15]/60 py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="font-wolf-body text-2xl font-bold text-[#FF4545]">
                  signature pours
                </span>
                <h2 className="font-wolf-accent text-3xl font-extrabold sm:text-4xl">
                  The Red Room.
                </h2>
              </div>
              <Link
                href="/wolfies-den/menu"
                className="font-wolf-accent text-xs font-extrabold tracking-wider text-[#FF4545] uppercase hover:underline"
              >
                Full Drinks Menu →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Iced WOLFI'S Brew",
                  tag: "COLD & BOLD",
                  img: DEVILS_DEN_HERO_IMAGES.icedCoffee,
                },
                {
                  title: "Hellfire Chocolate Shake",
                  tag: "THICK & SWEET",
                  img: DEVILS_DEN_HERO_IMAGES.hellfireShake,
                },
                {
                  title: "WOLFI'S Cold Brew",
                  tag: "PURE CAFFEINE",
                  img: DEVILS_DEN_HERO_IMAGES.coldBrew,
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  href="/wolfies-den/menu"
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
                  <span className="mt-4 block font-wolf-accent text-[10px] font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
                    {card.tag}
                  </span>
                  <h3 className="mt-1 font-wolf-accent text-lg font-extrabold">{card.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
        */}

        {/* WHY PEOPLE LOVE WOLFI'S DEN (commented out — superseded by rooftop experience & events sections)
        <section className="mx-auto max-w-[1320px] px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-wolf-accent text-3xl font-black tracking-tight uppercase sm:text-4xl">
            WHY PEOPLE LOVE Wolfi&apos;s Den
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#D7CDD0] sm:text-base">
            Whether you&apos;re chasing a late-night focus boost or just here for a sweet treat,
            there&apos;s a pour for that.
          </p>

          <div className="relative mx-auto mt-12 flex max-w-xl items-center justify-center py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 rounded-full border border-dashed border-[#E52B38]/60 sm:h-96 sm:w-96"
            />
            <div className="relative z-10 h-60 w-44 rotate-12 sm:h-72 sm:w-52 lg:h-80 lg:w-60">
              <img
                src={DEVILS_DEN_HERO_IMAGES.icedCoffee}
                alt="WOLFI'S DEN Iced Coffee"
                loading="lazy"
                className="h-full w-full object-contain drop-shadow-[0_24px_36px_rgba(229,43,56,0.28)]"
              />
            </div>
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
              href="/wolfies-den/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-8 py-3.5 font-wolf-accent text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
            >
              EXPLORE DRINKS <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="font-wolf-accent text-sm font-extrabold tracking-wider text-[#D7CDD0]">
              #StayDangerous
            </span>
          </div>
        </section>
        */}

        {/* EVENTS & ENTERTAINMENT: WHAT'S HAPPENING AT THE DEN */}
        <section
          id="events"
          className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-wolf-body text-[11px] font-bold tracking-[0.26em] text-[#8B0000] uppercase">
                Music · Open Mic · Culture
              </p>
              <h2 className="mt-2 font-wolf-display text-4xl text-white sm:text-6xl">
                What&apos;s Happening at the Den
              </h2>
            </div>
            <Link
              href="/wolfies-den/events"
              className="inline-flex items-center gap-2 font-wolf-body text-xs font-extrabold tracking-widest text-[#D7CDD0] uppercase transition hover:text-[#8B0000]"
            >
              View Events Calendar <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Upcoming Events Row or Honest Announcement State */}
          {(() => {
            const upcoming = getUpcomingEvents().slice(0, 3);
            if (upcoming.length > 0) {
              return (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((event) => (
                    <Link
                      key={event.slug}
                      href={`/wolfies-den/events/${event.slug}`}
                      className="group overflow-hidden rounded-2xl border border-[#262626] bg-[#0D0B0D] transition hover:border-[#8B0000]"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={event.coverImage}
                          alt={event.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#8B0000] uppercase">
                          {event.category}
                        </span>
                        <h3 className="mt-1.5 font-wolf-accent text-2xl text-white">
                          {event.name}
                        </h3>
                        <p className="mt-2 text-xs text-[#808080]">
                          {event.date} · {event.startTime}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              );
            }
            return (
              <div
                style={{
                  clipPath:
                    "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)",
                }}
                className="relative mt-8 flex flex-col items-start justify-between gap-6 border border-[#8B0000]/70 bg-[#0A0809] p-7 shadow-[0_0_40px_rgba(139,0,0,0.16)] sm:flex-row sm:items-center sm:p-10"
              >
                {/* Crimson atmospheric glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-[#8B0000]/20 blur-3xl"
                />
                {/* Decorative corner marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#8B0000]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#8B0000]"
                />

                <div className="relative max-w-xl">
                  <div className="inline-flex items-center gap-2.5 font-wolf-body text-xs font-bold tracking-[0.2em] text-[#8B0000] uppercase">
                    <WolfSparkStar className="h-3.5 w-3.5" color="#8B0000" />
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Next Lineup Dropping Soon</span>
                  </div>
                  <h3 className="mt-2.5 font-wolf-accent text-2xl text-white sm:text-3xl">
                    Live Music, DJ Nights &amp; Open Mics Return To The Rooftop.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#808080]">
                    Check the events hub for announced dates, or get in touch to book a
                    private night, performance slot, or community meetup.
                  </p>
                </div>
                <Link
                  href="/contact#private-events"
                  style={{
                    clipPath:
                      "polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%)",
                  }}
                  className="relative inline-flex shrink-0 items-center gap-2 bg-[#8B0000] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-white uppercase transition hover:bg-white hover:text-black"
                >
                  Host With Us <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })()}

          {/* WOLFI'S Den Star & Hairline Divider */}
          <div aria-hidden="true" className="my-10 flex items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8B0000]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D7CDD0]" />
            <WolfSparkStar className="h-5 w-5" color="#8B0000" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D7CDD0]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8B0000]/70" />
          </div>

          {/* 4 Rooftop Experience Pillars: Arched Top & Notched Base Frames */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WOLFIES_EXPERIENCE_PILLARS.map((pillar, idx) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group relative flex flex-col overflow-hidden rounded-t-[120px] rounded-b-sm border border-[#2F2024] bg-[#0A0809] p-3 transition hover:border-[#8B0000] hover:shadow-[0_12px_32px_rgba(139,0,0,0.22)]"
              >
                {/* Arched Image Frame */}
                <div className="relative aspect-[4/4.2] overflow-hidden rounded-t-[110px] border border-[#39262B] bg-black">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                  />
                  {/* Number Diamond Badge */}
                  <span className="absolute bottom-3 left-1/2 flex h-7 w-7 -translate-x-1/2 rotate-45 items-center justify-center border border-[#8B0000] bg-black/90">
                    <span className="-rotate-45 font-wolf-body text-[10px] font-extrabold text-white">
                      0{idx + 1}
                    </span>
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col px-2.5 pt-5 pb-3 text-center">
                  <span className="font-wolf-body text-[10px] font-bold tracking-[0.22em] text-[#8B0000] uppercase">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1.5 font-wolf-accent text-2xl text-white">
                    {pillar.title}
                  </h3>
                  <div aria-hidden="true" className="mx-auto my-3 flex w-24 items-center gap-2">
                    <span className="h-px flex-1 bg-[#8B0000]/60" />
                    <WolfSparkStar className="h-3 w-3" color="#8B0000" />
                    <span className="h-px flex-1 bg-[#8B0000]/60" />
                  </div>
                  <p className="flex-1 text-xs leading-relaxed text-[#808080]">
                    {pillar.description}
                  </p>
                  <span className="mt-5 inline-flex items-center justify-center gap-1.5 font-wolf-body text-[11px] font-extrabold tracking-[0.16em] text-[#D7CDD0] uppercase transition group-hover:text-white">
                    {pillar.ctaLabel} <ArrowRight className="h-3 w-3 text-[#8B0000]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* THE MEMORY WALL: INSTAGRAM, EVENTS & ROOFTOP GALLERY */}
        <WolfiesDenGallery />

        {/* PRIVATE EVENTS & CELEBRATIONS */}
        <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] border border-[#262626] bg-[#0D0B0D] p-7 sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-wolf-body text-[11px] font-bold tracking-[0.24em] text-[#8B0000] uppercase">
                <Mic2 className="h-3.5 w-3.5" /> Private Bookings &amp; Celebrations
              </div>
              <h2 className="font-wolf-display text-3xl text-white sm:text-5xl">
                Book Your Experience Above The City.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
                Hosting a birthday, acoustic showcase, brand meetup, workshop, or private
                rooftop celebration? Reserve tables or enquire about a customised evening
                at Wolfi&apos;s Den.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/contact#book-table"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
              >
                Book a Table <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact#private-events"
                className="inline-flex items-center rounded-full border border-[#262626] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-wider text-[#D7CDD0] uppercase transition hover:border-white hover:text-white"
              >
                Private Event Enquiry
              </Link>
            </div>
          </div>
        </section>

        {/* KEEP THE LATE-NIGHT RITUAL (hidden for now)
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#39262B] bg-[#191316] p-6 sm:p-10">
            <div className="text-center">
              <h2 className="font-wolf-accent text-3xl font-black tracking-tight uppercase sm:text-4xl">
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
                    className="pointer-events-none absolute -top-2 right-3 font-wolf-accent text-6xl font-black text-[#E52B38]/10 transition group-hover:text-[#E52B38]/25"
                  >
                    {step.num}
                  </span>
                  <span className="relative font-wolf-accent text-xs font-black tracking-widest text-[#E52B38]">
                    STEP {step.num}
                  </span>
                  <h3 className="relative mt-2 font-wolf-accent text-base font-extrabold text-white">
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
        */}

        {/* THE AFTER-HOURS CRAVING (Bold Red Banner) */}
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] bg-[#E52B38] p-8 text-white sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="relative inline-block pb-3">
                <span className="font-wolf-accent text-6xl leading-none font-black tracking-tighter text-white sm:text-7xl">
                  100%
                </span>
                <span className="font-wolf-body absolute -bottom-1 left-2 -rotate-6 text-3xl font-bold text-[#0D0B0D] sm:text-4xl">
                  dangerous
                </span>
              </div>
              <h2 className="font-wolf-accent text-3xl font-black tracking-tight sm:text-5xl">
                STAY HYDRATED. STAY DANGEROUS.
              </h2>
              <p className="text-sm text-white/90 sm:text-base">
                Whether you need a focus boost or a late-night bite, Wolfi&apos;s Den has
                your back.
              </p>
              <Link
                href="/drinks"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D0B0D] px-6 py-3 font-wolf-accent text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#191316]"
              >
                VIEW MENU <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative flex items-center justify-center py-4 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#0D0B0D]/20 blur-2xl"
              />
              <img
                src={DEVILS_DEN_HERO_IMAGES.coldBrew}
                alt="WOLFI'S Cold Brew"
                loading="lazy"
                className="relative z-10 -mr-5 h-36 w-20 -rotate-12 object-contain drop-shadow-xl sm:h-44 sm:w-24"
              />
              <img
                src={SECTION_IMAGES.devilsDenMascot}
                alt="WOLFI'S Den Mascot"
                loading="lazy"
                className="relative z-20 h-44 w-44 rounded-full border-4 border-white object-cover shadow-2xl sm:h-52 sm:w-52"
              />
              <img
                src="/images/wd-menu-images/double-crispy-chicken-cheese-burger.png"
                alt="Double Crispy Chicken Cheese Burger"
                loading="lazy"
                className="relative z-10 -ml-6 h-32 w-32 rotate-6 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)] sm:h-40 sm:w-40"
              />
            </div>
          </div>
        </section>

        {/* 8.10 BEHIND THE BREW & PLAYLIST */}
        <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] border border-[#39262B] bg-[#300B15] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-wolf-accent text-xs font-extrabold tracking-[0.2em] text-[#FF4545] uppercase">
                <Music className="h-4 w-4" /> The Wolf&apos;s Playlist
              </span>
              <h2 className="font-wolf-accent text-3xl font-extrabold sm:text-4xl">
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
                  { src: DEVILS_DEN_HERO_IMAGES.coldBrew, alt: "WOLFI'S Cold Brew" },
                  { src: DEVILS_DEN_HERO_IMAGES.icedCoffee, alt: "WOLFI'S Iced Coffee" },
                  { src: DEVILS_DEN_HERO_IMAGES.hellfireShake, alt: "Hellfire Chocolate Shake" },
                  { src: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry, alt: "Sinful Strawberry Frappe" },
                  { src: DEVILS_DEN_HERO_IMAGES.mocha, alt: "WOLFI'S Mocha" },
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
        {/* SISTER BRAND TEASER: EXPLORE MUGHAL XPRESS */}
        <section className="relative overflow-hidden border-y border-[#D4AF37]/30 bg-black py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(243,8,5,0.16),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-8">
            {/* Category Pill Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {["BIRYANIS", "STARTERS", "CURRIES", "BREADS", "COMBOS"].map((item, idx) => (
                <div key={item} className="inline-flex items-center gap-2 sm:gap-3">
                  {idx > 0 && (
                    <span className="text-xs font-bold text-[#F30805]" aria-hidden="true">
                      »
                    </span>
                  )}
                  <Link
                    href="/menu"
                    className="rounded-full border border-[#D4AF37]/40 bg-[#0D0B0D] px-4 py-1.5 font-sans text-[10px] font-bold tracking-[0.2em] text-[#EDE0CB] uppercase transition hover:border-[#F30805] hover:text-white sm:text-[11px]"
                  >
                    {item}
                  </Link>
                </div>
              ))}
            </div>

            {/* Bold Headline + Script Overlay */}
            <div className="relative mt-8 inline-block">
              <h2 className="font-display text-5xl leading-none font-bold tracking-tight text-white uppercase sm:text-7xl lg:text-8xl">
                MUGHAL XPRESS
              </h2>
              <span className="font-mx-accent pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-3xl font-bold text-[#F30805] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
                royalty &amp; spice
              </span>
            </div>

            <p className="mx-auto mt-5 max-w-xl font-wolf-body text-xs leading-relaxed text-[#D7CDD0]/85 sm:text-sm">
              Craving authentic Hyderabadi dum biryanis, smoky kebabs, and rich curries?
              Step over to our sister kitchen, Mughal Xpress.
            </p>

            <div className="mt-7">
              <Link
                href="/mughal-xpress"
                className="inline-flex items-center gap-2 rounded-full bg-[#F30805] px-7 py-3.5 font-sans text-xs font-extrabold tracking-[0.18em] text-white uppercase transition hover:bg-[#D4AF37] hover:text-black"
              >
                Explore Mughal Xpress <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
