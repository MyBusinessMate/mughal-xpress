"use client";

import React from "react";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseOverviewPage() {
  const { dishes, blogs, dealBanners, activity, temporaryTheme } = useStorehouse();

  const totalDishes = dishes.length;
  const publishedDishes = dishes.filter((d) => d.isPublished).length;
  const hiddenDishes = totalDishes - publishedDishes;
  const menuBookDishes = dishes.filter((d) => d.isPublished && d.showInMenuBook).length;
  const totalBlogs = blogs.length;
  const publishedBlogs = blogs.filter((b) => b.status === "published").length;
  const activeBanners = dealBanners.filter((b) => b.active && !b.isDraft).length;

  const stats = [
    { label: "Total Dishes", value: totalDishes },
    { label: "Published Dishes", value: publishedDishes },
    { label: "Hidden Dishes", value: hiddenDishes },
    { label: "Menu Book Dishes", value: menuBookDishes },
    { label: "Total Blog Posts", value: totalBlogs },
    { label: "Published Blog Posts", value: publishedBlogs },
  ];

  const quickActions = [
    { label: "Add New Dish", href: "/storehouse/menu/new" },
    { label: "Manage Menu Book", href: "/storehouse/menu-book" },
    { label: "Update Deal of the Day", href: "/storehouse/deal-of-the-day" },
    { label: "Edit Business Information", href: "/storehouse/business-information" },
    { label: "Create Blog Post", href: "/storehouse/blogs" },
    { label: "Customize Website Colours", href: "/color" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111111]">
            Welcome to Storehouse
          </h1>
          <p className="mt-1 text-sm text-[#787774]">
            Manage your Mughal Xpress website, menu, content and brand settings from one place.
          </p>
        </div>
        <Link
          href="/storehouse/menu/new"
          className="inline-flex items-center justify-center rounded-md bg-[#641B2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#4e1421]"
        >
          + Add New Dish
        </Link>
      </div>

      {/* Stats */}
      <section aria-label="Overview statistics">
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
              href="/storehouse/activity"
              className="text-xs font-medium text-[#641B2B] hover:underline"
            >
              View All
            </Link>
          </div>
          <p className="mt-1 text-[11px] text-[#787774]">
            Prototype session activity (not persisted to a database).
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
        </section>

        {/* Website Status */}
        <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 lg:col-span-1">
          <h2 className="text-sm font-semibold text-[#111111]">Website Status</h2>
          <p className="mt-1 text-[11px] text-[#787774]">
            Local prototype state indicators.
          </p>
          <dl className="mt-4 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
              <dt className="text-[#787774]">Menu Data</dt>
              <dd className="rounded-full bg-[#EDF3EC] px-2.5 py-0.5 font-medium text-[#346538]">
                {publishedDishes} Published
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
              <dt className="text-[#787774]">Menu Book</dt>
              <dd className="rounded-full bg-[#EDF3EC] px-2.5 py-0.5 font-medium text-[#346538]">
                {Math.ceil(menuBookDishes / 5)} Pages (5/page)
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
              <dt className="text-[#787774]">Deal of the Day</dt>
              <dd className="rounded-full bg-[#FBF3DB] px-2.5 py-0.5 font-medium text-[#956400]">
                {activeBanners > 0 ? `${activeBanners} Active` : "Inactive"}
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
              <dt className="text-[#787774]">Blog</dt>
              <dd className="rounded-full bg-[#EDF3EC] px-2.5 py-0.5 font-medium text-[#346538]">
                {publishedBlogs} Published
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#787774]">Theme</dt>
              <dd className="rounded-full bg-[#E1F3FE] px-2.5 py-0.5 font-medium text-[#1F6C9F]">
                {temporaryTheme ? "Temporary Preview" : "Brand Default"}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
