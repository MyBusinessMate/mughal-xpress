import type { Metadata } from "next";
import { MapPin, Phone, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { SITE_CONFIG } from "@/data/site-config";
import { SECTION_IMAGES } from "@/data/assets";
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Mughal Xpress | Location & Directions",
  description:
    "Find Mughal Xpress, explore our location and access available contact and direction information.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          name: "Contact Mughal Xpress | Location & Directions",
          url: `${SITE_URL}/contact`,
        }}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
          Contact
        </span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Find Mughal Xpress
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#641B2B]" />
              <div>
                <h2 className="font-display text-sm font-extrabold uppercase">Location</h2>
                <p className="mt-1 text-sm text-[#765D5D]">
                  {SITE_CONFIG.location.address ||
                    "Verified restaurant address will appear here once configured."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#641B2B]" />
              <div>
                <h2 className="font-display text-sm font-extrabold uppercase">Opening Hours</h2>
                <p className="mt-1 text-sm text-[#765D5D]">
                  {SITE_CONFIG.location.hours || "Opening hours not yet configured."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#641B2B]" />
              <div>
                <h2 className="font-display text-sm font-extrabold uppercase">Phone</h2>
                <p className="mt-1 text-sm text-[#765D5D]">
                  {SITE_CONFIG.location.phone || "Contact number not yet configured."}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[#DCC9B8]">
            <img
              src={SECTION_IMAGES.restaurantAtmosphere}
              alt="Mughal Xpress Restaurant"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
