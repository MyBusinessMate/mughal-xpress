"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MughalFooter } from "@/components/MughalFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { loadStoredPosts, type BlogPostRecord } from "@/lib/blog/posts";
import { SITE_URL, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

function renderContentBlocks(markdown: string) {
  return markdown.split("\n\n").map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={idx} className="mt-6 font-display text-xl font-bold text-[#32151D]">
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="mt-8 font-display text-2xl font-bold text-[#32151D]">
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }
    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((l) => l.replace(/^-\s+/, ""));
      return (
        <ul key={idx} className="mt-4 list-disc space-y-1.5 pl-6 text-sm text-[#32151D]">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="mt-4 text-base leading-relaxed text-[#32151D]">
        {trimmed}
      </p>
    );
  });
}

export default function PublicBlogPostPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params?.slug as string;
  const isPreview = searchParams?.get("preview") === "1";

  const [post, setPost] = useState<BlogPostRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const all = loadStoredPosts();
    const found = all.find((p) => p.slug === slug);
    if (found && (found.status === "published" || isPreview)) {
      setPost(found);
      document.title = `${found.meta_title} | Mughal Xpress`;
    } else {
      setPost(null);
    }
    setLoaded(true);
  }, [slug, isPreview]);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-12">Loading...</main>
        <MughalFooter />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="font-display text-3xl font-bold">404 — Post Not Found</h1>
          <p className="mt-2 text-sm text-[#765D5D]">
            This article is either unpublished or does not exist.
          </p>
          <Link
            href="/blog"
            className="mt-6 inline-block rounded-full bg-[#641B2B] px-6 py-2.5 text-xs font-bold text-[#FFF9F0]"
          >
            Back to Blog
          </Link>
        </main>
        <MughalFooter />
        <MobileBottomNav />
      </div>
    );
  }

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description || post.title,
    image: post.featured_image_url
      ? post.featured_image_url.startsWith("http")
        ? post.featured_image_url
        : `${SITE_URL}${post.featured_image_url}`
      : undefined,
    datePublished: post.published_at || post.updated_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author_name,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": post.canonical_url,
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <article>
          <Link href="/blog" className="text-xs font-semibold text-[#641B2B] hover:underline">
            ← All Posts
          </Link>
          {post.status === "draft" && (
            <span className="ml-3 rounded-full bg-[#FBF3DB] px-2.5 py-0.5 text-[11px] font-medium text-[#956400]">
              Draft Preview
            </span>
          )}
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-3 text-xs text-[#765D5D]">
            By {post.author_name} · {post.reading_time} min read ·{" "}
            {(post.published_at || post.updated_at).slice(0, 10)}
          </div>
          {post.featured_image_url && (
            <div className="mt-6 aspect-[1200/630] overflow-hidden rounded-2xl border border-[#DCC9B8]">
              <img
                src={post.featured_image_url}
                alt={post.featured_image_alt || post.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="mt-6">{renderContentBlocks(post.content)}</div>
        </article>
      </main>
      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
