"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import { DEVILS_DEN_CATEGORIES } from "@/data/wolfies-den";
import { TornPaperEdge, WolfMark } from "@/components/wolf/WolfGraphics";

export function DevilsDenNavbar() {
  const [open, setOpen] = useState(false);
  const [drinksOpen, setDrinksOpen] = useState(false);
  const [specialsOpen, setSpecialsOpen] = useState(false);
  const [mobileDrinksOpen, setMobileDrinksOpen] = useState(false);

  const drinkCategories = DEVILS_DEN_CATEGORIES.slice(0, 5);
  const specialCategories = DEVILS_DEN_CATEGORIES.slice(5);
  const notchClip =
    "polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)";

  return (
    <header className={`sticky top-0 w-full px-3 sm:px-6 ${open ? "z-[9999]" : "z-50"}`}>
      {/* Centered top-attached floating bar with rounded bottom corners */}
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between rounded-b-[24px] border-x border-b border-[#262626] bg-[#0A0A0A]/95 px-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md sm:h-[72px] sm:rounded-b-[28px] sm:px-8">
        {/* Left zone: Desktop nav links */}
        <nav
          className="hidden flex-1 items-center gap-6 lg:flex"
          aria-label="WOLFI'S Den primary navigation"
        >
          <div
            className="relative"
            onMouseEnter={() => setDrinksOpen(true)}
            onMouseLeave={() => setDrinksOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDrinksOpen((v) => !v)}
              className="inline-flex items-center gap-1 font-wolf-body text-[13px] font-medium text-[#D7CDD0] transition hover:text-white"
              aria-expanded={drinksOpen}
            >
              <span>Drinks</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${drinksOpen ? "rotate-180" : ""}`}
              />
            </button>

            {drinksOpen && (
              <div className="absolute top-full left-0 pt-3">
                <div
                  style={{ clipPath: notchClip }}
                  className="relative w-60 border border-[#8B0000]/80 bg-[#0A0809] p-2.5 shadow-[0_18px_40px_rgba(139,0,0,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#8B0000]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[#8B0000]"
                  />
                  <Link
                    href="/drinks"
                    onClick={() => setDrinksOpen(false)}
                    className="flex items-center justify-between px-3 py-2 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#191316]"
                  >
                    <span>All Drinks</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#8B0000]" />
                  </Link>
                  <div className="my-1.5 border-t border-[#8B0000]/30" />
                  {drinkCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/drinks/${cat.slug}`}
                      onClick={() => setDrinksOpen(false)}
                      className="flex items-center justify-between px-3 py-1.5 font-wolf-body text-[13px] text-[#D7CDD0] transition hover:bg-[#191316] hover:text-white"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] font-bold tracking-wider text-[#8B0000]">
                        {cat.sinLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setSpecialsOpen(true)}
            onMouseLeave={() => setSpecialsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSpecialsOpen((v) => !v)}
              className="inline-flex items-center gap-1 font-wolf-body text-[13px] font-medium text-[#D7CDD0] transition hover:text-white"
              aria-expanded={specialsOpen}
            >
              <span>Specials</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${specialsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {specialsOpen && (
              <div className="absolute top-full left-0 pt-3">
                <div
                  style={{ clipPath: notchClip }}
                  className="relative w-60 border border-[#8B0000]/80 bg-[#0A0809] p-2.5 shadow-[0_18px_40px_rgba(139,0,0,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#8B0000]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[#8B0000]"
                  />
                  <Link
                    href="/specials"
                    onClick={() => setSpecialsOpen(false)}
                    className="flex items-center justify-between px-3 py-2 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#191316]"
                  >
                    <span>All Specials</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#8B0000]" />
                  </Link>
                  <div className="my-1.5 border-t border-[#8B0000]/30" />
                  {specialCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/drinks/${cat.slug}`}
                      onClick={() => setSpecialsOpen(false)}
                      className="flex items-center justify-between px-3 py-1.5 font-wolf-body text-[13px] text-[#D7CDD0] transition hover:bg-[#191316] hover:text-white"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] font-bold tracking-wider text-[#8B0000]">
                        {cat.sinLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link
            href="/about"
            className="font-wolf-body text-[13px] font-medium text-[#D7CDD0] transition hover:text-white"
          >
            The Den
          </Link>
        </nav>

        {/* Center zone: Brand Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-white lg:justify-center"
        >
          <img
            src="/wolfi's-icon.png"
            alt="Wolfi's Den"
            className="h-7 w-7 rounded-full object-contain"
          />
          <span className="font-wolf-display text-xl leading-none tracking-normal sm:text-2xl">
            Wolfi&apos;s Den
          </span>
        </Link>

        {/* Right zone: Contact + Primary CTA pill */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <Link
            href="/contact"
            className="hidden font-wolf-body text-[13px] font-medium text-[#D7CDD0] transition hover:text-white lg:inline-block"
          >
            Contact
          </Link>

          <Link
            href="/mughal-xpress"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#8B0000] px-4 py-2.5 font-wolf-body text-xs font-bold text-white transition hover:bg-white hover:text-black sm:inline-flex"
          >
            <span>Mughal Xpress</span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
              <ArrowRight className="h-2.5 w-2.5" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open WOLFI'S Den menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#262626] bg-[#141414] text-white transition hover:border-[#8B0000] lg:hidden"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Mobile Top-Drop Rounded Sheet (matching reference) */}
      {open && (
        <div className="fixed inset-0 z-[9999] lg:hidden">
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <aside className="relative z-10 mx-2 mt-0 rounded-b-[28px] border-x border-b border-[#262626] bg-[#0A0A0A] px-6 pt-5 pb-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
            {/* Sheet Header */}
            <div className="flex items-center justify-between pb-5">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2"
              >
                <WolfMark className="h-5 w-5" />
                <span className="font-wolf-display text-2xl leading-none text-white">
                  Wolfi&apos;s Den
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#262626] text-white transition hover:border-[#8B0000]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Clean Divided Navigation Rows */}
            <nav
              aria-label="WOLFI'S Den mobile navigation"
              className="divide-y divide-[#1F1F1F] border-t border-[#1F1F1F]"
            >
              <Link
                href="/specials"
                onClick={() => setOpen(false)}
                className="block py-4 font-wolf-body text-[15px] font-medium text-[#D7CDD0] transition hover:text-white"
              >
                Specials
              </Link>

              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setMobileDrinksOpen((v) => !v)}
                  className="flex w-full items-center justify-between font-wolf-body text-[15px] font-medium text-[#D7CDD0] transition hover:text-white"
                  aria-expanded={mobileDrinksOpen}
                >
                  <span>Drinks</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobileDrinksOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileDrinksOpen && (
                  <div className="mt-3 space-y-2 border-l border-[#8B0000]/50 pl-4">
                    <Link
                      href="/drinks"
                      onClick={() => setOpen(false)}
                      className="block py-1 font-wolf-body text-sm font-bold text-white"
                    >
                      All Drinks
                    </Link>
                    {DEVILS_DEN_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/drinks/${cat.slug}`}
                        onClick={() => setOpen(false)}
                        className="block py-1 font-wolf-body text-sm text-[#808080] hover:text-white"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 py-4">
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="block font-wolf-body text-[15px] font-medium text-[#D7CDD0] transition hover:text-white"
                >
                  The Den
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block font-wolf-body text-[15px] font-medium text-[#D7CDD0] transition hover:text-white"
                >
                  Contact
                </Link>
              </div>
            </nav>

            {/* Sheet Footer Action Row */}
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#1F1F1F] pt-5">
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="font-wolf-body text-[14px] font-medium text-[#D7CDD0] transition hover:text-white"
              >
                Blog
              </Link>
              <Link
                href="/mughal-xpress"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B0000] px-5 py-2.5 font-wolf-body text-xs font-bold text-white transition hover:bg-white hover:text-black"
              >
                <span>Mughal Xpress</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight className="h-2.5 w-2.5" />
                </span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

export function DevilsDenFooter() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const footerDrinks = [
    { src: DEVILS_DEN_HERO_IMAGES.coldBrew, alt: "WOLFI'S Cold Brew" },
    { src: DEVILS_DEN_HERO_IMAGES.icedCoffee, alt: "WOLFI'S Iced Coffee" },
    { src: DEVILS_DEN_HERO_IMAGES.hellfireShake, alt: "Hellfire Chocolate Shake" },
    { src: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry, alt: "Sinful Strawberry Frappe" },
    { src: DEVILS_DEN_HERO_IMAGES.mocha, alt: "WOLFI'S Mocha" },
  ];

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="relative mt-16 bg-black text-white">
      {/* 5 Drinks Straddling the Top Edge — Auto-Cycling Center Spotlight (kept, unclipped) */}
      <div className="relative z-10 mx-auto flex max-w-[1100px] items-end justify-center gap-3 px-4 pt-6 sm:gap-8 sm:pt-10">
        {[0, 1, 2, 3, 4].map((slotIdx) => {
          const drink = footerDrinks[(slotIdx + activeIdx) % footerDrinks.length];
          const isCenter = slotIdx === 2;
          return (
            <Link
              key={slotIdx}
              href="/drinks"
              className={`group relative block transition-all duration-500 hover:-translate-y-2 ${
                isCenter
                  ? "z-10 h-28 w-20 scale-105 sm:h-40 sm:w-28"
                  : "h-20 w-14 opacity-85 sm:h-28 sm:w-20"
              }`}
            >
              <img
                src={drink.src}
                alt={drink.alt}
                width={112}
                height={160}
                decoding="async"
                className="block h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.85)]"
              />
            </Link>
          );
        })}
      </div>

      {/* Top Newsletter / Updates Signup Band (Reference Layout) */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-12 pb-16 text-center sm:px-6">
        <h2 className="font-wolf-accent text-3xl leading-tight tracking-wide text-white uppercase sm:text-5xl">
          Sign Up For Wolfi&apos;s Den Event Updates
        </h2>
        <p className="mx-auto mt-3 max-w-lg font-wolf-body text-xs leading-relaxed text-[#D7CDD0]/80 sm:text-sm">
          Be the first to know about live music, DJ nights, open mics, and rooftop drops.
          Get updates straight from the Den.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mx-auto mt-7 flex max-w-xl items-center gap-2 rounded-full border border-white/25 bg-black/70 p-1.5 backdrop-blur-sm focus-within:border-[#8B0000]"
        >
          <label htmlFor="wolfies-footer-email" className="sr-only">
            Email address
          </label>
          <input
            id="wolfies-footer-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Enter your email"
            className="min-w-0 flex-1 bg-transparent px-4 py-2.5 font-wolf-body text-xs text-white placeholder:text-[#808080] focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#8B0000] px-6 py-2.5 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-white hover:text-black"
          >
            Submit
          </button>
        </form>
        {submitted && (
          <p className="mt-3 font-wolf-body text-xs text-[#D7CDD0]">
            Thanks — we&apos;ve noted your interest for upcoming Wolfi&apos;s Den updates.
          </p>
        )}
      </div>

      {/* Lower Poster Band: Crimson Gradient + Oversized Wordmark + Two-Column Info */}
      <div className="relative border-t border-[#8B0000]/40 bg-gradient-to-b from-black via-[#350005] to-[#8B0000] pt-10 pb-8">
        {/* Top small brand eyebrow */}
        <div className="mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-8">
          <p className="font-wolf-display text-lg tracking-wider text-[#8B0000] sm:text-xl">
            Wolfi&apos;s Den
          </p>
        </div>

        {/* Giant Watermark Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden py-8 text-center"
        >
          <div className="font-wolf-display text-[17vw] leading-[0.82] tracking-tight text-white/[0.1] whitespace-nowrap">
            Wolfi&apos;s Den
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 border-t border-white/20 px-6 pt-5 text-xs text-white/75 sm:flex-row lg:px-8">
          <span>© {new Date().getFullYear()} Wolfi&apos;s Den. All rights reserved.</span>
          <span>Eat · Drink · Music · Unwind</span>
        </div>
      </div>
    </footer>
  );
}
