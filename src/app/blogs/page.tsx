"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MughalFooter } from "@/components/MughalFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { useStorehouse } from "@/context/StorehouseContext";

export default function BlogsPage() {
  const { blogs } = useStorehouse();
  const published = blogs.filter((b) => b.status === "published");

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />
      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          Mughal Xpress Stories
        </h1>
        <p className="mt-2 text-sm text-[#765D5D]">
          Stories from our kitchen, recipes, and food culture.
        </p>

        {published.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center text-sm text-[#765D5D]">
            No published articles yet.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {published.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] transition-transform hover:-translate-y-0.5"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#641B2B]">
                    {post.category}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[#32151D]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#765D5D]">
                    {post.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
