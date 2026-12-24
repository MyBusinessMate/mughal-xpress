"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useActiveStorehouseBrand } from "@/components/storehouse/BrandSwitcher";
import { CATEGORIES } from "@/data/menu";
import { DEVILS_DEN_CATEGORIES } from "@/data/wolfies-den";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import {
  listBrandDocs,
  upsertBrandDoc,
  deleteBrandDoc,
} from "@/lib/storehouse/repositories/brand.repository";
import { slugifyText } from "@/lib/storehouse/types";

interface BrandCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  isVisible: boolean;
  order: number;
}

export default function StorehouseCategoriesPage() {
  const { activeBrand, brandConfig } = useActiveStorehouseBrand();
  const [categories, setCategories] = useState<BrandCategory[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const seed: BrandCategory[] =
      activeBrand === "wolfies-den"
        ? DEVILS_DEN_CATEGORIES.map((c, idx) => ({
            id: c.slug,
            name: c.name,
            slug: c.slug,
            description: c.description,
            isVisible: true,
            order: idx + 1,
          }))
        : CATEGORIES.map((c, idx) => ({
            id: c.slug,
            name: c.name,
            slug: c.slug,
            description: c.description,
            isVisible: true,
            order: idx + 1,
          }));

    setCategories(seed);

    if (!isFirebaseConfigured()) return;
    listBrandDocs<BrandCategory>(activeBrand, "categories")
      .then((docs) => {
        if (docs.length > 0) setCategories(docs.sort((a, b) => a.order - b.order));
      })
      .catch(() => {});
  }, [activeBrand]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = name.trim();
    if (!trimmed) return;
    const slug = slugifyText(trimmed) || `cat-${Date.now()}`;
    if (categories.some((c) => c.slug === slug)) {
      setError(`Category "${trimmed}" already exists for ${brandConfig.displayName}.`);
      return;
    }
    const next: BrandCategory = {
      id: slug,
      name: trimmed,
      slug,
      description: description.trim(),
      isVisible: true,
      order: categories.length + 1,
    };
    try {
      if (isFirebaseConfigured()) {
        await upsertBrandDoc(activeBrand, "categories", next.id, next);
      }
      setCategories((prev) => [...prev, next]);
      setName("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category.");
    }
  };

  const toggleVisible = async (cat: BrandCategory) => {
    const updated = { ...cat, isVisible: !cat.isVisible };
    try {
      if (isFirebaseConfigured()) {
        await upsertBrandDoc(activeBrand, "categories", updated.id, updated);
      }
      setCategories((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update category.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      if (isFirebaseConfigured()) {
        await deleteBrandDoc(activeBrand, "categories", id);
      }
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete category.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">
          {brandConfig.displayName} — Categories
        </h1>
        <p className="mt-1 text-xs text-[#787774]">
          Dynamic brand-scoped categories stored in Firestore (
          <code>brands/{activeBrand}/categories</code>).
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 rounded-lg border border-[#EAEAEA] bg-white p-4 sm:grid-cols-3 sm:items-end"
      >
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Category Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Signature Specials"
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#8B0000] px-4 py-2 text-xs font-medium text-white hover:bg-[#6B0000]"
        >
          <Plus className="h-3.5 w-3.5" /> Add Category
        </button>
      </form>

      {error && (
        <p className="rounded-md bg-[#FDEBEC] px-3 py-2 text-xs text-[#9F2F2D]">{error}</p>
      )}

      <div className="divide-y divide-[#EAEAEA] rounded-lg border border-[#EAEAEA] bg-white">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-medium text-[#111111]">{cat.name}</p>
              <p className="text-xs text-[#787774]">
                /{cat.slug} {cat.description ? `· ${cat.description}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleVisible(cat)}
                className={`rounded border border-[#EAEAEA] px-2.5 py-1 text-xs font-medium ${
                  cat.isVisible ? "text-[#1B5E20]" : "text-[#787774]"
                }`}
              >
                {cat.isVisible ? "Visible" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                className="rounded border border-[#EAEAEA] p-1.5 text-[#9F2F2D] hover:bg-[#FDEBEC]"
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
