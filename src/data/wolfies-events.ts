export type WolfiesEventCategory =
  | "Live Music"
  | "DJ Nights"
  | "Open Mic"
  | "Musical Performances"
  | "Themed Nights"
  | "Special Cafe Events"
  | "Community Meetups"
  | "Seasonal Celebrations"
  | "Private Events"
  | "Workshops & Creative Gatherings";

export type WolfiesEventStatus = "upcoming" | "past" | "sold-out" | "cancelled";

export interface WolfiesEvent {
  slug: string;
  name: string;
  category: WolfiesEventCategory;
  coverImage: string;
  description: string;
  date: string; // ISO YYYY-MM-DD
  startTime: string;
  endTime: string;
  location: string;
  performerOrHost?: string;
  bookingUrl?: string;
  status: WolfiesEventStatus;
  featured?: boolean;
}

export const WOLFIES_EVENT_CATEGORIES: WolfiesEventCategory[] = [
  "Live Music",
  "DJ Nights",
  "Open Mic",
  "Musical Performances",
  "Themed Nights",
  "Special Cafe Events",
  "Community Meetups",
  "Seasonal Celebrations",
  "Private Events",
  "Workshops & Creative Gatherings",
];

/**
 * Configure a real hosted MP4/WebM URL via NEXT_PUBLIC_WOLFIES_HERO_VIDEO_URL.
 * When empty, the hero gracefully falls back to the atmospheric poster image.
 */
export const WOLFIES_HERO_MEDIA = {
  videoUrl: process.env.NEXT_PUBLIC_WOLFIES_HERO_VIDEO_URL || "",
  posterImage: "/images/sections/section-restaurant-atmosphere.webp",
};

/**
 * Single source of truth for WOLFI'S Den events.
 * Add verified upcoming or past events here — no fabricated schedules or bookings.
 */
export const WOLFIES_EVENTS: WolfiesEvent[] = [];

export function getUpcomingEvents(): WolfiesEvent[] {
  return WOLFIES_EVENTS.filter((e) => e.status === "upcoming" || e.status === "sold-out");
}

export function getPastEvents(): WolfiesEvent[] {
  return WOLFIES_EVENTS.filter((e) => e.status === "past");
}

export function getEventBySlug(slug: string): WolfiesEvent | undefined {
  return WOLFIES_EVENTS.find((e) => e.slug === slug);
}

export const WOLFIES_EXPERIENCE_PILLARS = [
  {
    id: "music-sessions",
    eyebrow: "Live Sound",
    title: "The Music Sessions",
    description:
      "Live music, DJ nights, acoustic sets, and late-evening musical performances curated for the rooftop.",
    categories: ["Live Music", "DJ Nights", "Musical Performances"] as WolfiesEventCategory[],
    image: "/images/sections/section-restaurant-atmosphere.webp",
    ctaLabel: "See Music Events",
    href: "/wolfies-den/events?category=Live+Music",
  },
  {
    id: "open-mic",
    eyebrow: "Take The Stage",
    title: "Open Mic Nights",
    description:
      "An open rooftop stage for musicians, poets, comedians, and first-time performers to share their voice.",
    categories: ["Open Mic"] as WolfiesEventCategory[],
    image: "/images/sections/section-devils-den-mascot.webp",
    ctaLabel: "Explore Open Mic",
    href: "/wolfies-den/events?category=Open+Mic",
  },
  {
    id: "themed-nights",
    eyebrow: "Curated Evenings",
    title: "Themed Nights",
    description:
      "Seasonal celebrations, special cafe events, and one-off themed evenings built around music and mood.",
    categories: ["Themed Nights", "Seasonal Celebrations", "Special Cafe Events"] as WolfiesEventCategory[],
    image: "/images/sections/section-food-platter.webp",
    ctaLabel: "View Themed Nights",
    href: "/wolfies-den/events?category=Themed+Nights",
  },
  {
    id: "community",
    eyebrow: "Together Above The City",
    title: "Community at the Den",
    description:
      "Meetups, creative gatherings, workshops, and social clubs bringing like-minded people to the rooftop.",
    categories: ["Community Meetups", "Workshops & Creative Gatherings"] as WolfiesEventCategory[],
    image: "/images/sections/section-food-preparation.webp",
    ctaLabel: "Join The Community",
    href: "/wolfies-den/events?category=Community+Meetups",
  },
];
