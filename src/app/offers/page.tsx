import type { Metadata } from "next";
import { Tag } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ArrangeTheGrid } from "@/components/ArrangeTheGrid";
import { SITE_CONFIG } from "@/data/site-config";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Offers & Campaigns | Mughal Xpress",
  description:
    "Explore current offers and interactive campaigns at Mughal Xpress.",
  path: "/offers",
});

export default function OffersPage() {
  const activeOffers = SITE_CONFIG.offers.filter((o) => o.active);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Offers", path: "/offers" },
        ])}
      />
      <Navbar />

      <main className="mx-auto max-w-[1320px] space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
            Promotions
          </span>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Active Offers &amp; Rewards
          </h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {activeOffers.map((offer) => (
            <div
              key={offer.id}
              className="rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6"
            >
              <div className="flex items-center gap-2 text-[#641B2B]">
                <Tag className="h-4 w-4" />
                <span className="font-display text-xs font-extrabold tracking-widest uppercase">
                  {offer.code}
                </span>
              </div>
              <h2 className="mt-2 font-display text-xl font-extrabold">{offer.title}</h2>
              <p className="mt-1 text-sm text-[#765D5D]">{offer.description}</p>
              <p className="mt-3 text-xs text-[#765D5D]">{offer.conditions}</p>
            </div>
          ))}
        </div>

        <ArrangeTheGrid />
      </main>

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
