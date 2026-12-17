"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { Menu, Search, User, X, Flame } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { DISH_IMAGES } from "@/data/assets";

const LEFT_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Combos", href: "/menu/combos" },
];

const RIGHT_LINKS = [
  { label: "Devil's Den", href: "/devils-den", isDen: true },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ onSearchClick }: { onSearchClick?: () => void }) {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen || !menuOverlayRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mx-menu-revealer",
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.inOut",
        }
      );
      gsap.fromTo(
        ".mx-menu-item-media",
        { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
        {
          clipPath: "polygon(100% 100%, 100% 0%, 0% 0%, 0% 100%)",
          duration: 0.85,
          stagger: 0.08,
          delay: 0.25,
          ease: "power3.inOut",
        }
      );
      gsap.fromTo(
        ".mx-menu-item-copy",
        { clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0% 0%)" },
        {
          clipPath: "polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)",
          duration: 0.45,
          stagger: 0.08,
          delay: 0.35,
          ease: "power3.inOut",
        }
      );
    }, menuOverlayRef);
    return () => ctx.revert();
  }, [mobileOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % SITE_CONFIG.announcements.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* SECTION 01 — ANNOUNCEMENT STRIP (Délice-inspired) */}
      <div className="border-b border-[#8E3347]/40 bg-[#641B2B] px-4 py-2 text-[#FFF9F0]">
        <div className="mx-auto flex h-5 max-w-[1360px] items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={announcementIdx}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="font-display text-[11px] font-bold tracking-[0.22em] uppercase"
            >
              {SITE_CONFIG.announcements[announcementIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* SECTION 02 — CENTERED-LOGO EDITORIAL NAVIGATION (Blanchette / Casa Tori inspired) */}
      <header
        className={`sticky top-0 z-40 border-b border-[#DCC9B8] transition-all duration-200 ${
          scrolled ? "bg-[#FFF9F0]/95 shadow-sm backdrop-blur-md" : "bg-[#FFF9F0]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Left: Desktop Links / Mobile Brand */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary left">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-bold tracking-[0.14em] text-[#32151D] uppercase transition hover:text-[#641B2B]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Left Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#641B2B] lg:hidden"
          >
            <span>Mughal Xpress</span>
          </Link>

          {/* Centre: Editorial Brand Wordmark (Desktop) */}
          <Link
            href="/"
            className="hidden flex-col items-center text-center lg:flex"
          >
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#641B2B]">
              Mughal Xpress
            </span>
            <span className="text-[9px] font-bold tracking-[0.28em] text-[#765D5D] uppercase">
              GOOD FOOD • GREAT MOOD
            </span>
          </Link>

          {/* Right: Desktop Links + Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/devils-den"
              aria-label="Enter Devil's Den"
              className="inline-flex items-center gap-1 rounded-full bg-[#0D0B0D] px-2.5 py-1.5 font-display text-[10px] font-extrabold tracking-wider text-[#FF4545] uppercase transition hover:bg-[#300B15] lg:hidden"
            >
              <Flame className="h-3 w-3" />
              <span>Devil&apos;s Den</span>
            </Link>
            <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary right">
              {RIGHT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-bold tracking-[0.14em] uppercase transition ${
                    link.isDen
                      ? "inline-flex items-center gap-1 rounded-full bg-[#0D0B0D] px-3 py-1.5 text-[#FF4545] hover:bg-[#300B15]"
                      : "text-[#32151D] hover:text-[#641B2B]"
                  }`}
                >
                  {link.isDen && <Flame className="h-3 w-3" />}
                  {link.label}
                </Link>
              ))}
            </nav>

            {onSearchClick ? (
              <button
                type="button"
                onClick={onSearchClick}
                aria-label="Search dishes"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#F2E7D5]/60 text-[#32151D] transition hover:border-[#641B2B] hover:text-[#641B2B]"
              >
                <Search className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/menu"
                aria-label="Search menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#F2E7D5]/60 text-[#32151D] transition hover:border-[#641B2B] hover:text-[#641B2B]"
              >
                <Search className="h-4 w-4" />
              </Link>
            )}

            <Link
              href="/saved"
              aria-label="Saved dishes"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#F2E7D5]/60 text-[#32151D] transition hover:border-[#641B2B] hover:text-[#641B2B]"
            >
              <User className="h-4 w-4" />
            </Link>

            <Link
              href="/menu"
              className="hidden rounded-full bg-[#641B2B] px-5 py-2.5 font-display text-[11px] font-bold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347] sm:inline-flex"
            >
              Order Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#641B2B] text-[#FFF9F0] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* GSAP Clip-Path Staggered Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuOverlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#3D101C] text-[#FFF9F0] lg:hidden"
          >
            <div className="mx-menu-revealer flex min-h-full flex-col justify-between bg-[#3D101C] p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-extrabold tracking-tight">
                  MUGHAL XPRESS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#641B2B] text-[#FFF9F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="my-8 flex flex-col gap-4" aria-label="Mobile navigation">
                {[
                  { label: "Home", href: "/", img: DISH_IMAGES.chicken65Biryani },
                  { label: "Menu", href: "/menu", img: DISH_IMAGES.chickenDumBiryani },
                  { label: "Combos", href: "/menu/combos", img: DISH_IMAGES.chickenManchurian },
                  { label: "Devil's Den", href: "/devils-den", img: DISH_IMAGES.chickenTikka, isDen: true },
                  { label: "Our Story", href: "/about", img: DISH_IMAGES.muttonGheeRoastBiryani },
                  { label: "Offers", href: "/offers", img: DISH_IMAGES.apolloFish },
                  { label: "Contact", href: "/contact", img: DISH_IMAGES.butterGarlicNaan },
                ].map((link, idx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center gap-4 border-b border-[#641B2B]/60 pb-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#DCC9B8]">
                      0{idx + 1}
                    </span>
                    <img
                      src={link.img}
                      alt=""
                      aria-hidden="true"
                      className="mx-menu-item-media h-12 w-12 shrink-0 rounded-[10px] object-cover"
                    />
                    <span
                      className={`mx-menu-item-copy font-display text-2xl font-extrabold tracking-tight transition ${
                        link.isDen
                          ? "text-[#FF4545]"
                          : "text-[#FFF9F0] group-hover:text-[#F2E7D5]"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="border-t border-[#8E3347]/40 pt-4">
                <p className="text-xs tracking-[0.2em] text-[#DCC9B8] uppercase">
                  GOOD FOOD. GREAT MOOD.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
