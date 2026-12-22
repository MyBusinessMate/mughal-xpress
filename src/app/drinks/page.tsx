import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DEVILS_DEN_CATEGORIES, DEVILS_DEN_DRINKS } from "@/data/wolfies-den";
import { DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import { TornPaperEdge, WolfStarStamp } from "@/components/wolf/WolfGraphics";

export const metadata: Metadata = {
  title: "The Drinks Catalogue | WOLFI'S Den",
  description:
    "Every sip has a personality. Explore WOLFI'S Den coffee, cold brews, milkshakes, coolers, and specials.",
  alternates: { canonical: "/drinks" },
};

const SIGNATURE_SHOWCASE = [
  {
    slug: "cold-coffee",
    num: "01",
    name: "WOLFI'S Cold Brew",
    tag: "SIGNATURE POUR",
    image: DEVILS_DEN_HERO_IMAGES.coldBrew,
    description: "Slow-steeped, dark-roasted, and poured over crystal ice.",
  },
  {
    slug: "coffee",
    num: "02",
    name: "WOLFI'S Iced Coffee",
    tag: "HIGH CAFFEINE",
    image: DEVILS_DEN_HERO_IMAGES.icedCoffee,
    description: "Chilled espresso with a sharp, clean kick over ice.",
  },
  {
    slug: "milkshakes",
    num: "03",
    name: "Hellfire Chocolate Shake",
    tag: "THICK SHAKE",
    image: DEVILS_DEN_HERO_IMAGES.hellfireShake,
    description: "Rich dark cocoa indulgence with zero apologies.",
  },
  {
    slug: "specials",
    num: "04",
    name: "WOLFI'S Mocha",
    tag: "SMOOTH KICK",
    image: DEVILS_DEN_HERO_IMAGES.mocha,
    description: "Bold espresso meets velvety dark chocolate.",
  },
  {
    slug: "coolers",
    num: "05",
    name: "Sinful Strawberry Frappe",
    tag: "SWEET CRAVING",
    image: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry,
    description: "Sweet, creamy chaos in a tall chilled glass.",
  },
];

export default function DrinksCataloguePage() {
  return (
    <div className="wolf-theme min-h-screen bg-black text-white">
      <DevilsDenNavbar />

      <main>
        {/* 01. Catalogue Hero */}
        <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-10 sm:px-6 lg:px-8">
          <WolfStarStamp label="THE WOLF'S CATALOGUE" />
          <h1 className="mt-4 font-wolf-display text-5xl leading-none tracking-tight sm:text-7xl lg:text-8xl">
            The Drinks Catalogue.
          </h1>
          <p className="mt-4 max-w-xl font-wolf-body text-sm text-[#808080] sm:text-base">
            Every sip has a personality. Browse by category or dive straight into
            our signature pours.
          </p>

          {/* 02. Horizontally Scrollable Category Navigation */}
          <div className="mt-8 border-y border-[#262626] py-3">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              <Link
                href="/drinks"
                className="shrink-0 rounded-full bg-[#8B0000] px-4 py-1.5 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase"
              >
                All
              </Link>
              {DEVILS_DEN_CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/drinks/${c.slug}`}
                  className="shrink-0 rounded-full border border-[#262626] bg-[#0D0B0D] px-4 py-1.5 font-wolf-body text-xs font-bold tracking-wider text-[#D7CDD0] uppercase transition hover:border-[#8B0000] hover:text-white"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Featured Drink Spotlight */}
        <section className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 border border-[#262626] bg-[#0D0B0D] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={DEVILS_DEN_HERO_IMAGES.coldBrew}
                alt="WOLFI'S Cold Brew"
                className="mx-auto h-72 w-auto object-contain drop-shadow-[0_24px_40px_rgba(139,0,0,0.35)] sm:h-96"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="font-wolf-body text-[11px] font-extrabold tracking-[0.22em] text-[#8B0000] uppercase">
                FEATURED POUR · 01
              </span>
              <h2 className="mt-2 font-wolf-accent text-4xl text-white sm:text-5xl">
                Wolfi&apos;s Cold Brew
              </h2>
              <p className="mt-3 max-w-lg font-wolf-body text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
                Slow-steeped, dark-roasted, and poured over crystal ice. Built for
                late nights and bold mornings.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/drinks/cold-coffee"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
                >
                  Explore Cold Coffee <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/specials"
                  className="inline-flex items-center gap-2 rounded-full border border-[#262626] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#8B0000]"
                >
                  View Specials
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04. Varied Editorial Grid */}
        <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between border-b border-[#262626] pb-4">
            <h2 className="font-wolf-accent text-3xl text-white sm:text-4xl">
              The Menu Is Not For The Weak.
            </h2>
            <span className="font-wolf-body text-[11px] font-bold tracking-[0.2em] text-[#808080] uppercase">
              {DEVILS_DEN_DRINKS.length > 0
                ? `${DEVILS_DEN_DRINKS.length} DRINKS`
                : "5 SIGNATURE POURS"}
            </span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {SIGNATURE_SHOWCASE.map((item, idx) => {
              const span =
                idx === 0 || idx === 3
                  ? "lg:col-span-7"
                  : "lg:col-span-5";
              return (
                <Link
                  key={item.name}
                  href={`/drinks/${item.slug}`}
                  className={`group flex flex-col justify-between border border-[#262626] bg-[#0D0B0D] p-6 transition hover:border-[#8B0000] ${span}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-wolf-accent text-2xl text-[#8B0000]">
                      {item.num}
                    </span>
                    <span className="font-wolf-body text-[10px] font-extrabold tracking-[0.2em] text-[#808080] uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <div className="my-6 flex justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-52 w-auto object-contain transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105 sm:h-64"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4 border-t border-[#262626] pt-4">
                    <div>
                      <h3 className="font-wolf-accent text-2xl text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 font-wolf-body text-xs text-[#808080]">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#8B0000] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 05. Closing CTA */}
        <TornPaperEdge topColor="#000000" bottomColor="#0D0B0D" />
        <section className="bg-[#0D0B0D] py-16 text-center">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="font-wolf-display text-4xl text-white sm:text-6xl">
              That&apos;s Not All.
            </h2>
            <p className="mt-3 font-wolf-body text-sm text-[#808080]">
              Verified drink pricing and full ordering links appear here as soon as
              they are configured in Storehouse.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
              >
                Back to The Den <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/mughal-xpress"
                className="inline-flex items-center gap-2 rounded-full border border-[#262626] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#8B0000]"
              >
                Enter Mughal Xpress
              </Link>
            </div>
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
