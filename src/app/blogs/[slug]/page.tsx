"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MughalFooter } from "@/components/MughalFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { useStorehouse } from "@/context/StorehouseContext";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { blogs } = useStorehouse();
  const post = blogs.find((b) => b.slug === slug);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {!post ? (
          <div className="rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center">
            <h1 className="font-display text-2xl font-bold">Article Not Found</h1>
            <Link
              href="/blogs"
              className="mt-4 inline-block rounded-full bg-[#641B2B] px-5 py-2 text-xs font-bold text-[#FFF9F0]"
            >
              Back to Stories
            </Link>
          </div>
        ) : (
          <article className="space-y-6">
            <Link href="/blogs" className="text-xs font-semibold text-[#641B2B] hover:underline">
              ← All Stories
            </Link>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
              {post.title}
            </h1>
            <div className="text-xs text-[#765D5D]">
              By {post.author} · {post.publishedAt}
            </div>
            <div className="aspect-[3/2] overflow-hidden rounded-2xl border border-[#DCC9B8]">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="prose prose-sm max-w-none leading-relaxed text-[#32151D]">
              {post.content}
            </div>
          </article>
        )}
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
