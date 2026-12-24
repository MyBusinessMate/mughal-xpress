"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, type CategorySlug } from "@/data/menu";
import { useStorehouse } from "@/context/StorehouseContext";
import {
  getDiscountMetrics,
  getRatingMetrics,
  slugifyText,
  type DishDeliveryPartnerLink,
  type DishMediaItem,
  type RatingDistribution,
  type SpiceLevel,
  type StorehouseDish,
} from "@/lib/storehouse/types";
import { DISH_IMAGES } from "@/data/assets";
import { CloudinaryUploader } from "@/components/storehouse/CloudinaryUploader";

interface DishEditorFormProps {
  mode: "create" | "edit";
  initialDish?: StorehouseDish;
}

const DEFAULT_PARTNERS: DishDeliveryPartnerLink[] = [
  { partnerId: "swiggy", name: "Swiggy", url: "", enabled: true },
  { partnerId: "zomato", name: "Zomato", url: "", enabled: true },
  { partnerId: "toing", name: "Toing", url: "", enabled: false },
  { partnerId: "magicpin", name: "Magicpin", url: "", enabled: false },
];

export function DishEditorForm({ mode, initialDish }: DishEditorFormProps) {
  const router = useRouter();
  const { dishes, addDish, updateDish, showToast } = useStorehouse();

  const [name, setName] = useState(initialDish?.name ?? "");
  const [slug, setSlug] = useState(initialDish?.slug ?? "");
  const [slugEditedManually, setSlugEditedManually] = useState(mode === "edit");
  const [shortDescription, setShortDescription] = useState(
    initialDish?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(initialDish?.description ?? "");
  const [categoryId, setCategoryId] = useState<CategorySlug>(
    initialDish?.categoryId ?? "biryani"
  );
  const [isVeg, setIsVeg] = useState(initialDish?.isVeg ?? false);
  const [availabilityStatus, setAvailabilityStatus] = useState<"Available" | "Unavailable">(
    initialDish?.availabilityStatus ?? "Available"
  );

  // Pricing
  const [originalPrice, setOriginalPrice] = useState<number>(
    initialDish?.originalPrice ?? 299
  );
  const [sellingPrice, setSellingPrice] = useState<number>(
    initialDish?.sellingPrice ?? 299
  );

  // Food info
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>(
    initialDish?.spiceLevel ?? "Medium"
  );
  const [ingredients, setIngredients] = useState(initialDish?.ingredients ?? "");
  const [preparationDetails, setPreparationDetails] = useState(
    initialDish?.preparationDetails ?? ""
  );
  const [flavourProfile, setFlavourProfile] = useState(
    initialDish?.flavourProfile ?? ""
  );
  const [dietaryInformation, setDietaryInformation] = useState(
    initialDish?.dietaryInformation ?? ""
  );

  // Delivery partners
  const [deliveryPartners, setDeliveryPartners] = useState<DishDeliveryPartnerLink[]>(
    initialDish?.deliveryPartners ?? DEFAULT_PARTNERS
  );

  // Media (max 5)
  const [media, setMedia] = useState<DishMediaItem[]>(
    initialDish?.media ?? [
      {
        id: "m-default",
        url: DISH_IMAGES.chickenDumBiryani,
        type: "image",
        name: "Default Dish Image",
        isPrimary: true,
      },
    ]
  );

  // Ratings
  const [ratings, setRatings] = useState<RatingDistribution>(
    initialDish?.ratingDistribution ?? { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  );

  // Visibility
  const [isPublished, setIsPublished] = useState(initialDish?.isPublished ?? true);
  const [showInMenuBook, setShowInMenuBook] = useState(
    initialDish?.showInMenuBook ?? true
  );
  const [isFeatured, setIsFeatured] = useState(initialDish?.isFeatured ?? false);
  const [showRatings, setShowRatings] = useState(initialDish?.showRatings ?? false);

  const [dirty, setDirty] = useState(false);

  const { discountAmount, discountPercentage } = useMemo(
    () => getDiscountMetrics(originalPrice, sellingPrice),
    [originalPrice, sellingPrice]
  );

  const { totalRatings, averageRating } = useMemo(
    () => getRatingMetrics(ratings),
    [ratings]
  );

  const duplicateSlug = useMemo(() => {
    const clean = slugifyText(slug);
    if (!clean) return false;
    return dishes.some((d) => d.slug === clean && d.id !== initialDish?.id);
  }, [slug, dishes, initialDish?.id]);

  const handleNameChange = (val: string) => {
    setName(val);
    setDirty(true);
    if (!slugEditedManually) {
      setSlug(slugifyText(val));
    }
  };

  const handleCloudinaryUploaded = (url: string, resourceType: "image" | "video") => {
    if (media.length >= 5) {
      showToast("Maximum 5 media files allowed per dish.", "error");
      return;
    }
    const nextItem: DishMediaItem = {
      id: `media-${Date.now()}`,
      url,
      type: resourceType,
      name: name.trim() || "Dish Media",
      isPrimary: media.length === 0,
    };
    setMedia((prev) => [...prev, nextItem]);
    showToast("Media uploaded to Cloudinary and attached to dish.");
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    if (media.length >= 5) {
      showToast("Maximum 5 media files allowed per dish.", "error");
      return;
    }
    const remaining = 5 - media.length;
    const toAdd = files.slice(0, remaining).map((file, idx) => ({
      id: `media-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video/") ? ("video" as const) : ("image" as const),
      name: file.name,
      isPrimary: media.length === 0 && idx === 0,
    }));
    setMedia((prev) => [...prev, ...toAdd]);
    setDirty(true);
  };

  const setPrimaryMedia = (id: string) => {
    setMedia((prev) => prev.map((m) => ({ ...m, isPrimary: m.id === id })));
    setDirty(true);
  };

  const removeMedia = (id: string) => {
    setMedia((prev) => {
      const next = prev.filter((m) => m.id !== id);
      if (next.length > 0 && !next.some((m) => m.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });
    setDirty(true);
  };

  const moveMedia = (idx: number, dir: -1 | 1) => {
    setMedia((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
    setDirty(true);
  };

  const handleRatingChange = (star: 1 | 2 | 3 | 4 | 5, raw: string) => {
    const num = Math.max(0, Math.floor(Number(raw) || 0));
    setRatings((prev) => ({ ...prev, [star]: num }));
    setDirty(true);
  };

  const handleSubmit = (publishOverride?: boolean) => {
    if (!name.trim()) {
      showToast("Dish name is required.", "error");
      return;
    }
    const cleanSlug = slugifyText(slug);
    if (!cleanSlug) {
      showToast("A valid slug is required.", "error");
      return;
    }
    if (duplicateSlug) {
      showToast("Slug already exists. Please choose a unique slug.", "error");
      return;
    }
    if (originalPrice < 0 || sellingPrice < 0) {
      showToast("Prices cannot be negative.", "error");
      return;
    }
    if (sellingPrice > originalPrice) {
      showToast("Selling price cannot exceed original price.", "error");
      return;
    }

    const cat = CATEGORIES.find((c) => c.slug === categoryId);
    const now = new Date().toISOString();
    const dishPayload: StorehouseDish = {
      id: initialDish?.id ?? `dish-${Date.now()}`,
      name: name.trim(),
      slug: cleanSlug,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      categoryId,
      categoryLabel: cat?.shortName ?? "Biryani",
      isVeg,
      originalPrice,
      sellingPrice,
      spiceLevel,
      ingredients: ingredients.trim(),
      preparationDetails: preparationDetails.trim(),
      flavourProfile: flavourProfile.trim(),
      dietaryInformation: dietaryInformation.trim(),
      deliveryPartners,
      media,
      ratingDistribution: ratings,
      showRatings,
      isPublished: publishOverride !== undefined ? publishOverride : isPublished,
      isFeatured,
      showInMenuBook,
      menuBookOrder: initialDish?.menuBookOrder ?? dishes.length + 1,
      availabilityStatus,
      createdAt: initialDish?.createdAt ?? now,
      updatedAt: now,
    };

    if (mode === "create") {
      addDish(dishPayload);
    } else {
      updateDish(dishPayload);
    }
    setDirty(false);
    router.push("/storehouse/menu");
  };

  const handleCancel = () => {
    if (dirty && !window.confirm("You have unsaved changes. Leave without saving?")) {
      return;
    }
    router.push("/storehouse/menu");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">
            {mode === "create" ? "Add New Dish" : `Edit: ${initialDish?.name}`}
          </h1>
          <p className="mt-1 text-xs text-[#787774]">
            Changes update the centralized prototype menu and Menu Book automatically.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(false)}
            className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            className="rounded-md bg-[#F30805] px-4 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
          >
            {mode === "create" ? "Publish Dish" : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Section 1: Basic Information */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">1. Basic Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Dish Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Chicken 65 Biryani"
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">
              Slug * {duplicateSlug && <span className="text-[#9F2F2D]">(Duplicate slug)</span>}
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugEditedManually(true);
                setSlug(slugifyText(e.target.value));
                setDirty(true);
              }}
              placeholder="chicken-65-biryani"
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 font-mono text-xs focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Category</label>
            <select
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value as CategorySlug);
                setDirty(true);
              }}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Availability</label>
              <select
                value={availabilityStatus}
                onChange={(e) => {
                  setAvailabilityStatus(e.target.value as "Available" | "Unavailable");
                  setDirty(true);
                }}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
              >
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Dietary Type</label>
              <select
                value={isVeg ? "veg" : "nonveg"}
                onChange={(e) => {
                  setIsVeg(e.target.value === "veg");
                  setDirty(true);
                }}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
              >
                <option value="nonveg">Non-Vegetarian</option>
                <option value="veg">Vegetarian</option>
              </select>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Short Description</label>
          <input
            type="text"
            value={shortDescription}
            onChange={(e) => {
              setShortDescription(e.target.value);
              setDirty(true);
            }}
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Full Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setDirty(true);
            }}
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
          />
        </div>
      </section>

      {/* Section 2: Pricing */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">2. Pricing (INR)</h2>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Original Price (₹)</label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={originalPrice}
              onChange={(e) => {
                setOriginalPrice(Math.max(0, Number(e.target.value) || 0));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Selling Price (₹)</label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={sellingPrice}
              onChange={(e) => {
                setSellingPrice(Math.max(0, Number(e.target.value) || 0));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div className="rounded-md border border-[#EAEAEA] bg-[#F7F6F3] p-3">
            <div className="text-[11px] text-[#787774]">Discount Amount</div>
            <div className="mt-1 text-base font-semibold text-[#111111]">
              ₹{discountAmount}
            </div>
          </div>
          <div className="rounded-md border border-[#EAEAEA] bg-[#F7F6F3] p-3">
            <div className="text-[11px] text-[#787774]">Discount Percentage</div>
            <div className="mt-1 text-base font-semibold text-[#346538]">
              {discountPercentage}%
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Food Information */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">3. Food Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Spice Level</label>
            <select
              value={spiceLevel}
              onChange={(e) => {
                setSpiceLevel(e.target.value as SpiceLevel);
                setDirty(true);
              }}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            >
              <option value="Mild">Mild</option>
              <option value="Medium">Medium</option>
              <option value="Hot">Hot</option>
              <option value="Extra Hot">Extra Hot</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Flavour Profile</label>
            <input
              type="text"
              value={flavourProfile}
              onChange={(e) => {
                setFlavourProfile(e.target.value);
                setDirty(true);
              }}
              placeholder="e.g. Spicy, Aromatic, Smoky"
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Ingredients (verified only)</label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => {
                setIngredients(e.target.value);
                setDirty(true);
              }}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Preparation Details</label>
            <input
              type="text"
              value={preparationDetails}
              onChange={(e) => {
                setPreparationDetails(e.target.value);
                setDirty(true);
              }}
              placeholder="e.g. Slow-cooked in sealed handi"
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm focus:border-[#F30805] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Delivery Partner Links */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">4. Delivery Partner Links</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {deliveryPartners.map((partner, idx) => (
            <div
              key={partner.partnerId}
              className="rounded-md border border-[#EAEAEA] p-3 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#111111]">{partner.name}</span>
                <label className="flex items-center gap-1.5 text-xs text-[#787774]">
                  <input
                    type="checkbox"
                    checked={partner.enabled}
                    onChange={(e) => {
                      const next = [...deliveryPartners];
                      next[idx] = { ...partner, enabled: e.target.checked };
                      setDeliveryPartners(next);
                      setDirty(true);
                    }}
                  />
                  Enabled
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={partner.url}
                  onChange={(e) => {
                    const next = [...deliveryPartners];
                    next[idx] = { ...partner, url: e.target.value };
                    setDeliveryPartners(next);
                    setDirty(true);
                  }}
                  placeholder={`https://${partner.partnerId}.com/...`}
                  className="w-full rounded-md border border-[#EAEAEA] px-2.5 py-1.5 text-xs focus:border-[#F30805] focus:outline-none"
                />
                {partner.url && (
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md border border-[#EAEAEA] px-2.5 py-1.5 text-xs text-[#2F3437] hover:bg-[#F7F6F3]"
                  >
                    Open
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Media Gallery */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#111111]">5. Media Gallery</h2>
          <span className="text-xs font-medium text-[#787774]">
            {media.length} / 5 media files added
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-5">
          {media.map((m, idx) => (
            <div
              key={m.id}
              className="rounded-md border border-[#EAEAEA] p-2 space-y-2 bg-[#F7F6F3]"
            >
              <div className="aspect-square overflow-hidden rounded bg-white">
                {m.type === "video" ? (
                  <video src={m.url} className="h-full w-full object-cover" controls />
                ) : (
                  <img src={m.url} alt={m.name} className="h-full w-full object-cover" />
                )}
              </div>
              <div className="truncate text-[11px] font-medium text-[#111111]">{m.name}</div>
              <div className="flex items-center justify-between gap-1 text-[10px]">
                <button
                  type="button"
                  onClick={() => setPrimaryMedia(m.id)}
                  className={`rounded px-1.5 py-0.5 ${
                    m.isPrimary
                      ? "bg-[#F30805] text-white"
                      : "border border-[#EAEAEA] bg-white text-[#2F3437]"
                  }`}
                >
                  {m.isPrimary ? "Primary" : "Set Primary"}
                </button>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveMedia(idx, -1)}
                    disabled={idx === 0}
                    className="rounded border border-[#EAEAEA] bg-white px-1.5 py-0.5 disabled:opacity-40"
                    aria-label="Move left"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMedia(idx, 1)}
                    disabled={idx === media.length - 1}
                    className="rounded border border-[#EAEAEA] bg-white px-1.5 py-0.5 disabled:opacity-40"
                    aria-label="Move right"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMedia(m.id)}
                    className="rounded border border-[#EAEAEA] bg-white px-1.5 py-0.5 text-[#9F2F2D]"
                    aria-label="Remove media"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
          {media.length < 5 && (
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#CCCCCC] bg-[#F7F6F3] p-4 text-center text-xs text-[#787774] hover:border-[#F30805]">
              <span>+ Upload Image / Video</span>
              <span className="mt-1 text-[10px]">Local browser preview</span>
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleMediaUpload}
                className="hidden"
              />
            </label>
          )}
        </div>
        {media.length < 5 && (
          <div className="pt-2">
            <CloudinaryUploader
              folder="mughal-xpress/menu"
              label="Upload Dish Image / Video (Cloudinary)"
              onUploaded={(res) =>
                handleCloudinaryUploaded(res.url, res.resourceType)
              }
            />
          </div>
        )}
      </section>

      {/* Section 6: Ratings */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-[#111111]">6. Ratings</h2>
          <label className="flex items-center gap-2 text-xs font-medium text-[#2F3437]">
            <input
              type="checkbox"
              checked={showRatings}
              onChange={(e) => {
                setShowRatings(e.target.checked);
                setDirty(true);
              }}
            />
            Show ratings on website: {showRatings ? "ON" : "OFF"}
          </label>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            {([5, 4, 3, 2, 1] as const).map((star) => (
              <div key={star} className="flex items-center gap-3">
                <label className="w-16 text-xs font-medium text-[#2F3437]">
                  {star} {star === 1 ? "Star" : "Stars"}
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={ratings[star]}
                  onChange={(e) => handleRatingChange(star, e.target.value)}
                  className="w-24 rounded-md border border-[#EAEAEA] px-2.5 py-1.5 text-xs focus:border-[#F30805] focus:outline-none"
                />
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F7F6F3]">
                  <div
                    className="h-full bg-[#F30805]"
                    style={{
                      width: `${totalRatings > 0 ? (ratings[star] / totalRatings) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-lg border border-[#EAEAEA] bg-[#F7F6F3] p-5">
            <div className="text-xs text-[#787774]">Calculated Average Rating</div>
            <div className="mt-1 text-3xl font-semibold text-[#111111]">
              {averageRating} <span className="text-base font-normal text-[#787774]">/ 5</span>
            </div>
            <div className="mt-1 text-xs text-[#787774]">
              Total Ratings: <strong className="text-[#111111]">{totalRatings}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Website Display Settings */}
      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-3">
        <h2 className="text-sm font-semibold text-[#111111]">7. Website Display Settings</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex items-center justify-between rounded-md border border-[#EAEAEA] p-3 text-xs font-medium">
            <span>Show on Website</span>
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => {
                setIsPublished(e.target.checked);
                setDirty(true);
              }}
            />
          </label>
          <label className="flex items-center justify-between rounded-md border border-[#EAEAEA] p-3 text-xs font-medium">
            <span>Show in Menu Book</span>
            <input
              type="checkbox"
              checked={showInMenuBook}
              onChange={(e) => {
                setShowInMenuBook(e.target.checked);
                setDirty(true);
              }}
            />
          </label>
          <label className="flex items-center justify-between rounded-md border border-[#EAEAEA] p-3 text-xs font-medium">
            <span>Featured Dish</span>
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => {
                setIsFeatured(e.target.checked);
                setDirty(true);
              }}
            />
          </label>
          <label className="flex items-center justify-between rounded-md border border-[#EAEAEA] p-3 text-xs font-medium">
            <span>Show Ratings</span>
            <input
              type="checkbox"
              checked={showRatings}
              onChange={(e) => {
                setShowRatings(e.target.checked);
                setDirty(true);
              }}
            />
          </label>
        </div>
      </section>
    </div>
  );
}
