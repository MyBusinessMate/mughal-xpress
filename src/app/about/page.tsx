import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { SECTION_IMAGES } from "@/data/assets";
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "About Mughal Xpress | Our Story & Food Experience",
  description:
    "Get to know Mughal Xpress, explore our story and discover more about the food and experience behind our brand.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#EDE0CB] text-[#000000]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#webpage`,
          name: "About Mughal Xpress | Our Story & Food Experience",
          url: `${SITE_URL}/about`,
        }}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#F30805] uppercase">
            Our Story
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            The Story Behind Mughal Xpress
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
          <div className="rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#000000]">
              Food Philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#765D5D] sm:text-base">
              Every handi, skewer, and wok-tossed plate is built around bold spice, generous
              portions, and flavours worth coming back for.
            </p>
          </div>

          <div className="rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#000000]">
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
            className="inline-flex items-center gap-2 rounded-full bg-[#F30805] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase hover:bg-[#C90603]"
          >
            Explore The Menu <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#F30805] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#F30805] uppercase hover:bg-[#F6EFE3]"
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
