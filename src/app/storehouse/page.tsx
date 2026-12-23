"use client";

import React from "react";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";
import { useActiveStorehouseBrand } from "@/components/storehouse/BrandSwitcher";
import { DEVILS_DEN_CATEGORIES, DEVILS_DEN_DRINKS } from "@/data/wolfies-den";
import { WOLFIES_EVENTS } from "@/data/wolfies-events";
import { WOLFIES_GALLERY_ITEMS } from "@/components/WolfiesDenGallery";

export default function StorehouseOverviewPage() {
  const { dishes, blogs, dealBanners, activity, temporaryTheme } = useStorehouse();
  const { activeBrand, brandConfig } = useActiveStorehouseBrand();

  const isWolfis = activeBrand === "wolfies-den";

  const stats = isWolfis
    ? [
        { label: "Menu Categories", value: DEVILS_DEN_CATEGORIES.length },
        { label: "Menu Items", value: DEVILS_DEN_DRINKS.length },
        { label: "Upcoming Events", value: WOLFIES_EVENTS.filter((e) => e.status === "upcoming").length },
        { label: "Total Events", value: WOLFIES_EVENTS.length },
        { label: "Gallery Images", value: WOLFIES_GALLERY_ITEMS.length },
        { label: "Published Blogs", value: 0 },
      ]
    : [
        { label: "Total Dishes", value: dishes.length },
        { label: "Published Dishes", value: dishes.filter((d) => d.isPublished).length },
        { label: "Hidden Dishes", value: dishes.filter((d) => !d.isPublished).length },
        { label: "Menu Book Dishes", value: dishes.filter((d) => d.isPublished && d.showInMenuBook).length },
        { label: "Total Blog Posts", value: blogs.length },
        { label: "Published Blog Posts", value: blogs.filter((b) => b.status === "published").length },
      ];

  const quickActions = isWolfis
    ? [
        { label: "Manage Events", href: `/storehouse/events?brand=wolfies-den` },
        { label: "Manage Gallery", href: `/storehouse/gallery?brand=wolfies-den` },
        { label: "View Public Rooftop Site", href: "/" },
        { label: "View Public Events", href: "/wolfies-den/events" },
        { label: "General Settings", href: `/storehouse/settings?brand=wolfies-den` },
      ]
    : [
        { label: "Add New Dish", href: `/storehouse/menu/new?brand=mughal-xpress` },
        { label: "Manage Menu Book", href: `/storehouse/menu-book?brand=mughal-xpress` },
        { label: "Update Deal of the Day", href: `/storehouse/deal-of-the-day?brand=mughal-xpress` },
        { label: "Edit Business Information", href: `/storehouse/business-information?brand=mughal-xpress` },
        { label: "Create Blog Post", href: `/storehouse/blogs?brand=mughal-xpress` },
        { label: "Customize Website Colours", href: "/color" },
      ];

  const activeBanners = isWolfis ? 0 : dealBanners.filter((b) => b.active && !b.isDraft).length;

  return (
    <div className="space-y-8">
      {/* Brand-Aware Welcome */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-6 sm:flex-row sm:items-end">
        <div className="flex items-center gap-3.5">
          <img
            src={brandConfig.icon}
            alt={brandConfig.displayName}
            className="h-11 w-11 shrink-0 rounded-full border border-[#EAEAEA] object-cover"
          />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#111111]">
              {brandConfig.displayName} Control Centre
            </h1>
            <p className="mt-1 text-sm text-[#787774]">
              {brandConfig.description}
            </p>
          </div>
        </div>
        <Link
          href={isWolfis ? "/storehouse/events?brand=wolfies-den" : "/storehouse/menu/new?brand=mughal-xpress"}
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          style={{ backgroundColor: brandConfig.primaryColour }}
        >
          {isWolfis ? "+ Add New Event" : "+ Add New Dish"}
        </Link>
      </div>

      {/* Stats */}
      <section aria-label={`${brandConfig.displayName} overview statistics`}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-[#EAEAEA] bg-white p-4"
            >
              <div className="text-xs font-medium text-[#787774]">{s.label}</div>
              <div className="mt-2 text-2xl font-semibold text-[#111111]">{s.value}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 lg:col-span-1">
          <h2 className="text-sm font-semibold text-[#111111]">Quick Actions</h2>
          <div className="mt-4 flex flex-col gap-2">
            {quickActions.map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="flex items-center justify-between rounded-md border border-[#EAEAEA] px-3 py-2 text-sm text-[#2F3437] hover:bg-[#F7F6F3]"
              >
                <span>{a.label}</span>
                <span className="text-xs text-[#787774]">→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#111111]">Recent Activity</h2>
            <Link
              href={`/storehouse/activity?brand=${activeBrand}`}
              className="text-xs font-medium hover:underline"
              style={{ color: brandConfig.primaryColour }}
            >
              View All
            </Link>
          </div>
          {isWolfis ? (
            <div className="mt-6 rounded-md border border-dashed border-[#EAEAEA] p-5 text-center text-xs text-[#787774]">
              No activity recorded for Wolfi&apos;s Den yet.
            </div>
          ) : (
            <>
              <p className="mt-1 text-[11px] text-[#787774]">
                Mughal Xpress session activity.
              </p>
              <ul className="mt-4 divide-y divide-[#EAEAEA]">
                {activity.slice(0, 5).map((entry) => (
                  <li key={entry.id} className="py-2.5 text-xs">
                    <div className="font-medium text-[#111111]">{entry.action}</div>
                    <div className="mt-0.5 flex items-center justify-between text-[#787774]">
                      <span>{entry.item}</span>
                      <span>{entry.timestamp}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {/* Brand Website Status */}
        <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 lg:col-span-1">
          <h2 className="text-sm font-semibold text-[#111111]">Website Status</h2>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <dt className="text-[#787774]">Active Brand</dt>
              <dd className="font-medium text-[#111111]">{brandConfig.displayName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#787774]">Public URL</dt>
              <dd className="font-mono text-[#111111]">{brandConfig.publicBasePath}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#787774]">Active Banners</dt>
              <dd className="font-medium text-[#111111]">{activeBanners}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#787774]">Temp Theme</dt>
              <dd className="font-medium text-[#111111]">
                {temporaryTheme ? "Active" : "Default"}
              </dd>
            </div>
          </dl>
          <Link
            href={brandConfig.publicBasePath}
            target="_blank"
            className="mt-5 inline-flex w-full items-center justify-center rounded-md border border-[#EAEAEA] px-3 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Open {brandConfig.displayName} ↗
          </Link>
        </section>
      </div>
    </div>
  );
}
