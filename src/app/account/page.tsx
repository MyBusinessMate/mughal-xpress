"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Heart,
  MapPin,
  Award,
  Tag,
  Sliders,
  Settings,
  HelpCircle,
  Shield,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { useSaved } from "@/context/SavedContext";

const ACCOUNT_LINKS = [
  { label: "My Orders", href: "/account/orders", icon: ShoppingBag },
  { label: "Saved Dishes", href: "/account/saved", icon: Heart },
  { label: "Saved Addresses", href: "/account/addresses", icon: MapPin },
  { label: "My Rewards", href: "/account/rewards", icon: Award },
  { label: "My Coupons", href: "/offers", icon: Tag },
  { label: "Food Preferences", href: "/menu", icon: Sliders },
  { label: "Account Settings", href: "/account", icon: Settings },
  { label: "Help & Support", href: "/contact", icon: HelpCircle },
  { label: "Privacy", href: "/about", icon: Shield },
];

export default function AccountPage() {
  const { savedIds } = useSaved();

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />

      <main className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Profile Overview */}
        <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#641B2B] font-display text-xl font-extrabold text-[#FFF9F0]">
              MX
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#32151D]">
                Guest Diner
              </h1>
              <p className="text-xs text-[#765D5D]">
                {savedIds.length} saved {savedIds.length === 1 ? "dish" : "dishes"}
              </p>
            </div>
          </div>
          <Link
            href="/menu"
            className="inline-flex w-fit rounded-full bg-[#641B2B] px-5 py-2.5 font-display text-xs font-bold text-[#FFF9F0] uppercase"
          >
            Explore Menu
          </Link>
        </div>

        {/* Account Navigation */}
        <div className="mt-6 overflow-hidden rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0]">
          <ul className="divide-y divide-[#DCC9B8]/60">
            {ACCOUNT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between px-5 py-4 transition hover:bg-[#F2E7D5]/60"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-[#641B2B]" />
                      <span className="font-display text-sm font-bold text-[#32151D]">
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#765D5D]" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
