import Link from "next/link";
import { Flame } from "lucide-react";
import { CATEGORIES } from "@/data/menu";
import { DISH_IMAGES } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

export function MughalFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D]">
      <div className="mx-auto max-w-[1360px] px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pb-10">
        {/* Top Row: Brand Intro + 4 Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Intro */}
          <div className="space-y-3 lg:col-span-1">
            <p className="font-display text-base font-extrabold text-[#32151D]">
              Mughal Xpress
            </p>
            <p className="text-xs leading-relaxed text-[#765D5D]">
              Good Food. Great Mood. Legendary biryanis, char-grilled starters, and bold
              flavours crafted to be craved.
            </p>
            <Link
              href="/devils-den"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0B0D] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#FF4545] uppercase transition hover:bg-[#300B15]"
            >
              <Flame className="h-3.5 w-3.5" />
              Devil&apos;s Den
            </Link>
          </div>

          {/* Column 1: About */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-wider text-[#32151D] uppercase">
              About
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
              <li>
                <Link href="/about" className="hover:text-[#641B2B]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-[#641B2B]">
                  Offers &amp; Coupons
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-[#641B2B]">
                  Saved Dishes
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#641B2B]">
                  Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Menu */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-wider text-[#32151D] uppercase">
              Menu
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/menu/${cat.slug}`} className="hover:text-[#641B2B]">
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: More */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-wider text-[#32151D] uppercase">
              More
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#765D5D]">
              {CATEGORIES.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/menu/${cat.slug}`} className="hover:text-[#641B2B]">
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Visit & Connect */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-wider text-[#32151D] uppercase">
              Connect
            </h3>
            <div className="mt-3 space-y-2 text-xs text-[#765D5D]">
              <p>
                {SITE_CONFIG.location.address ||
                  "Address will appear once configured."}
              </p>
              {SITE_CONFIG.location.hours && <p>{SITE_CONFIG.location.hours}</p>}
              {SITE_CONFIG.location.phone && <p>{SITE_CONFIG.location.phone}</p>}
              <Link href="/contact" className="inline-block font-bold text-[#641B2B] hover:underline">
                Contact Us →
              </Link>
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Wordmark with Floating Food Cutouts */}
        <div className="relative mt-14 py-4 text-center">
          {/* Floating Dish Cutouts */}
          <img
            src={DISH_IMAGES.chicken65Biryani}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-4 z-10 hidden h-16 w-16 rounded-full border-2 border-[#FFF9F0] object-cover shadow-lg sm:block md:left-12 md:h-20 md:w-20"
          />
          <img
            src={DISH_IMAGES.chickenTikka}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-4 z-10 hidden h-16 w-16 rounded-full border-2 border-[#FFF9F0] object-cover shadow-lg sm:block md:h-20 md:w-20"
          />
          <img
            src={DISH_IMAGES.butterGarlicNaan}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 right-6 z-10 hidden h-16 w-16 rounded-full border-2 border-[#FFF9F0] object-cover shadow-lg sm:block md:right-14 md:h-20 md:w-20"
          />

          <p className="font-display text-[clamp(2.8rem,10.5vw,8.8rem)] leading-[0.88] font-black tracking-[-0.04em] text-[#641B2B] select-none">
            Mughal Xpress
          </p>
          <p className="font-hand mt-2 text-xl font-bold text-[#765D5D] sm:text-2xl">
            until your next craving.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#DCC9B8] pt-6 text-xs text-[#765D5D] sm:flex-row">
          <span>© {new Date().getFullYear()} Mughal Xpress. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-[#641B2B]">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:text-[#641B2B]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
