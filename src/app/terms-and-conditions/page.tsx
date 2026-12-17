import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Mughal Xpress",
  description:
    "Read the Terms and Conditions for using the Mughal Xpress and Devil's Den website.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xs text-[#765D5D]">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#32151D]">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              1. Menu &amp; Pricing Information
            </h2>
            <p>
              Dish descriptions, imagery, and pricing displayed on Mughal Xpress and
              Devil&apos;s Den are for informational and discovery purposes and may vary by
              availability or delivery partner.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              2. External Ordering
            </h2>
            <p>
              All online food orders are fulfilled through configured third-party delivery
              platforms (such as Swiggy or Zomato). Order fulfilment, delivery timelines, and
              payments are handled directly by those platforms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              3. Intellectual Property
            </h2>
            <p>
              All Mughal Xpress and Devil&apos;s Den brand names, photography, and custom
              designs on this website remain the property of Mughal Xpress.
            </p>
          </section>
        </div>
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
