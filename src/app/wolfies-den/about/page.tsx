import Link from "next/link";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { SECTION_IMAGES } from "@/data/assets";

export default function DevilsDenAboutPage() {
  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white">
      <DevilsDenNavbar />
      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
          Our Story
        </span>
        <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">
          GOOD PEOPLE. BAD COFFEE DECISIONS.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#D7CDD0]">
          Wolfi&apos;s Den is the rebellious coffee and cold drinks counter inside Mughal Xpress —
          built for late-night cravings, bold espresso, and sweet indulgences.
        </p>
        <div className="mt-8 overflow-hidden rounded-[28px] border border-[#39262B]">
          <img
            src={SECTION_IMAGES.devilsDenSpecialityCoffee}
            alt="WOLFI'S DEN Coffee"
            className="aspect-[16/7] w-full object-cover"
          />
        </div>
        <div className="mt-8">
          <Link
            href="/wolfies-den/menu"
            className="inline-flex rounded-full bg-[#E52B38] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-white uppercase hover:bg-[#FF4545]"
          >
            Explore Drinks Menu
          </Link>
        </div>
      </main>
      <DevilsDenFooter />
    </div>
  );
}
