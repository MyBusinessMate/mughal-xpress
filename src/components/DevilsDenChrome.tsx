"use client";

import Link from "next/link";
import { useState } from "react";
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
  return (
    <footer className="border-t border-[#39262B] bg-[#0D0B0D] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SECTION_IMAGES.devilsDenMascot}
                alt="Devil's Den Mascot"
                className="h-12 w-12 rounded-full border border-[#E52B38] object-cover"
              />
              <span className="font-display text-2xl font-extrabold tracking-tight">
                DEVIL&apos;S DEN
              </span>
            </div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#E52B38] uppercase">
              COFFEE. DRINKS. QUESTIONABLE DECISIONS.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#39262B] bg-[#191316] px-4 py-2 text-xs font-bold text-[#D7CDD0] hover:border-[#E52B38] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Mughal Xpress
            </Link>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold tracking-widest text-[#D7CDD0] uppercase">
              Drink Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#D7CDD0]">
              {DEVILS_DEN_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/devils-den/menu/${c.slug}`} className="hover:text-[#FF4545]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold tracking-widest text-[#D7CDD0] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#D7CDD0]">
              {DEN_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#FF4545]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold tracking-widest text-[#D7CDD0] uppercase">
              The Den
            </h3>
            <p className="mt-4 text-sm text-[#D7CDD0]">
              Inside Mughal Xpress. Verified location &amp; hours appear once configured.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-[#39262B] pt-8 text-center">
          <p className="font-display text-3xl font-extrabold tracking-tight text-[#E52B38] sm:text-5xl">
            STAY HYDRATED. STAY DANGEROUS.
          </p>
          <p className="mt-4 text-xs text-[#D7CDD0]/70">
            © {new Date().getFullYear()} Devil&apos;s Den by Mughal Xpress.
          </p>
        </div>
      </div>
    </footer>
  );
}
