import { SECTION_IMAGES } from "@/data/assets";
import { SITE_URL } from "@/lib/seo";

export interface BlogPostRecord {
  id: string;
  // User-entered fields
  title: string;
  slug: string;
  content: string;
  meta_description?: string;
  featured_image_url?: string;
  featured_image_alt?: string;
  category?: string;
  author_name: string;
  status: "draft" | "published";
  // Auto-generated fields
  meta_title: string;
  canonical_url: string;
  published_at?: string;
  updated_at: string;
  reading_time: number;
}

export const BLOG_STORAGE_KEY = "mughal-xpress-blog-posts";

export const INITIAL_POSTS: BlogPostRecord[] = [
  {
    id: "post-1",
    title: "Inside the Handi: How Dum Biryani Gets Its Aroma",
    slug: "inside-the-handi-dum-biryani",
    content: `Every handi of biryani begins with aged basmati rice, whole spices, and patience.\n\n## The Art of Dum Cooking\n\nSealed and slow-cooked, the flavours layer together before the handi is opened at the table.\n\n### Key Elements\n\n- Aged long-grain basmati rice\n- Whole aromatic spices\n- Slow-sealed steam cooking`,
    meta_description:
      "A closer look at slow-cooked basmati rice, whole spices, and sealed handi preparation at Mughal Xpress.",
    featured_image_url: SECTION_IMAGES.behindTheHandi,
    featured_image_alt: "Steaming biryani handi at Mughal Xpress",
    category: "Kitchen Stories",
    author_name: "Mughal Xpress Kitchen",
    status: "published",
    meta_title: "Inside the Handi: How Dum Biryani Gets Its Aroma",
    canonical_url: `${SITE_URL}/blog/inside-the-handi-dum-biryani`,
    published_at: "2026-12-01T10:00:00.000Z",
    updated_at: "2026-12-01T10:00:00.000Z",
    reading_time: 1,
  },
];

export function slugifyBlog(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function buildAutoFields(
  draft: Omit<
    BlogPostRecord,
    "meta_title" | "canonical_url" | "reading_time" | "updated_at"
  >
): BlogPostRecord {
  const now = new Date().toISOString();
  return {
    ...draft,
    meta_title: draft.title,
    canonical_url: `${SITE_URL}/blog/${draft.slug}`,
    published_at:
      draft.status === "published" ? draft.published_at || now : draft.published_at,
    updated_at: now,
    reading_time: calculateReadingTime(draft.content),
  };
}

export function parseRawMarkdown(raw: string): {
  title?: string;
  meta_description?: string;
  content: string;
} {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  let title: string | undefined;
  let meta_description: string | undefined;
  const bodyLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!title && line.startsWith("# ")) {
      title = line.replace(/^#\s+/, "").trim();
      continue;
    }
    if (!meta_description && /^meta\s*description\s*:/i.test(line)) {
      meta_description = line.replace(/^meta\s*description\s*:/i, "").trim().slice(0, 160);
      continue;
    }
    bodyLines.push(line);
  }

  return {
    title,
    meta_description,
    content: bodyLines.join("\n").trim(),
  };
}

export function loadStoredPosts(): BlogPostRecord[] {
  if (typeof window === "undefined") return INITIAL_POSTS;
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    if (!raw) return INITIAL_POSTS;
    const parsed = JSON.parse(raw) as BlogPostRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_POSTS;
  } catch {
    return INITIAL_POSTS;
  }
}

export function saveStoredPosts(posts: BlogPostRecord[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore storage quota errors
  }
}
