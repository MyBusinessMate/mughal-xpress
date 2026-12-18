"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  loadStoredPosts,
  saveStoredPosts,
  type BlogPostRecord,
} from "@/lib/blog/posts";
import { ConfirmModal } from "@/components/storehouse/ConfirmModal";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseBlogListPage() {
  const { showToast } = useStorehouse();
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "published">("all");
  const [toDelete, setToDelete] = useState<BlogPostRecord | null>(null);

  useEffect(() => {
    setPosts(loadStoredPosts());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q)) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      return true;
    });
  }, [posts, query, statusFilter]);

  const handleDelete = () => {
    if (!toDelete) return;
    const next = posts.filter((p) => p.id !== toDelete.id);
    setPosts(next);
    saveStoredPosts(next);
    showToast(`"${toDelete.title}" deleted.`, "info");
    setToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Blog Posts</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Create, edit, and publish articles for /blog.
          </p>
        </div>
        <Link
          href="/storehouse/blogs/new"
          className="inline-flex items-center justify-center rounded-md bg-[#641B2B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4e1421]"
        >
          + New Blog Post
        </Link>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by headline..."
          className="w-full rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-xs focus:border-[#641B2B] focus:outline-none sm:w-64"
        />
        <div className="flex rounded-md border border-[#EAEAEA] bg-white p-0.5 text-xs">
          {(["all", "draft", "published"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded px-3 py-1.5 font-medium capitalize ${
                statusFilter === tab
                  ? "bg-[#641B2B] text-white"
                  : "text-[#787774] hover:text-[#111111]"
              }`}
            >
              {tab === "all" ? "All" : tab === "draft" ? "Drafts" : "Published"}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Table */}
      <div className="overflow-x-auto rounded-lg border border-[#EAEAEA] bg-white">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#787774]">
            No blog posts match your filter.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#EAEAEA] bg-[#F7F6F3] text-[#787774]">
              <tr>
                <th className="px-4 py-3 font-medium">Headline</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-[#F7F6F3]/60">
                  <td className="px-4 py-3 font-medium text-[#111111]">
                    {post.title}
                  </td>
                  <td className="px-4 py-3 text-[#787774]">
                    {post.category || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                        post.status === "published"
                          ? "bg-[#EDF3EC] text-[#346538]"
                          : "bg-[#FBF3DB] text-[#956400]"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#787774]">
                    {(post.published_at || post.updated_at).slice(0, 10)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/storehouse/blogs/${post.id}`}
                        className="rounded border border-[#EAEAEA] px-2.5 py-1 text-[11px] font-medium hover:bg-[#F7F6F3]"
                      >
                        Edit
                      </Link>
                      <Link
                        href={
                          post.status === "draft"
                            ? `/blog/${post.slug}?preview=1`
                            : `/blog/${post.slug}`
                        }
                        target="_blank"
                        className="rounded border border-[#EAEAEA] px-2.5 py-1 text-[11px] hover:bg-[#F7F6F3]"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => setToDelete(post)}
                        className="rounded border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#9F2F2D] hover:bg-[#FDEBEC]"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmModal
        open={Boolean(toDelete)}
        title="Delete Blog Post"
        description={`Are you sure you want to delete "${toDelete?.title}"?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
