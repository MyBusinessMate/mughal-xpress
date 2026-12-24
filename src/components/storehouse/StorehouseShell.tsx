"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStorehouse } from "@/context/StorehouseContext";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES } from "@/data/menu";
import {
  BrandSwitcher,
  useActiveStorehouseBrand,
} from "@/components/storehouse/BrandSwitcher";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const MAIN_NAV: NavItem[] = [
  {
    label: "Overview",
    href: "/storehouse",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: "Menu Management",
    href: "/storehouse/menu",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    label: "Menu Book",
    href: "/storehouse/menu-book",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    label: "Deal of the Day",
    href: "/storehouse/deal-of-the-day",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.5 5.8 21 7 14 2 9.3 9 8.5 12 2" />
      </svg>
    ),
  },
  {
    label: "Blog Management",
    href: "/storehouse/blogs",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    label: "Theme & Colours",
    href: "/storehouse/theme",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    label: "Media Library",
    href: "/storehouse/media",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
  {
    label: "Activity & History",
    href: "/storehouse/activity",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    ),
  },
];

const SETTINGS_NAV: NavItem[] = [
  {
    label: "Business Information",
    href: "/storehouse/business-information",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
      </svg>
    ),
  },
  {
    label: "Delivery Partners",
    href: "/storehouse/delivery-partners",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 17h4V5H2v12h3m15 0h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" />
        <circle cx="7.5" cy="17.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Live Colour Editor",
    href: "/color",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    label: "General Settings",
    href: "/storehouse/settings",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export function StorehouseShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dishes, blogs } = useStorehouse();
  const { signOut } = useAuth();
  const { activeBrand, setActiveBrand, brandConfig } = useActiveStorehouseBrand();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const visibleMainNav: NavItem[] = useMemo(() => {
    const base = MAIN_NAV.filter((item) => {
      if (item.href === "/storehouse/menu-book") return brandConfig.enabledFeatures.menuBook;
      return true;
    });
    const extras: NavItem[] = [];
    if (brandConfig.enabledFeatures.events) {
      extras.push({
        label: "Events",
        href: "/storehouse/events",
        icon: (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        ),
      });
    }
    if (brandConfig.enabledFeatures.gallery) {
      extras.push({
        label: "Gallery",
        href: "/storehouse/gallery",
        icon: (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        ),
      });
    }
    return [...base, ...extras];
  }, [brandConfig.enabledFeatures]);

  const currentTitle = useMemo(() => {
    const all = [...MAIN_NAV, ...SETTINGS_NAV];
    const match = all.find((item) =>
      item.href === "/storehouse"
        ? pathname === "/storehouse"
        : pathname.startsWith(item.href)
    );
    return match?.label ?? "Storehouse";
  }, [pathname]);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    const dishHits = dishes
      .filter((d) => d.name.toLowerCase().includes(q))
      .slice(0, 4)
      .map((d) => ({
        label: d.name,
        type: "Dish",
        href: `/storehouse/menu/${d.id}`,
      }));
    const blogHits = blogs
      .filter((b) => b.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((b) => ({
        label: b.title,
        type: "Blog",
        href: `/storehouse/blogs`,
      }));
    const catHits = CATEGORIES.filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 2)
      .map((c) => ({
        label: c.name,
        type: "Category",
        href: `/storehouse/menu?category=${c.slug}`,
      }));
    return [...dishHits, ...blogHits, ...catHits];
  }, [search, dishes, blogs]);

  const navContent = (
    <div className="flex h-full flex-col justify-between py-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-4">
          <Link href="/storehouse" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F30805] text-xs font-bold text-white">
              SH
            </span>
            {!collapsed && (
              <div>
                <div className="text-sm font-semibold tracking-tight text-[#111111]">
                  Storehouse
                </div>
                <div className="text-[11px] text-[#787774]">{brandConfig.displayName}</div>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="hidden rounded p-1 text-[#787774] hover:bg-[#EAEAEA]/60 lg:block"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={collapsed ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6"} />
            </svg>
          </button>
        </div>

        <div className="px-3">
          <BrandSwitcher
            activeBrand={activeBrand}
            onSelect={setActiveBrand}
            collapsed={collapsed}
          />
        </div>

        <nav aria-label="Storehouse main navigation" className="space-y-1 px-2">
          {!collapsed && (
            <div className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-[#787774]">
              Workspace
            </div>
          )}
          {visibleMainNav.map((item) => {
            const active =
              item.href === "/storehouse"
                ? pathname === "/storehouse"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[#F30805] font-medium text-white"
                    : "text-[#2F3437] hover:bg-[#EAEAEA]/60"
                }`}
                title={collapsed ? item.label : undefined}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <nav aria-label="Storehouse settings navigation" className="space-y-1 px-2">
          {!collapsed && (
            <div className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-[#787774]">
              Settings
            </div>
          )}
          {SETTINGS_NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[#F30805] font-medium text-white"
                    : "text-[#2F3437] hover:bg-[#EAEAEA]/60"
                }`}
                title={collapsed ? item.label : undefined}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {!collapsed && (
        <div className="mx-3 rounded-lg border border-[#EAEAEA] bg-[#F7F6F3] p-3">
          <div className="text-xs font-semibold text-[#2F3437]">Frontend Prototype</div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#787774]">
            Changes are stored in memory for this session. Firebase will be connected later.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F6F3] text-[#2F3437]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-[#EAEAEA] bg-white transition-all duration-200 lg:block ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 border-r border-[#EAEAEA] bg-white overflow-y-auto">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[#EAEAEA] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md border border-[#EAEAEA] p-1.5 text-[#2F3437] lg:hidden"
              aria-label="Open navigation menu"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2 text-sm">
              <Link href="/storehouse" className="text-[#787774] hover:text-[#111111]">
                Storehouse
              </Link>
              <span className="text-[#EAEAEA]">/</span>
              <span className="font-medium text-[#111111]">{currentTitle}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Global Search */}
            <div className="relative hidden md:block">
              <input
                type="search"
                maxLength={120}
                value={search}
                onChange={(e) => setSearch(e.target.value.slice(0, 120))}
                placeholder="Search dishes, blogs, categories..."
                className="w-56 rounded-md border border-[#EAEAEA] bg-[#F7F6F3] px-3 py-1.5 text-xs text-[#2F3437] placeholder:text-[#787774] focus:border-[#F30805] focus:bg-white focus:outline-none lg:w-60"
              />
              {searchResults.length > 0 && (
                <div className="absolute right-0 mt-1 w-72 rounded-lg border border-[#EAEAEA] bg-white p-1.5 shadow-sm">
                  {searchResults.map((res, idx) => (
                    <Link
                      key={`${res.href}-${idx}`}
                      href={res.href}
                      onClick={() => setSearch("")}
                      className="flex items-center justify-between rounded px-2.5 py-2 text-xs hover:bg-[#F7F6F3]"
                    >
                      <span className="truncate font-medium text-[#111111]">{res.label}</span>
                      <span className="ml-2 shrink-0 rounded bg-[#F7F6F3] px-1.5 py-0.5 text-[10px] text-[#787774]">
                        {res.type}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={brandConfig.publicBasePath}
              target="_blank"
              className="whitespace-nowrap rounded-md border border-[#EAEAEA] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#2F3437] hover:bg-[#F7F6F3] sm:px-3 sm:text-xs"
            >
              <span className="hidden sm:inline">{brandConfig.displayName} </span>↗
            </Link>
            <button
              type="button"
              onClick={() => signOut()}
              className="whitespace-nowrap rounded-md border border-[#EAEAEA] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#9F2F2D] hover:bg-[#FDEBEC] sm:px-3 sm:text-xs"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
