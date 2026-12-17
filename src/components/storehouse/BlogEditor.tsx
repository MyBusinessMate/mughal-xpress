"use client";

import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  buildAutoFields,
  loadStoredPosts,
  parseRawMarkdown,
  saveStoredPosts,
  slugifyBlog,
  type BlogPostRecord,
} from "@/lib/blog/posts";
import { SITE_URL } from "@/lib/seo";
import { useStorehouse } from "@/context/StorehouseContext";

interface BlogEditorProps {
  mode: "create" | "edit";
  postId?: string;
}

export function BlogEditor({ mode, postId }: BlogEditorProps) {
  const router = useRouter();
  const { showToast } = useStorehouse();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const allPosts = useMemo(() => loadStoredPosts(), []);
  const existing = mode === "edit" ? allPosts.find((p) => p.id === postId) : undefined;

  const [title, setTitle] = useState(existing?.title ?? "");
  const [slug, setSlug] = useState(existing?.slug ?? "");
  const [slugManual, setSlugManual] = useState(mode === "edit");
  const [content, setContent] = useState(existing?.content ?? "");
  const [metaDescription, setMetaDescription] = useState(
    existing?.meta_description ?? ""
  );
  const [featuredImageUrl, setFeaturedImageUrl] = useState(
    existing?.featured_image_url ?? ""
  );
  const [featuredImageAlt, setFeaturedImageAlt] = useState(
    existing?.featured_image_alt ?? ""
  );
  const [category, setCategory] = useState(existing?.category ?? "");
  const [authorName, setAuthorName] = useState(
    existing?.author_name ?? "Mughal Xpress"
  );
  const [status, setStatus] = useState<"draft" | "published">(
    existing?.status ?? "draft"
  );

  const [previewMode, setPreviewMode] = useState(false);
  const [seoOpen, setSeoOpen] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [rawMarkdown, setRawMarkdown] = useState("");

  const cleanSlug = slugifyBlog(slug || title);
  const duplicateSlug = allPosts.some(
    (p) => p.slug === cleanSlug && p.id !== existing?.id
  );

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManual) {
      setSlug(slugifyBlog(val));
    }
  };

  const insertMarkdown = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setContent((c) => `${c}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = content.slice(0, start) + snippet + content.slice(end);
    setContent(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  const handleApplyRawMarkdown = () => {
    const parsed = parseRawMarkdown(rawMarkdown);
    if (parsed.title) {
      setTitle(parsed.title);
      if (!slugManual) setSlug(slugifyBlog(parsed.title));
    }
    if (parsed.meta_description) {
      setMetaDescription(parsed.meta_description);
    }
    setContent(parsed.content);
    setPasteOpen(false);
    setRawMarkdown("");
    showToast("Markdown imported into editor.");
  };

  const handleSave = (targetStatus: "draft" | "published") => {
    if (!title.trim()) {
      showToast("Please enter a Blog Headline.", "error");
      return;
    }
    if (!content.trim()) {
      showToast("Please write some blog content.", "error");
      return;
    }
    if (!authorName.trim()) {
      showToast("Please enter an Author Name.", "error");
      return;
    }

    let finalSlug = cleanSlug || slugifyBlog(title);
    if (duplicateSlug) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }

    const record = buildAutoFields({
      id: existing?.id ?? `post-${Date.now()}`,
      title: title.trim(),
      slug: finalSlug,
      content: content.trim(),
      meta_description: metaDescription.trim().slice(0, 160) || undefined,
      featured_image_url: featuredImageUrl.trim() || undefined,
      featured_image_alt: featuredImageAlt.trim() || undefined,
      category: category.trim() || undefined,
      author_name: authorName.trim(),
      status: targetStatus,
      published_at: existing?.published_at,
    });

    const nextPosts = existing
      ? allPosts.map((p) => (p.id === existing.id ? record : p))
      : [record, ...allPosts];

    saveStoredPosts(nextPosts);
    setStatus(targetStatus);
    showToast(targetStatus === "published" ? "Blog published!" : "Draft saved");
    router.push("/storehouse/blogs");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">
            {mode === "create" ? "New Blog Post" : "Edit Blog Post"}
          </h1>
          <p className="mt-1 text-xs text-[#787774]">
            Write your post on the left and configure publishing on the right.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/storehouse/blogs")}
          className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
        >
          ← Back to Posts
        </button>
      </div>

      {/* 2-Column Editor Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Writing Column */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-[#111111]">
                Blog Headline *
              </label>
              <button
                type="button"
                onClick={() => setPasteOpen(true)}
                className="rounded-md border border-[#EAEAEA] bg-[#F7F6F3] px-3 py-1.5 text-xs font-medium text-[#2F3437] hover:bg-[#EAEAEA]"
              >
                Paste Raw Markdown
              </button>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter your blog headline..."
              className="w-full rounded-md border border-[#EAEAEA] px-3.5 py-2.5 text-base font-medium text-[#111111] focus:border-[#641B2B] focus:outline-none"
            />

            {/* Simple Toolbar + Preview Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#EAEAEA] py-2">
              <div className="flex flex-wrap gap-1">
                {[
                  { label: "Heading", fn: () => insertMarkdown("\n## Heading\n") },
                  { label: "Subheading", fn: () => insertMarkdown("\n### Subheading\n") },
                  { label: "Bold", fn: () => insertMarkdown("**bold text**") },
                  { label: "Link", fn: () => insertMarkdown("[link text](https://)") },
                  { label: "Bullet List", fn: () => insertMarkdown("\n- Item 1\n- Item 2\n") },
                  { label: "Numbered List", fn: () => insertMarkdown("\n1. Step 1\n2. Step 2\n") },
                  {
                    label: "Table",
                    fn: () =>
                      insertMarkdown(
                        "\n| Column 1 | Column 2 |\n| --- | --- |\n| Value 1 | Value 2 |\n"
                      ),
                  },
                  { label: "Image", fn: () => insertMarkdown("![Image description](https://)") },
                ].map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={tool.fn}
                    className="rounded px-2 py-1 text-xs text-[#2F3437] hover:bg-[#F7F6F3]"
                  >
                    {tool.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPreviewMode((p) => !p)}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  previewMode
                    ? "bg-[#641B2B] text-white"
                    : "border border-[#EAEAEA] text-[#2F3437]"
                }`}
              >
                {previewMode ? "Edit" : "Preview"}
              </button>
            </div>

            {previewMode ? (
              <div className="min-h-[320px] whitespace-pre-wrap rounded-md bg-[#F7F6F3] p-4 text-sm leading-relaxed text-[#2F3437]">
                {content || "Nothing to preview yet."}
              </div>
            ) : (
              <textarea
                ref={textareaRef}
                rows={14}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your blog post here..."
                className="w-full rounded-md border border-[#EAEAEA] p-3.5 text-sm leading-relaxed text-[#2F3437] focus:border-[#641B2B] focus:outline-none"
              />
            )}
          </div>
        </div>

        {/* Right Sidebar (3 Chunked Cards) */}
        <div className="space-y-4">
          {/* Card 1: Publish & Category */}
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#111111]">Publish & Category</h2>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "draft" | "published")}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Author Name *</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Kitchen Stories"
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
              />
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleSave("published")}
                className="w-full rounded-md bg-[#641B2B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#4e1421]"
              >
                Publish
              </button>
              <button
                type="button"
                onClick={() => handleSave("draft")}
                className="w-full rounded-md border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
              >
                Save Draft
              </button>
            </div>
          </div>

          {/* Card 2: Cover Image */}
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#111111]">Cover Image</h2>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#CCCCCC] bg-[#F7F6F3] p-4 text-center text-xs text-[#787774] hover:border-[#641B2B]">
              <span>Drop image or click to upload</span>
              <span className="mt-0.5 text-[10px]">1200 × 630 recommended</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setFeaturedImageUrl(URL.createObjectURL(file));
                }}
                className="hidden"
              />
            </label>
            <input
              type="url"
              value={featuredImageUrl}
              onChange={(e) => setFeaturedImageUrl(e.target.value)}
              placeholder="Or paste image URL..."
              className="w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
            />
            {featuredImageUrl && (
              <img
                src={featuredImageUrl}
                alt={featuredImageAlt || "Cover preview"}
                className="aspect-[1200/630] w-full rounded object-cover"
              />
            )}
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">
                Image Description
              </label>
              <input
                type="text"
                value={featuredImageAlt}
                onChange={(e) => setFeaturedImageAlt(e.target.value)}
                placeholder="Describe the image for accessibility"
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
              />
            </div>
          </div>

          {/* Card 3: Search & URL Settings (Collapsed by default) */}
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-5">
            <button
              type="button"
              onClick={() => setSeoOpen((o) => !o)}
              className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#111111]"
            >
              <span>Search & URL Settings</span>
              <span className="text-xs text-[#787774]">{seoOpen ? "−" : "+"}</span>
            </button>

            {seoOpen && (
              <div className="mt-4 space-y-3 border-t border-[#EAEAEA] pt-4">
                <div>
                  <label className="block text-xs font-medium text-[#2F3437]">
                    Web Link (URL)
                    {duplicateSlug && (
                      <span className="ml-1 text-[#9F2F2D]">(Duplicate — will auto-fix)</span>
                    )}
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugManual(true);
                      setSlug(slugifyBlog(e.target.value));
                    }}
                    placeholder="my-blog-post"
                    className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 font-mono text-xs"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#2F3437]">
                    <label>Google Summary</label>
                    <span className="text-[#787774]">{metaDescription.length}/160</span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={160}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder="Short summary for Google search..."
                    className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
                  />
                </div>
                {/* Live Google Search Preview */}
                <div className="rounded-md border border-[#EAEAEA] bg-[#F7F6F3] p-3 text-xs">
                  <div className="text-[11px] text-[#346538] truncate">
                    {SITE_URL}/blog/{cleanSlug || "your-post-url"}
                  </div>
                  <div className="mt-0.5 font-medium text-[#1F6C9F] truncate">
                    {title || "Your Blog Headline"}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#787774] line-clamp-2">
                    {metaDescription || "Your Google summary will appear here."}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Paste Raw Markdown Modal */}
      {pasteOpen && (
        <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl border border-[#EAEAEA] bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#111111]">Paste Raw Markdown</h2>
            <p className="text-xs text-[#787774]">
              Paste a Markdown document. The first `# Heading` becomes your Blog Headline and `Meta Description:` is extracted automatically.
            </p>
            <textarea
              rows={8}
              value={rawMarkdown}
              onChange={(e) => setRawMarkdown(e.target.value)}
              placeholder="# My Blog Headline&#10;Meta Description: Short summary...&#10;&#10;Write body here..."
              className="w-full rounded-md border border-[#EAEAEA] p-3 font-mono text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPasteOpen(false)}
                className="rounded-md border border-[#EAEAEA] px-4 py-2 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyRawMarkdown}
                className="rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white"
              >
                Import Markdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
