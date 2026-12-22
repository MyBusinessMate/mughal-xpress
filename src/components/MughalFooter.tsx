"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/data/menu";
import { DISH_IMAGES } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

export function MughalFooter() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (key: string) =>
    setOpenSection((prev) => (prev === key ? null : key));

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[#D4AF37] bg-[#F6EFE3] text-[#000000]">
      <div className="mx-auto max-w-[1360px] px-4 pt-12 pb-24 sm:px-6 lg:px-8 lg:pt-14 lg:pb-10">
        {/* MOBILE FOOTER (Centered Brand + 3 Plates + Accordions) */}
        <div className="md:hidden">
          <div className="text-center">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#F30805]">
              Mughal Xpress
            </p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.24em] text-[#765D5D] uppercase">
              GOOD FOOD. GREAT MOOD.
            </p>
            <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-[#765D5D]">
              Legendary biryanis, char-grilled starters, and bold flavours crafted to be craved.
            </p>
            <Link
              href="/wolfies-den"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F30805] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase"
            >
              <Flame className="h-3.5 w-3.5" />
              Wolfi&apos;s Den
            </Link>
          </div>

          {/* 3 Circular Plates */}
          <div className="my-8 flex items-center justify-center gap-4">
            <img
              src={DISH_IMAGES.chickenTikka}
              alt="Chicken Tikka"
              className="h-16 w-16 rounded-full border-2 border-[#D4AF37] object-cover shadow"
            />
            <img
              src={DISH_IMAGES.chicken65Biryani}
              alt="Chicken 65 Biryani"
              className="h-24 w-24 rounded-full border-2 border-[#D4AF37] object-cover shadow-lg"
            />
            <img
              src={DISH_IMAGES.butterGarlicNaan}
              alt="Butter Garlic Naan"
              className="h-16 w-16 rounded-full border-2 border-[#D4AF37] object-cover shadow"
            />
          </div>

          {/* Accordion Rows */}
          <div className="divide-y divide-[#D4AF37] border-y border-[#D4AF37]">
            {[
              {
                key: "about",
                title: "ABOUT",
                links: [
                  { label: "Our Story", href: "/about" },
                  { label: "Offers & Coupons", href: "/offers" },
                  { label: "Saved Dishes", href: "/saved" },
                ],
              },
              {
                key: "menu",
                title: "MENU",
                links: CATEGORIES.slice(0, 5).map((c) => ({
                  label: c.shortName,
                  href: `/menu/${c.slug}`,
                })),
              },
              {
                key: "more",
                title: "MORE",
                links: CATEGORIES.slice(5).map((c) => ({
                  label: c.shortName,
                  href: `/menu/${c.slug}`,
                })),
              },
              {
                key: "connect",
                title: "CONNECT",
                links: [{ label: "Contact Us", href: "/contact" }],
              },
            ].map((sec) => {
              const isOpen = openSection === sec.key;
              return (
                <div key={sec.key}>
                  <button
                    type="button"
                    onClick={() => toggle(sec.key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between py-3.5 text-left font-display text-xs font-extrabold tracking-widest text-[#F30805] uppercase"
                  >
                    <span>{sec.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="space-y-2 pb-3 text-xs text-[#765D5D]">
                      {sec.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="hover:text-[#F30805]">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP FOOTER (5 Columns + Giant Wordmark) */}
        <div className="hidden md:block">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-3 lg:col-span-1">
              <p className="font-display text-base font-extrabold text-[#000000]">
                Mughal Xpress
              </p>
              <p className="text-xs leading-relaxed text-[#765D5D]">
                Good Food. Great Mood. Legendary biryanis, char-grilled starters, and bold
                flavours crafted to be craved.
              </p>
              <Link
                href="/wolfies-den"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0B0D] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#FF4545] uppercase transition hover:bg-[#300B15]"
              >
                <Flame className="h-3.5 w-3.5" />
                Wolfi&apos;s Den
              </Link>
            </div>

            <div>
              <h3 className="font-display text-xs font-extrabold tracking-wider text-[#000000] uppercase">
                About
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
                <li>
                  <Link href="/about" className="hover:text-[#F30805]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/offers" className="hover:text-[#F30805]">
                    Offers &amp; Coupons
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-[#F30805]">
                    Saved Dishes
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-extrabold tracking-wider text-[#000000] uppercase">
                Menu
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
                {CATEGORIES.slice(0, 5).map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/menu/${cat.slug}`} className="hover:text-[#F30805]">
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-extrabold tracking-wider text-[#000000] uppercase">
                More
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
                {CATEGORIES.slice(5).map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/menu/${cat.slug}`} className="hover:text-[#F30805]">
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-extrabold tracking-wider text-[#000000] uppercase">
                Connect
              </h3>
              <div className="mt-3 space-y-2 text-xs text-[#765D5D]">
                <p>
                  {SITE_CONFIG.location.address ||
                    "Address will appear once configured."}
                </p>
                {SITE_CONFIG.location.hours && <p>{SITE_CONFIG.location.hours}</p>}
                {SITE_CONFIG.location.phone && <p>{SITE_CONFIG.location.phone}</p>}
                <Link href="/contact" className="inline-block font-bold text-[#F30805] hover:underline">
                  Contact Us →
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-14 py-4 text-center">
            <img
              src={DISH_IMAGES.chicken65Biryani}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-12 z-10 h-20 w-20 rounded-full border-2 border-[#F6EFE3] object-cover shadow-lg"
            />
            <img
              src={DISH_IMAGES.chickenTikka}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-4 z-10 h-20 w-20 rounded-full border-2 border-[#F6EFE3] object-cover shadow-lg"
            />
            <img
              src={DISH_IMAGES.butterGarlicNaan}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 right-14 z-10 h-20 w-20 rounded-full border-2 border-[#F6EFE3] object-cover shadow-lg"
            />

            <p className="font-display text-[clamp(2.8rem,10.5vw,8.8rem)] leading-[0.88] font-black tracking-[-0.04em] text-[#F30805] select-none">
              Mughal Xpress
            </p>
            <p className="font-hand mt-2 text-2xl font-bold text-[#765D5D]">
              until your next craving.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Social SVGs */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37] pt-6 text-xs text-[#765D5D] sm:flex-row">
          <span>© {new Date().getFullYear()} Mughal Xpress. All rights reserved.</span>
          <div className="flex items-center gap-3">
            {[
              { src: "/instagram.svg", alt: "Instagram" },
              { src: "/facebook.svg", alt: "Facebook" },
              { src: "/x-formerly-twitter.svg", alt: "X" },
            ].map((soc) => (
              <span
                key={soc.alt}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3] p-2 text-[#000000] transition hover:border-[#F30805]"
              >
                {soc.alt === "X" ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-label="X">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ) : (
                  <img src={soc.src} alt={soc.alt} className="h-4 w-4 object-contain" />
                )}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <Link href="/terms-and-conditions" className="hover:text-[#F30805]">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#F30805]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
