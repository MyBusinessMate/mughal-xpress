"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Flame, MapPin, Phone, Clock, Sparkles, Heart, MessageCircle, Send, Bookmark } from "lucide-react";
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
  StarburstBadge,
} from "@/components/CreativeAccents";
import { ScrollReveal } from "@/components/ScrollReveal";
import MenuBookSection from "@/components/sections/MenuBookSection";
import { WhatsInsideYourDish } from "@/components/experiences/WhatsInsideYourDish";
import { CravingDecoder } from "@/components/experiences/CravingDecoder";
import { LetFateDecide } from "@/components/experiences/LetFateDecide";
import { FoodMemoryChallenge } from "@/components/experiences/FoodMemoryChallenge";
import { DealOfTheDay } from "@/components/experiences/DealOfTheDay";
import { RecentlyExplored } from "@/components/experiences/RecentlyExplored";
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
  const categoryRailRef = useRef<HTMLDivElement>(null);
  const mobileCategoryRailRef = useRef<HTMLDivElement>(null);
  const [quickViewDish, setQuickViewDish] = useState<DishItem | null>(null);
  const [activeCategoryPill, setActiveCategoryPill] = useState<string>("all");
  const [igIdx, setIgIdx] = useState(0);

  const IG_POSTS = [
    { label: "Feast Nights", img: SECTION_IMAGES.foodPlatter, caption: "One dish? That's not how we roll." },
    { label: "Handi Drops", img: SECTION_IMAGES.finalServe, caption: "Steaming dum biryani straight from the handi." },
    { label: "Tandoor Fire", img: SECTION_IMAGES.restaurantAtmosphere, caption: "Good food deserves good company." },
    { label: "Spice Craft", img: SECTION_IMAGES.behindTheHandi, caption: "There's more to it than just a recipe." },
  ];

  const hallDishes = MENU_ITEMS.filter((d) => HALL_OF_CRAVINGS_IDS.includes(d.id));

  const scrollToSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen bg-[#EDE0CB] text-[#000000]">
      {/* SECTIONS 01 & 02 — ANNOUNCEMENT STRIP & MAIN NAVIGATION */}
      <Navbar onSearchClick={scrollToSearch} />

      {/* SECTION 03 — LOCATION AND SEARCH */}
      {/* Hidden per request — uncomment to restore */}
      {/* <LocationSearchBar inputRef={searchInputRef} /> */}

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

        {/* SECTION 06 — CATEGORY DISCOVERY NAVIGATION */}
        <section className="mx-auto max-w-[1320px] px-4 pt-8 pb-4 sm:px-6 lg:px-8">
          {/* Desktop Header with Scroll Controls */}
          <div className="mb-5 hidden items-center justify-between lg:flex">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#000000]">
              What&apos;s on your mind?
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => categoryRailRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] text-[#000000] transition hover:border-[#F30805] hover:text-[#F30805]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => categoryRailRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] text-[#000000] transition hover:border-[#F30805] hover:text-[#F30805]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Desktop: Clean Circular Plate Rail */}
          <div
            ref={categoryRailRef}
            className="no-scrollbar hidden items-start gap-8 overflow-x-auto pb-4 lg:flex"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/menu/${cat.slug}`}
                className="group flex shrink-0 flex-col items-center text-center"
              >
                <div className="h-28 w-28 overflow-hidden rounded-full border border-[#D4AF37] bg-[#F6EFE3] shadow-xs transition-transform duration-200 group-hover:scale-105">
                  <img
                    src={cat.image}
                    alt={cat.shortName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-2.5 font-display text-sm font-bold text-[#000000] group-hover:text-[#F30805]">
                  {cat.shortName}
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile: Header + Small Back/Forth Buttons + Starburst-Backed Tiles */}
          <div className="mb-3 flex items-center justify-between lg:hidden">
            <span className="font-display text-sm font-extrabold text-[#000000]">
              Browse Categories
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => mobileCategoryRailRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] text-[#000000]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => mobileCategoryRailRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] text-[#000000]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={mobileCategoryRailRef}
            className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto pb-3 lg:hidden"
          >
            <Link
              href="/menu"
              onClick={() => setActiveCategoryPill("all")}
              className={`flex w-32 shrink-0 snap-start flex-col items-center justify-between rounded-[22px] border p-3 text-center shadow-xs transition ${
                activeCategoryPill === "all"
                  ? "border-[#F30805] bg-[#F30805] text-[#F6EFE3]"
                  : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000] hover:border-[#F30805]"
              }`}
            >
              <span className="font-display text-xs font-extrabold">All</span>
              <div className="relative my-2 flex h-16 w-16 items-center justify-center">
                <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
                  <polygon
                    points="50,2 58,15 73,8 73,23 89,23 82,37 96,45 84,56 94,69 78,73 82,88 66,85 62,98 50,88 38,98 34,85 18,88 22,73 6,69 16,56 4,45 18,37 11,23 27,23 27,8 42,15"
                    fill={activeCategoryPill === "all" ? "#F6EFE3" : "#F30805"}
                  />
                </svg>
                <img
                  src={DISH_IMAGES.chicken65Biryani}
                  alt="All dishes"
                  className="relative z-10 h-11 w-11 rounded-full border border-[#F6EFE3] object-cover"
                />
              </div>
              <span
                className={`whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[10px] leading-none font-extrabold tracking-wide uppercase ${
                  activeCategoryPill === "all"
                    ? "bg-[#F6EFE3] text-[#F30805]"
                    : "bg-[#F30805] text-[#F6EFE3]"
                }`}
              >
                FULL MENU ›
              </span>
            </Link>

            {CATEGORIES.map((cat) => {
              const catDishes = getDishesByCategory(cat.slug);
              const minPrice = catDishes.length
                ? Math.min(...catDishes.map((d) => d.price))
                : 0;
              const active = activeCategoryPill === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/menu/${cat.slug}`}
                  onClick={() => setActiveCategoryPill(cat.slug)}
                  className={`flex w-32 shrink-0 snap-start flex-col items-center justify-between rounded-[22px] border p-3 text-center shadow-xs transition ${
                    active
                      ? "border-[#F30805] bg-[#F30805] text-[#F6EFE3]"
                      : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000] hover:border-[#F30805]"
                  }`}
                >
                  <span className="font-display text-[11px] leading-tight font-extrabold">
                    {cat.shortName}
                  </span>
                  <div className="relative my-2 flex h-16 w-16 items-center justify-center">
                    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
                      <polygon
                        points="50,2 58,15 73,8 73,23 89,23 82,37 96,45 84,56 94,69 78,73 82,88 66,85 62,98 50,88 38,98 34,85 18,88 22,73 6,69 16,56 4,45 18,37 11,23 27,23 27,8 42,15"
                        fill={active ? "#F6EFE3" : "#F30805"}
                      />
                    </svg>
                    <img
                      src={cat.image}
                      alt={cat.shortName}
                      className="relative z-10 h-11 w-11 rounded-full border border-[#F6EFE3] object-cover"
                    />
                  </div>
                  {minPrice > 0 && (
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[10px] leading-none font-extrabold tracking-wide uppercase ${
                        active
                          ? "bg-[#F6EFE3] text-[#F30805]"
                          : "bg-[#F30805] text-[#F6EFE3]"
                      }`}
                    >
                      FROM ₹{minPrice}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTION 05 — PROMOTIONAL CAMPAIGN AREA (Diagonal-Slice Banner + ARRANGE THE GRID) */}
        <section className="mx-auto max-w-[1320px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid items-center overflow-hidden rounded-[24px] border border-[#D4AF37] bg-[#F6EFE3] shadow-sm lg:grid-cols-12">
            <div className="space-y-3 p-6 sm:p-8 lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F30805] sm:text-3xl">
                Unlock Your Kitchen Reward
              </h2>
              <p className="max-w-md text-sm text-[#765D5D]">
                Complete the 3×3 dish puzzle below to reveal your active{" "}
                <span className="font-bold text-[#000000]">XPRESSGRID</span> coupon code.
              </p>
              <div className="pt-1">
                <Link
                  href="/offers"
                  className="inline-flex rounded-full bg-[#F30805] px-6 py-2.5 font-display text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#C90603]"
                >
                  VIEW OFFERS
                </Link>
              </div>
              <p className="text-[10px] text-[#765D5D]">*T&amp;C apply</p>
            </div>

            {/* 3 Diagonal-Sliced Dish Strips */}
            <div className="flex h-44 gap-2 overflow-hidden pr-2 sm:h-52 lg:col-span-6">
              {[
                DISH_IMAGES.chicken65Biryani,
                DISH_IMAGES.chickenTikka,
                DISH_IMAGES.apolloFish,
              ].map((src, i) => (
                <div
                  key={i}
                  className="h-full flex-1 -skew-x-12 overflow-hidden border-l-4 border-[#F6EFE3] bg-[#EDE0CB]"
                >
                  <img
                    src={src}
                    alt="Mughal Xpress signature dish"
                    loading="lazy"
                    className="h-full w-full skew-x-12 scale-125 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <ArrangeTheGrid />
        </section>

        {/* SECTION 07 — HALL OF CRAVINGS */}
        <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="relative mb-10 flex flex-col items-center text-center">
            <h2 className="text-extruded font-display text-4xl font-black tracking-tight uppercase sm:text-5xl">
              HALL OF CRAVINGS
            </h2>
            <p className="font-hand mt-1 text-2xl font-bold text-[#F30805]">
              some dishes don&apos;t need introductions
            </p>

            {/* Playful Handwritten Callout + Arrow */}
            <div className="mt-2 hidden items-center gap-1 lg:flex lg:self-end lg:pr-12">
              <span className="font-hand -rotate-6 text-xl font-bold text-[#000000]">
                fan favourites!
              </span>
              <HandDrawnArrow className="h-10 w-10 text-[#F30805]" />
            </div>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pt-4 pb-4 lg:grid lg:grid-cols-3 lg:gap-5">
            {hallDishes.slice(0, 3).map((dish, idx) => (
              <div key={dish.id} className="relative w-[82vw] max-w-[300px] shrink-0 snap-center lg:w-auto lg:max-w-none">
                <PeelSticker
                  label={idx === 0 ? "TOP" : idx === 1 ? "HOT" : "ICON"}
                  className=" -top-3 right-3 z-20 !absolute"
                />
                <ProductCard dish={dish} onQuickView={setQuickViewDish} />
              </div>
            ))}
          </div>
        </section>

        {/* MASTER MENU BOOK (DesktopMenuBook + MobileMenuBook, No ScrollTrigger) */}
        <MenuBookSection
          categories={CATEGORIES.map((c, idx) => ({
            id: c.slug,
            name: c.name,
            slug: c.slug,
            description: c.description,
            display_order: idx,
            is_visible: 1,
          }))}
          dishes={MENU_ITEMS.map((d, idx) => ({
            id: d.id,
            name: d.name,
            slug: d.slug,
            category: d.categoryLabel,
            category_id: d.category,
            price: d.portions ? `₹${d.portions[0].price} / ₹${d.portions[1].price}` : `₹${d.price}`,
            description: d.tagline || "",
            image: d.image,
            is_veg: d.isVeg ? 1 : 0,
            is_featured: d.featured ? 1 : 0,
            is_visible: d.available ? 1 : 0,
            display_order: idx,
          }))}
        />

        {/* SECTION 08 — EXPLORE THE MENU (Hidden per request — uncomment to restore) */}
        {/*
        <ScallopedDivider topColor="#000000" bottomColor="#F6EFE3" />
        <section className="bg-[#F6EFE3] py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="font-hand text-2xl font-bold text-[#F30805]">
                pick your craving
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#000000] sm:text-4xl">
                Whatever You&apos;re Craving, It&apos;s Here.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {CATEGORIES.slice(0, 8).map((cat, idx) => {
                const colors = ["#F30805", "#C90603", "#000000", "#F30805"];
                return (
                  <Link key={cat.slug} href={`/menu/${cat.slug}`} className="flex justify-center">
                    <StarburstBadge
                      image={cat.image}
                      label={cat.shortName}
                      bgColor={colors[idx % colors.length]}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        */}

        {/* SECTION 09 — THE FOOD DISCOVERY FEED (Hidden per request — uncomment to restore) */}
        {/*
        <section className="mx-auto max-w-[1320px] space-y-8 px-4 py-14 sm:px-6 lg:px-8">
          {CATEGORIES.slice(0, 4).map((cat) => {
            const items = getDishesByCategory(cat.slug).slice(0, 4);
            return (
              <div
                key={cat.slug}
                className="rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-4 shadow-xs sm:p-6"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="truncate font-display text-lg font-extrabold text-[#000000] sm:text-2xl">
                      {cat.name}
                    </h3>
                    <Link
                      href={`/menu/${cat.slug}`}
                      className="shrink-0 rounded-full border border-[#D4AF37] bg-[#EDE0CB]/70 px-3 py-1 font-display text-[11px] font-extrabold tracking-wider text-[#F30805] uppercase transition hover:border-[#F30805] hover:bg-[#F30805] hover:text-[#F6EFE3]"
                    >
                      View All →
                    </Link>
                  </div>
                  <p className="mt-1 text-xs text-[#765D5D] sm:text-sm">{cat.description}</p>
                </div>

                <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4">
                  {items.map((dish) => (
                    <div
                      key={dish.id}
                      className="w-[155px] shrink-0 snap-start sm:w-[190px] lg:w-auto"
                    >
                      <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[#EDE0CB]">
                        <Link href={`/menu/${dish.category}/${dish.slug}`} className="block h-full w-full">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setQuickViewDish(dish)}
                          aria-label={`View options for ${dish.name}`}
                          className="absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] font-display text-sm font-extrabold text-[#F30805] shadow-md transition hover:bg-[#F30805] hover:text-[#F6EFE3]"
                        >
                          →
                        </button>
                      </div>
                      <p className="mt-2 font-display text-sm font-extrabold text-[#000000]">
                        ₹{dish.price}
                      </p>
                      <Link
                        href={`/menu/${dish.category}/${dish.slug}`}
                        className="mt-0.5 line-clamp-2 block text-xs font-semibold text-[#765D5D] hover:text-[#F30805]"
                      >
                        {dish.name}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
        */}

        {/* SECTION 10 — SPECIAL FEATURED DISHES (50/50 Split Editorial Banners) */}
        <CheckeredDivider />
        <section className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#F30805] p-8 text-[#F6EFE3] sm:p-14">
            <div className="space-y-4">
              <StampBadge text="SIGNATURE SPOTLIGHT" />
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                THE BIRYANI THAT MEANS BUSINESS.
              </h2>
              <p className="max-w-md text-sm text-[#EDE0CB]/90 sm:text-base">
                Crispy, spicy Chicken 65 tucked into fragrant Hyderabadi dum basmati. One spoonful and you get it.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/menu/biryani/chicken-65-biryani"
                className="inline-flex items-center gap-2 rounded-full bg-[#F6EFE3] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#F30805] uppercase transition hover:bg-[#EDE0CB]"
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

        <CheckeredDivider />

        {/* SECTION 11 — BUILD YOUR FEAST & INTERACTIVE DISCOVERY ECOSYSTEM */}
        <DealOfTheDay />
        {/* Hidden per request — uncomment to restore */}
        {/* <WhatsInsideYourDish /> */}
        {/* <CravingDecoder /> */}
        {/* <LetFateDecide /> */}
        <FoodMemoryChallenge />
        <RecentlyExplored />
        <SegmentedStrip
          items={["BIRYANI", "STARTERS", "SEAFOOD", "CURRIES", "CHINESE", "BREADS"]}
          className="my-6"
        />
        {/* Hidden per request — uncomment to restore */}
        {/* <BuildYourFeast /> */}

        {/* SECTION 12 — WOLFI'S DEN TEASER (Dark Editorial + Script Overlay) */}
        <ScallopedDivider topColor="#EDE0CB" bottomColor="#0D0B0D" />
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
                Wolfi&apos;s Den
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
                    href="/wolfies-den"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-7 py-3.5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
                  >
                    ENTER Wolfi&apos;s Den <ArrowRight className="h-4 w-4" />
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
                    alt="WOLFI'S Den Iced Coffee"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="shape-blob aspect-[4/5] overflow-hidden border border-[#39262B] bg-[#191316]">
                  <img
                    src={SECTION_IMAGES.devilsDenChocolateShake}
                    alt="WOLFI'S Den Chocolate Shake"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="shape-arch aspect-[4/5] overflow-hidden border border-[#39262B] bg-[#191316]">
                  <img
                    src={SECTION_IMAGES.devilsDenMascot}
                    alt="WOLFI'S Den Mascot"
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

        {/* SECTION 15 — BEHIND THE HANDI (Hidden per request — uncomment to restore) */}
        {/*
        <ScallopedDivider topColor="#EDE0CB" bottomColor="#F30805" />
        <section className="bg-[#F30805] py-16 text-[#F6EFE3]">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-hand text-2xl font-bold text-[#EDE0CB]">
                behind the handi
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                There&apos;s More To It Than Just A Recipe.
              </h2>
              <p className="mt-3 text-sm text-[#EDE0CB]/90 sm:text-base">
                Slow fire, whole spices, and a kitchen that refuses to cut corners.
              </p>
            </div>

            <div className="relative mx-auto mt-10 flex max-w-md items-center justify-center">
              <ScallopedBadge
                label="SLOW DUM"
                className=" -top-3 -left-2 z-20 hidden sm:inline-flex !absolute"
              />
              <ScallopedBadge
                label="BOLD SPICE"
                className=" -top-3 -right-2 z-20 hidden sm:inline-flex !absolute"
              />
              <div className="shape-blob aspect-square w-64 overflow-hidden border-4 border-[#F6EFE3] shadow-2xl sm:w-80">
                <img
                  src={SECTION_IMAGES.behindTheHandi}
                  alt="Steaming biryani handi"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { num: "1", label: "THE PREPARATION", img: SECTION_IMAGES.foodPreparation, tilt: "-rotate-1" },
                { num: "2", label: "THE SPICE", img: SECTION_IMAGES.spicePreparation, tilt: "rotate-1" },
                { num: "3", label: "THE FINAL SERVE", img: SECTION_IMAGES.finalServe, tilt: "-rotate-1" },
              ].map((step) => (
                <div
                  key={step.label}
                  className={`relative rounded-[16px] bg-[#F6EFE3] p-4 text-[#000000] shadow-xl transition hover:rotate-0 ${step.tilt}`}
                >
                  <span className="absolute -top-3 -left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#000000] font-display text-sm font-black text-[#F6EFE3] shadow">
                    {step.num}
                  </span>
                  <img
                    src={step.img}
                    alt={step.label}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-[10px] object-cover"
                  />
                  <p className="mt-3 font-display text-sm font-extrabold tracking-wider text-[#F30805] uppercase">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#F6EFE3] px-7 py-3 font-display text-xs font-extrabold tracking-wider text-[#F30805] uppercase transition hover:bg-[#EDE0CB]"
              >
                TAKE A LOOK INSIDE <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
        */}
        {/* SECTION 16 — FOLLOW THE CRAVINGS (#GoodFoodGreatMood Instagram Showcase) */}
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-black tracking-tight text-[#000000] sm:text-4xl">
              #GoodFoodGreatMood
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#765D5D]">
              Good food deserves good company. Tag your Mughal Xpress moments.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-10">
            {/* 4-Moment Grid */}
            <div className="grid grid-cols-2 gap-4">
              {IG_POSTS.map((post, i) => (
                <button
                  key={post.label}
                  type="button"
                  onClick={() => setIgIdx(i)}
                  className={`group relative overflow-hidden rounded-[18px] border-2 text-left transition ${
                    igIdx === i ? "border-[#F30805] shadow-md" : "border-[#D4AF37]"
                  }`}
                >
                  <img
                    src={post.img}
                    alt={post.label}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="bg-[#F6EFE3] px-3 py-2">
                    <span className="font-display text-xs font-extrabold text-[#000000]">
                      {post.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Interactive Stacked Instagram Card */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm -rotate-1 rounded-[20px] border border-[#D4AF37] bg-white p-3.5 shadow-2xl transition hover:rotate-0">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F30805] font-display text-[10px] font-black text-[#F6EFE3]">
                      MX
                    </span>
                    <span className="font-display text-xs font-extrabold text-[#000000]">
                      @mughalxpress
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#765D5D]">•••</span>
                </div>

                <img
                  src={IG_POSTS[igIdx].img}
                  alt={IG_POSTS[igIdx].label}
                  className="aspect-square w-full rounded-[12px] object-cover"
                />

                <div className="mt-3 flex items-center justify-between text-[#000000]">
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 fill-[#E52B38] text-[#E52B38]" />
                    <MessageCircle className="h-5 w-5" />
                    <Send className="h-5 w-5" />
                  </div>
                  <Bookmark className="h-5 w-5" />
                </div>

                <p className="mt-2 text-xs text-[#000000]">
                  <span className="font-bold">mughalxpress</span> {IG_POSTS[igIdx].caption}
                </p>
              </div>

              {/* Back & Forth Buttons */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous Instagram post"
                  onClick={() => setIgIdx((i) => (i - 1 + IG_POSTS.length) % IG_POSTS.length)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] text-[#000000] hover:border-[#F30805]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-display text-xs font-bold text-[#765D5D]">
                  {igIdx + 1} / {IG_POSTS.length}
                </span>
                <button
                  type="button"
                  aria-label="Next Instagram post"
                  onClick={() => setIgIdx((i) => (i + 1) % IG_POSTS.length)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F30805] text-[#F6EFE3] hover:bg-[#C90603]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 17 — FIND YOUR XPRESS */}
        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#000000] sm:text-4xl">
              Come Hungry. Leave Happy.
            </h2>
            <p className="mt-2 text-base text-[#765D5D]">
              Find us, visit us and let the food do the talking.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-6">
              <div className="flex aspect-[3/2] items-center justify-center rounded-[16px] bg-[#EDE0CB] p-6 text-center">
                <div>
                  <MapPin className="mx-auto h-8 w-8 text-[#F30805]" />
                  <p className="mt-2 font-display text-sm font-bold text-[#000000]">
                    {SITE_CONFIG.location.address || "Location map will appear once configured."}
                  </p>
                </div>
              </div>
              {SITE_CONFIG.location.mapsUrl && (
                <a
                  href={SITE_CONFIG.location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#F30805] px-5 py-2.5 font-display text-xs font-bold text-[#F6EFE3] uppercase"
                >
                  View Directions
                </a>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-6">
              <img
                src={SECTION_IMAGES.restaurantAtmosphere}
                alt="Mughal Xpress Restaurant"
                loading="lazy"
                className="aspect-[3/2] w-full rounded-[16px] object-cover"
              />
              <div className="mt-4 space-y-2 text-sm text-[#000000]">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#F30805]" />
                  <span>{SITE_CONFIG.location.hours || "Opening hours not yet configured."}</span>
                </p>
                {SITE_CONFIG.location.phone && (
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#F30805]" />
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
            <div className="shape-ticket grid items-center gap-8 overflow-hidden bg-[#F30805] p-8 text-[#F6EFE3] sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="relative inline-block pb-6">
                <span className="font-display text-6xl leading-none font-black tracking-tighter text-[#F6EFE3] sm:text-7xl">
                  70+
                </span>
                <span className="font-hand absolute bottom-0 left-1 -rotate-3 whitespace-nowrap text-2xl font-bold text-[#EDE0CB] sm:text-3xl">
                  signature dishes
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Still Here? Your Food Is Getting Cold.
              </h2>
              <p className="text-base text-[#EDE0CB]">Pick your dish, tap through, and let the kitchen handle the rest.</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-full bg-[#F6EFE3] px-6 py-3 text-center font-display text-xs font-extrabold tracking-wider text-[#F30805] uppercase transition hover:bg-[#EDE0CB]"
                >
                  EXPLORE THE MENU
                </Link>
                <Link
                  href="/saved"
                  className="inline-flex items-center justify-center rounded-full border border-[#F6EFE3] px-6 py-3 text-center font-display text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#000000]"
                >
                  ORDER YOUR FAVOURITES
                </Link>
              </div>
            </div>
            <div className="shape-blob aspect-[4/3] overflow-hidden border-4 border-[#F6EFE3]/20 lg:col-span-5">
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
