import Link from "next/link";
import { MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";

export default function AccountAddressesPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />
      <main className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/account" className="text-xs font-bold text-[#641B2B] uppercase hover:underline">
          ← Back to Account
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold">Saved Addresses</h1>

        <div className="mt-8 rounded-[22px] border border-dashed border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center">
          <MapPin className="mx-auto h-8 w-8 text-[#641B2B]" />
          <p className="mt-3 font-display text-lg font-bold">No saved addresses yet.</p>
          <p className="mt-1 text-sm text-[#765D5D]">
            Address management will be available once first-party delivery is connected.
          </p>
        </div>
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
