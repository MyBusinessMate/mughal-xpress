import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { HERO_IMAGES } from "@/data/assets";

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://mughalxpress.com").replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = HERO_IMAGES[0].src;

/**
 * Central keyword configuration table (to be populated with owner-provided keywords).
 * Never inject unapproved keywords into visible copy.
 */
export const KEYWORD_CONFIG = {
  homepage: { primary: "", secondary: [] as string[] },
  about: { primary: "", secondary: [] as string[] },
  menu: { primary: "", secondary: [] as string[] },
  category: { primary: "", secondary: [] as string[] },
  dish: { primary: "", secondary: [] as string[] },
  devilsDen: { primary: "", secondary: [] as string[] },
  contact: { primary: "", secondary: [] as string[] },
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  useTitleTemplate?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  type = "website",
  useTitleTemplate = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: useTitleTemplate ? title : { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      type,
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function getOrganizationSchema() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE_URL}/#organization`,
    name: "WOLFI'S Den",
    alternateName: SITE_CONFIG.brandName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/dd-hero-section/devils-cold-brew.webp`,
    servesCuisine: ["Coffee", "Shakes", "Beverages", "Indian", "Biryani"],
  };

  if (SITE_CONFIG.location.address) {
    org.address = {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.location.address,
      addressCountry: "IN",
    };
  }
  if (SITE_CONFIG.location.phone) {
    org.telephone = SITE_CONFIG.location.phone;
  }
  if (SITE_CONFIG.location.hours) {
    org.openingHours = SITE_CONFIG.location.hours;
  }
  if (SITE_CONFIG.location.instagramUrl) {
    org.sameAs = [SITE_CONFIG.location.instagramUrl];
  }

  return org;
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_CONFIG.brandName,
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getCollectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items?: { name: string; path: string }[];
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  if (items && items.length > 0) {
    schema.mainEntity = {
      "@type": "ItemList",
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    };
  }

  return schema;
}

export function getMenuItemSchema({
  name,
  description,
  image,
  path,
  categoryName,
}: {
  name: string;
  description: string;
  image: string;
  path: string;
  categoryName: string;
}) {
  const url = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    "@id": `${url}#menuitem`,
    name,
    description,
    image: imageUrl,
    url,
    menuAddOn: undefined,
    inMenuSection: {
      "@type": "MenuSection",
      name: categoryName,
    },
  };
}

export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
