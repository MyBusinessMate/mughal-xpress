"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MughalFooter } from "@/components/MughalFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { loadStoredPosts, type BlogPostRecord } from "@/lib/blog/posts";

export default function PublicBlogIndexPage() {
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);

  useEffect(() => {
    setPosts(loadStoredPosts().filter((p) => p.status === "published"));
  }, []);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />
      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          Mughal Xpress Blog
        </h1>
        <p className="mt-2 text-sm text-[#765D5D]">
          Stories from our kitchen, recipes, and food culture.
        </p>

        {posts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center text-sm text-[#765D5D]">
            No published posts yet.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] transition-transform hover:-translate-y-0.5"
              >
                {post.featured_image_url && (
                  <div className="aspect-[1200/630] overflow-hidden">
                    <img
                      src={post.featured_image_url}
                      alt={post.featured_image_alt || post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  {post.category && (
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#641B2B]">
                      {post.category}
                    </div>
                  )}
                  <h2 className="mt-1 font-display text-lg font-bold text-[#32151D]">
                    {post.title}
                  </h2>
                  {post.meta_description && (
                    <p className="mt-2 text-xs leading-relaxed text-[#765D5D]">
                      {post.meta_description}
                    </p>
                  )}
                  <div className="mt-3 text-[11px] text-[#765D5D]">
                    {post.reading_time} min read · {post.author_name}
                  </div>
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
