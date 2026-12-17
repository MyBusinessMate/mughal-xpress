export interface OfferItem {
  id: string;
  code: string;
  title: string;
  description: string;
  conditions: string;
  validUntil?: string;
  active: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  image?: string;
}

export const SITE_CONFIG = {
  brandName: "Mughal Xpress",
  tagline: "GOOD FOOD. GREAT MOOD.",
  announcements: [
    "GOOD FOOD. GREAT MOOD.",
    "YOUR NEXT FAVOURITE IS WAITING.",
    "DISCOVER THE MUGHAL XPRESS MENU.",
  ],
  ordering: {
    // Mode A: External ordering URLs (leave empty if not yet configured)
    swiggyUrl: "",
    zomatoUrl: "",
    otherDeliveryUrl: "",
  },
  location: {
    // Only populate with verified details; UI handles unconfigured fields cleanly
    address: "",
    phone: "",
    hours: "",
    mapsUrl: "",
    instagramUrl: "",
    googleReviewUrl: "",
  },
  dealOfTheDay: {
    active: false,
    title: "",
    desktopBanner: "",
    mobileBanner: "",
    destinationUrl: "",
    altText: "",
  },
  offers: [
    {
      id: "grid-challenge",
      code: "XPRESSGRID",
      title: "Arrange The Grid Reward",
      description: "Unlocked by completing the 3×3 Mughal Xpress kitchen puzzle.",
      conditions: "Valid on direct dine-in or configured partner orders. Subject to store terms.",
      active: true,
    },
  ] as OfferItem[],
  reviews: [] as ReviewItem[], // Empty until verified customer reviews are connected
};
