import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { SECTION_IMAGES } from "@/data/assets";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
            Our Story
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Good Food. Great Mood.
          </h1>
          <p className="mt-4 text-base text-[#765D5D] sm:text-lg">
            Mughal Xpress brings together bold Hyderabadi biryanis, char-grilled starters, and
            comforting curries in a vibrant, modern dining and discovery experience.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px]">
          <img
            src={SECTION_IMAGES.behindTheHandi}
            alt="Steaming handi at Mughal Xpress"
            className="aspect-[16/7] w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#32151D]">
              Food Philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#765D5D] sm:text-base">
              Every handi, skewer, and wok-tossed plate is built around bold spice, generous
              portions, and flavours worth coming back for.
            </p>
          </div>

          <div className="rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#32151D]">
              Behind The Kitchen
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#765D5D] sm:text-base">
              From slow-sealed dum biryanis to high-flame tandoor tikkas, our kitchen focuses on
              consistency, aroma, and fresh preparation.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#641B2B] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#8E3347]"
          >
            Explore The Menu <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#641B2B] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase hover:bg-[#FFF9F0]"
          >
            Find Us
          </Link>
        </div>
      </main>

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
