import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Mughal Xpress",
  description:
    "Read the Privacy Policy for Mughal Xpress and Devil's Den, including how browser storage and external ordering links are handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[#765D5D]">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#32151D]">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              1. Information We Collect
            </h2>
            <p>
              Mughal Xpress operates as a menu discovery and brand website. We do not process
              direct online payments or store payment card details on this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              2. Browser Storage
            </h2>
            <p>
              We use local browser storage (such as <code>localStorage</code> and{" "}
              <code>sessionStorage</code>) solely to remember your saved dishes, recently
              explored items, popup dismissal preferences, and temporary theme previews.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#641B2B]">
              3. Third-Party Delivery Partners
            </h2>
            <p>
              When you choose to order through external partners such as Swiggy or Zomato, you
              are redirected to their respective platforms, which are governed by their own
              privacy policies.
            </p>
          </section>
        </div>
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
