import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";

export default function AccountOrdersPage() {
  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />
      <main className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/account" className="text-xs font-bold text-[#641B2B] uppercase hover:underline">
          ← Back to Account
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold">My Orders</h1>

        <div className="mt-8 rounded-[22px] border border-dashed border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 text-[#641B2B]" />
          <p className="mt-3 font-display text-lg font-bold">
            Your next favourite order hasn&apos;t happened yet.
          </p>
          <Link
            href="/menu"
            className="mt-5 inline-flex rounded-full bg-[#641B2B] px-6 py-2.5 font-display text-xs font-bold text-[#FFF9F0] uppercase"
          >
            EXPLORE THE MENU
          </Link>
        </div>
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
