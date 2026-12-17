"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, Tag, Flame, Heart } from "lucide-react";

const ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Menu", href: "/menu", icon: UtensilsCrossed },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "Devil's Den", href: "/devils-den", isDen: true, icon: Flame },
  { label: "Saved", href: "/saved", icon: Heart },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  if (pathname?.startsWith("/devils-den")) return null;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCC9B8] bg-[#FFF9F0]/95 px-2 pt-2 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition active:scale-95 ${
                active ? "text-[#641B2B]" : "text-[#765D5D] hover:text-[#32151D]"
              }`}
            >
              <Icon className={`h-5 w-5 ${item.href === "/devils-den" ? "text-[#E52B38]" : ""}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
