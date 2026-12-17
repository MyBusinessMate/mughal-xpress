"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Flame, Menu, X } from "lucide-react";
import { DEVILS_DEN_CATEGORIES } from "@/data/devils-den";
import { SECTION_IMAGES } from "@/data/assets";

const DEN_LINKS = [
  { label: "Home", href: "/devils-den" },
  { label: "Drinks Menu", href: "/devils-den/menu" },
  { label: "Specials", href: "/devils-den/menu/specials" },
  { label: "Our Story", href: "/devils-den/about" },
  { label: "Contact", href: "/devils-den/contact" },
];

export function DevilsDenNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#39262B] bg-[#0D0B0D]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          href="/devils-den"
          className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-white sm:text-xl"
        >
          <Flame className="h-5 w-5 text-[#E52B38]" />
          <span>DEVIL&apos;S DEN</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Devil's Den navigation">
          {DEN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#D7CDD0] transition hover:text-[#FF4545]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#39262B] bg-[#191316] px-3.5 py-2 font-display text-[11px] font-bold tracking-wider text-[#D7CDD0] uppercase transition hover:border-[#E52B38] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#E52B38]" />
            <span className="hidden sm:inline">Back to Mughal Xpress</span>
            <span className="sm:hidden">Mughal Xpress</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Devil's Den menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E52B38] text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#39262B] bg-[#191316] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {DEN_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-base font-bold text-white hover:text-[#FF4545]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function DevilsDenFooter() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const footerDrinks = [
    { src: "/images/dd-hero-section/devils-cold-brew.png", alt: "Devil's Cold Brew" },
    { src: "/images/dd-hero-section/devils-iced-coffee.png", alt: "Devil's Iced Coffee" },
    { src: "/images/dd-hero-section/hellfire-chocolate-shake.png", alt: "Hellfire Chocolate Shake" },
    { src: "/images/dd-hero-section/sinful-strawberry-frappe.png", alt: "Sinful Strawberry Frappe" },
    { src: "/images/dd-hero-section/devils-mocha.png", alt: "Devil's Mocha" },
  ];

  return (
    <footer className="relative mt-16 border-t border-[#39262B] bg-[#0D0B0D] text-white">
      {/* 5 Drinks Straddling the Top Edge — Auto-Cycling Center Spotlight (Lumere-style) */}
      <div className="mx-auto -mt-14 flex max-w-[1100px] items-end justify-center gap-3 px-4 sm:-mt-20 sm:gap-8">
        {[0, 1, 2, 3, 4].map((slotIdx) => {
          const drink = footerDrinks[(slotIdx + activeIdx) % footerDrinks.length];
          const isCenter = slotIdx === 2;
          return (
            <Link
              key={slotIdx}
              href="/devils-den/menu"
              className={`group relative block transition-all duration-500 hover:-translate-y-2 ${
                isCenter
                  ? "z-10 h-28 w-20 scale-105 sm:h-40 sm:w-28"
                  : "h-20 w-14 opacity-85 sm:h-28 sm:w-20"
              }`}
            >
              <img
                src={drink.src}
                alt={drink.alt}
                loading="lazy"
                className="h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)]"
              />
            </Link>
          );
        })}
      </div>

      {/* Massive Low-Opacity Background Wordmark */}
      <div className="mx-auto max-w-[1320px] px-4 pt-10 pb-8 text-center sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="select-none font-display text-5xl font-black tracking-tighter text-white/[0.06] uppercase sm:text-8xl lg:text-[130px] leading-none"
        >
          DEVIL&apos;S DEN
        </div>

        {/* Minimal Centered Navigation Links */}
        <nav
          aria-label="Devil's Den footer navigation"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-bold tracking-[0.18em] text-[#D7CDD0]/80 uppercase"
        >
          <Link href="/devils-den/menu" className="transition hover:text-[#E52B38]">
            Menu
          </Link>
          <Link href="/devils-den/about" className="transition hover:text-[#E52B38]">
            About
          </Link>
          <Link href="/devils-den/contact" className="transition hover:text-[#E52B38]">
            Contact
          </Link>
          <Link href="/" className="transition hover:text-[#E52B38]">
            Mughal Xpress
          </Link>
          <Link href="/privacy-policy" className="transition hover:text-[#E52B38]">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="transition hover:text-[#E52B38]">
            Terms &amp; Conditions
          </Link>
        </nav>

        {/* Bottom Legal & Location Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#39262B] pt-6 text-xs text-[#D7CDD0]/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Devil&apos;s Den by Mughal Xpress. All rights reserved.</span>
          <span>Inside Mughal Xpress</span>
        </div>
      </div>
    </footer>
  );
}
