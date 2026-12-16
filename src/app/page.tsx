"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, MapPin, Phone, Clock, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { LocationSearchBar } from "@/components/LocationSearchBar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ArrangeTheGrid } from "@/components/ArrangeTheGrid";
import { ProductCard } from "@/components/ProductCard";
import { ProductBottomSheet } from "@/components/ProductBottomSheet";
import { BuildYourFeast } from "@/components/BuildYourFeast";
import { CravingWallLightbox } from "@/components/CravingWallLightbox";
import {
  PeelSticker,
  HandDrawnArrow,
  CheckeredDivider,
  StampBadge,
  ScallopedDivider,
  ScallopedBadge,
  SegmentedStrip,
} from "@/components/CreativeAccents";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CATEGORIES, MENU_ITEMS, DishItem, getDishesByCategory } from "@/data/menu";
import { DISH_IMAGES, SECTION_IMAGES } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

const HALL_OF_CRAVINGS_IDS = [
  "chicken-65-biryani",
  "chicken-dum-biryani",
  "mutton-ghee-roast-biryani",
  "chicken-tikka",
  "apollo-fish",
];

export default function HomePage() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [quickViewDish, setQuickViewDish] = useState<DishItem | null>(null);
  const [activeCategoryPill, setActiveCategoryPill] = useState<string>("all");

  const hallDishes = MENU_ITEMS.filter((d) => HALL_OF_CRAVINGS_IDS.includes(d.id));

  const scrollToSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      {/* SECTIONS 01 & 02 — ANNOUNCEMENT STRIP & MAIN NAVIGATION */}
      <Navbar onSearchClick={scrollToSearch} />

      {/* SECTION 03 — LOCATION AND SEARCH */}
      <LocationSearchBar inputRef={searchInputRef} />

      <main>
        {/* SECTION 04 — HERO CAROUSEL */}
        <HeroCarousel />

        <SegmentedStrip
          tilted
          items={[
            "SLOW-COOKED DUM",
            "CHAR-GRILLED TIKKA",
            "HYDERABADI SPICE",
            "GOOD FOOD. GREAT MOOD.",
            "FRESHLY PREPARED",
          ]}
        />

        {/* SECTION 05 — PROMOTIONAL CAMPAIGN AREA (ARRANGE THE GRID) */}
        <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
          <ArrangeTheGrid />
        </section>

        {/* SECTION 06 — CATEGORY DISCOVERY NAVIGATION */}
        <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-2">
            <Link
              href="/menu"
              onClick={() => setActiveCategoryPill("all")}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition ${
                activeCategoryPill === "all"
                  ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                  : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/menu/${cat.slug}`}
                onClick={() => setActiveCategoryPill(cat.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 font-display text-xs font-bold tracking-wider uppercase transition ${
                  activeCategoryPill === cat.slug
                    ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                    : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.shortName}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span>{cat.shortName}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 07 — HALL OF CRAVINGS */}
        <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="relative mb-10 flex flex-col items-center text-center">
            <h2 className="text-extruded font-display text-4xl font-black tracking-tight uppercase sm:text-5xl">
              HALL OF CRAVINGS
            </h2>
            <p className="font-hand mt-1 text-2xl font-bold text-[#641B2B]">
              some dishes don&apos;t need introductions
            </p>

            {/* Playful Handwritten Callout + Arrow */}
            <div className="mt-2 hidden items-center gap-1 lg:flex lg:self-end lg:pr-12">
              <span className="font-hand -rotate-6 text-xl font-bold text-[#32151D]">
                fan favourites!
              </span>
              <HandDrawnArrow className="h-10 w-10 text-[#641B2B]" />
            </div>
          </div>

          <div className="no-scrollbar flex gap-5 overflow-x-auto pt-4 pb-4 lg:grid lg:grid-cols-3">
            {hallDishes.slice(0, 3).map((dish, idx) => (
              <div key={dish.id} className="relative w-[280px] shrink-0 lg:w-auto">
                <PeelSticker
                  label={idx === 0 ? "TOP" : idx === 1 ? "HOT" : "ICON"}
                  className=" -top-3 right-3 z-20 !absolute"
                />
                <ProductCard dish={dish} onQuickView={setQuickViewDish} />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 08 — EXPLORE THE MENU */}
        <section className="bg-[#FFF9F0]/60 py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
              Whatever You&apos;re Craving, It&apos;s Here.
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.slice(0, 8).map((cat, idx) => {
                const isBurgundy = idx % 3 === 0;
                return (
                  <Link
                    key={cat.slug}
                    href={`/menu/${cat.slug}`}
                    className={`group flex flex-col justify-between overflow-hidden rounded-[22px] border p-5 transition hover:-translate-y-0.5 ${
                      isBurgundy
                        ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                        : "border-[#DCC9B8] bg-[#F2E7D5] text-[#32151D]"
                    }`}
                  >
                    <div className="aspect-[5/4] overflow-hidden rounded-[14px]">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="font-display text-lg font-extrabold">{cat.name}</h3>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 09 — THE FOOD DISCOVERY FEED */}
        <section className="mx-auto max-w-[1320px] space-y-14 px-4 py-16 sm:px-6 lg:px-8">
          {CATEGORIES.slice(0, 4).map((cat) => {
            const items = getDishesByCategory(cat.slug).slice(0, 3);
            return (
              <div key={cat.slug}>
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#32151D] sm:text-3xl">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#765D5D]">{cat.description}</p>
                  </div>
                  <Link
                    href={`/menu/${cat.slug}`}
                    className="shrink-0 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase hover:underline"
                  >
                    View All →
                  </Link>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((dish) => (
                    <ProductCard key={dish.id} dish={dish} onQuickView={setQuickViewDish} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* SECTION 10 — SPECIAL FEATURED DISHES (50/50 Split Editorial Banners) */}
        <CheckeredDivider />
        <section className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#641B2B] p-8 text-[#FFF9F0] sm:p-14">
            <div className="space-y-4">
              <StampBadge text="SIGNATURE SPOTLIGHT" />
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                THE BIRYANI THAT MEANS BUSINESS.
              </h2>
              <p className="max-w-md text-sm text-[#F2E7D5]/90 sm:text-base">
                Chicken 65 Biryani — crispy, spicy Chicken 65 layered over aromatic Hyderabadi dum
                basmati.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/menu/biryani/chicken-65-biryani"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F0] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
              >
                Order Chicken 65 Biryani <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="aspect-[4/3] lg:aspect-auto">
            <img
              src={DISH_IMAGES.chicken65Biryani}
              alt="Chicken 65 Biryani"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        <section className="grid lg:grid-cols-2">
          <div className="order-2 aspect-[4/3] lg:order-1 lg:aspect-auto">
            <img
              src={DISH_IMAGES.apolloFish}
              alt="Apollo Fish"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="order-1 flex flex-col justify-between bg-[#3D101C] p-8 text-[#FFF9F0] sm:p-14 lg:order-2">
            <div className="space-y-4">
              <StampBadge text="COASTAL CLASSIC" />
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                SEAFOOD LOVERS, THIS ONE&apos;S YOURS.
              </h2>
              <p className="max-w-md text-sm text-[#F2E7D5]/90 sm:text-base">
                Apollo Fish — tossed with curry leaves, green chillies, and bold Hyderabadi
                masala.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/menu/seafood/apollo-fish"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F0] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#3D101C] uppercase transition hover:bg-[#F2E7D5]"
              >
                View Apollo Fish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
        <CheckeredDivider />

        {/* SECTION 11 — BUILD YOUR FEAST */}
        <SegmentedStrip
          items={["BIRYANI", "STARTERS", "SEAFOOD", "CURRIES", "CHINESE", "BREADS"]}
          className="my-6"
        />
        <BuildYourFeast />

        {/* SECTION 12 — DEVIL'S DEN TEASER (Dark Editorial + Script Overlay) */}
        <section className="overflow-hidden bg-[#0D0B0D] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            {/* Pill Flow Strip */}
            <div className="no-scrollbar mb-10 flex items-center justify-center gap-2 overflow-x-auto pb-2 text-[11px] font-bold tracking-widest text-[#D7CDD0] uppercase">
              {["COFFEE", "COLD BREW", "SHAKES", "COOLERS", "SPECIALS"].map((tag, i, arr) => (
                <span key={tag} className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full border border-[#39262B] bg-[#191316] px-4 py-1.5">
                    {tag}
                  </span>
                  {i < arr.length - 1 && <span className="text-[#E52B38]">»</span>}
                </span>
              ))}
            </div>

            {/* Giant Typography with Script Overlay */}
            <div className="relative py-4 text-center">
              <h2 className="font-display text-[clamp(3rem,11vw,8.5rem)] leading-[0.88] font-black tracking-[-0.04em] text-white uppercase select-none">
                DEVIL&apos;S DEN
              </h2>
              <span className="font-hand pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 text-4xl font-bold text-[#E52B38] drop-shadow sm:text-6xl">
                caffeine &amp; chaos
              </span>
            </div>

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  ENTER THIRSTY. LEAVE{" "}
                  <span className="relative inline-block px-2 text-[#FF4545]">
                    DANGEROUS.
                    <svg
                      viewBox="0 0 180 54"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1 h-[115%] w-[108%]"
                    >
                      <ellipse
                        cx="90"
                        cy="27"
                        rx="84"
                        ry="21"
                        stroke="#E52B38"
                        strokeWidth="2.5"
                        transform="rotate(-3 90 27)"
                      />
                    </svg>
                  </span>
                </h3>
                <p className="text-base text-[#D7CDD0]">
                  Coffee, cold drinks and a few questionable decisions.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/devils-den"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-7 py-3.5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
                  >
                    ENTER DEVIL&apos;S DEN <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <p className="pt-2 font-display text-xs font-bold tracking-[0.22em] text-[#D7CDD0]/70 uppercase">
                  CAFFEINE IS OUR LOVE LANGUAGE.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
                <div className="shape-arch aspect-[4/5] overflow-hidden border border-[#39262B] bg-[#191316]">
                  <img
                    src={SECTION_IMAGES.devilsDenIcedCoffee}
                    alt="Devil's Den Iced Coffee"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="shape-blob aspect-[4/5] overflow-hidden border border-[#39262B] bg-[#191316]">
                  <img
                    src={SECTION_IMAGES.devilsDenChocolateShake}
                    alt="Devil's Den Chocolate Shake"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="shape-arch aspect-[4/5] overflow-hidden border border-[#39262B] bg-[#191316]">
                  <img
                    src={SECTION_IMAGES.devilsDenMascot}
                    alt="Devil's Den Mascot"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 13 — THE CRAVING WALL */}
        <CravingWallLightbox />

        {/* SECTION 14 — CUSTOMER REVIEWS */}
        <section className="bg-[#FFF9F0]/60 py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
              Don&apos;t Take Our Word For It.
            </h2>
            <p className="mt-2 text-base text-[#765D5D]">
              See what the people with good taste are saying.
            </p>

            {SITE_CONFIG.reviews.length > 0 ? (
              <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2">
                {SITE_CONFIG.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="w-80 shrink-0 rounded-[16px] border border-[#DCC9B8] bg-[#FFF9F0] p-5"
                  >
                    <p className="text-sm text-[#32151D]">&ldquo;{rev.text}&rdquo;</p>
                    <p className="mt-3 font-display text-xs font-bold text-[#641B2B]">
                      {rev.author} • {rev.date}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-[22px] border border-dashed border-[#DCC9B8] bg-[#FFF9F0] p-8 text-center">
                <Sparkles className="mx-auto h-7 w-7 text-[#641B2B]" />
                <p className="mt-3 font-display text-lg font-bold text-[#32151D]">
                  Verified customer reviews will appear here.
                </p>
                <p className="mt-1 text-sm text-[#765D5D]">
                  Tried our biryani or starters? Share your experience with us.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 15 — BEHIND THE HANDI (Scalloped + Numbered Note Cards) */}
        <ScallopedDivider topColor="#F2E7D5" bottomColor="#641B2B" />
        <section className="bg-[#641B2B] py-16 text-[#FFF9F0]">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-hand text-2xl font-bold text-[#F2E7D5]">
                behind the handi
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                There&apos;s More To It Than Just A Recipe.
              </h2>
              <p className="mt-3 text-sm text-[#F2E7D5]/90 sm:text-base">
                Good food takes preparation, passion and a little madness.
              </p>
            </div>

            {/* Centre Handi with Radiating Scalloped Badges */}
            <div className="relative mx-auto mt-10 flex max-w-md items-center justify-center">
              <ScallopedBadge
                label="SLOW DUM"
                className=" -top-3 -left-2 z-20 hidden sm:inline-flex !absolute"
              />
              <ScallopedBadge
                label="BOLD SPICE"
                className=" -top-3 -right-2 z-20 hidden sm:inline-flex !absolute"
              />
              <div className="shape-blob aspect-square w-64 overflow-hidden border-4 border-[#FFF9F0] shadow-2xl sm:w-80">
                <img
                  src={SECTION_IMAGES.behindTheHandi}
                  alt="Steaming biryani handi"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* 3 Numbered Tilted Note Cards */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { num: "1", label: "THE PREPARATION", img: SECTION_IMAGES.foodPreparation, tilt: "-rotate-1" },
                { num: "2", label: "THE SPICE", img: SECTION_IMAGES.spicePreparation, tilt: "rotate-1" },
                { num: "3", label: "THE FINAL SERVE", img: SECTION_IMAGES.finalServe, tilt: "-rotate-1" },
              ].map((step) => (
                <div
                  key={step.label}
                  className={`relative rounded-[16px] bg-[#FFF9F0] p-4 text-[#32151D] shadow-xl transition hover:rotate-0 ${step.tilt}`}
                >
                  <span className="absolute -top-3 -left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3D101C] font-display text-sm font-black text-[#FFF9F0] shadow">
                    {step.num}
                  </span>
                  <img
                    src={step.img}
                    alt={step.label}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-[10px] object-cover"
                  />
                  <p className="mt-3 font-display text-sm font-extrabold tracking-wider text-[#641B2B] uppercase">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F0] px-7 py-3 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
              >
                TAKE A LOOK INSIDE <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
        <ScallopedDivider topColor="#641B2B" bottomColor="#F2E7D5" />

        {/* SECTION 16 — FOLLOW THE CRAVINGS */}
        <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#32151D] sm:text-3xl">
                Good Food Deserves Good Company.
              </h2>
            </div>
            {SITE_CONFIG.location.instagramUrl && (
              <a
                href={SITE_CONFIG.location.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase underline"
              >
                Follow on Instagram →
              </a>
            )}
          </div>
          <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto pb-2">
            {[
              SECTION_IMAGES.foodPlatter,
              SECTION_IMAGES.finalServe,
              SECTION_IMAGES.restaurantAtmosphere,
              SECTION_IMAGES.behindTheHandi,
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Mughal Xpress food moment"
                loading="lazy"
                className="aspect-[3/2] h-48 shrink-0 rounded-[16px] object-cover sm:h-56"
              />
            ))}
          </div>
        </section>

        {/* SECTION 17 — FIND YOUR XPRESS */}
        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
              Come Hungry. Leave Happy.
            </h2>
            <p className="mt-2 text-base text-[#765D5D]">
              Find us, visit us and let the food do the talking.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6">
              <div className="flex aspect-[3/2] items-center justify-center rounded-[16px] bg-[#F2E7D5] p-6 text-center">
                <div>
                  <MapPin className="mx-auto h-8 w-8 text-[#641B2B]" />
                  <p className="mt-2 font-display text-sm font-bold text-[#32151D]">
                    {SITE_CONFIG.location.address || "Location map will appear once configured."}
                  </p>
                </div>
              </div>
              {SITE_CONFIG.location.mapsUrl && (
                <a
                  href={SITE_CONFIG.location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#641B2B] px-5 py-2.5 font-display text-xs font-bold text-[#FFF9F0] uppercase"
                >
                  View Directions
                </a>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6">
              <img
                src={SECTION_IMAGES.restaurantAtmosphere}
                alt="Mughal Xpress Restaurant"
                loading="lazy"
                className="aspect-[3/2] w-full rounded-[16px] object-cover"
              />
              <div className="mt-4 space-y-2 text-sm text-[#32151D]">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#641B2B]" />
                  <span>{SITE_CONFIG.location.hours || "Opening hours not yet configured."}</span>
                </p>
                {SITE_CONFIG.location.phone && (
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#641B2B]" />
                    <span>{SITE_CONFIG.location.phone}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 18 — FINAL CTA */}
        <ScrollReveal>
          <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
            <div className="shape-ticket grid items-center gap-8 overflow-hidden bg-[#641B2B] p-8 text-[#FFF9F0] sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Still Here? Your Food Is Getting Cold.
              </h2>
              <p className="text-base text-[#F2E7D5]">Stop scrolling. Start eating.</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/menu"
                  className="rounded-full bg-[#FFF9F0] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
                >
                  EXPLORE THE MENU
                </Link>
                <Link
                  href="/saved"
                  className="rounded-full border border-[#FFF9F0] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#3D101C]"
                >
                  ORDER YOUR FAVOURITES
                </Link>
              </div>
            </div>
            <div className="shape-blob aspect-[4/3] overflow-hidden border-4 border-[#FFF9F0]/20 lg:col-span-5">
              <img
                src={DISH_IMAGES.chicken65Biryani}
                alt="Chicken 65 Biryani"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
        </ScrollReveal>
      </main>

      {/* SECTION 19 — CREATIVE FOOTER */}
      <MughalFooter />
      <MobileBottomNav />

      <ProductBottomSheet dish={quickViewDish} onClose={() => setQuickViewDish(null)} />
    </div>
  );
}
