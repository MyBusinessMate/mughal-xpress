import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import { WolfBarcode, WolfStarStamp } from "@/components/wolf/WolfGraphics";

export const metadata: Metadata = {
  title: "Specials | WOLFI'S Den",
  description:
    "Ticket-inspired specials and house drops from WOLFI'S Den. Verified offers only.",
  alternates: { canonical: "/specials" },
};

export default function SpecialsPage() {
  return (
    <div className="wolf-theme min-h-screen bg-black text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <WolfStarStamp label="LIMITED DROPS" />
        <h1 className="mt-4 font-wolf-display text-5xl leading-none text-white sm:text-7xl">
          House Specials.
        </h1>
        <p className="mt-3 max-w-xl font-wolf-body text-sm text-[#808080] sm:text-base">
          Ticket-inspired highlights from the bar. Active promotions and verified
          offer terms appear here whenever they are live.
        </p>

        {/* Ticket-Inspired Empty / Live-Ready State */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between border border-dashed border-[#8B0000] bg-[#0D0B0D] p-6 sm:p-10 lg:col-span-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#262626] pb-4">
              <div>
                <span className="font-wolf-body text-[10px] font-extrabold tracking-[0.22em] text-[#8B0000] uppercase">
                  NO ACTIVE DROP RIGHT NOW
                </span>
                <h2 className="mt-1 font-wolf-accent text-3xl text-white sm:text-4xl">
                  The Next Ticket Is Brewing.
                </h2>
              </div>
              <WolfBarcode color="#8B0000" />
            </div>

            <p className="mt-6 font-wolf-body text-sm leading-relaxed text-[#D7CDD0]">
              We don&apos;t invent fake discounts or placeholder expiry dates.
              Check back soon for live Wolfi&apos;s Den specials, or browse our
              full drinks catalogue right now.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/drinks"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
              >
                Explore Drinks <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#262626] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#8B0000]"
              >
                Find The Den
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center border border-[#262626] bg-[#0D0B0D] p-8 lg:col-span-4">
            <img
              src={DEVILS_DEN_HERO_IMAGES.hellfireShake}
              alt="Hellfire Chocolate Shake"
              className="h-64 w-auto object-contain drop-shadow-[0_24px_40px_rgba(139,0,0,0.35)]"
            />
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
