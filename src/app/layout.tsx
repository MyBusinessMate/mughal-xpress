import type { Metadata, Viewport } from "next";
import { Autour_One, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { SavedProvider } from "@/context/SavedContext";
import { StorehouseProvider } from "@/context/StorehouseContext";
import { LenisProvider } from "@/components/LenisProvider";
import { PopupProvider } from "@/components/popups/PopupManager";
import { WelcomePopup } from "@/components/popups/WelcomePopup";
import { FeaturedDishPopup } from "@/components/popups/FeaturedDishPopup";
import { DeliveryPartnerPopup } from "@/components/popups/DeliveryPartnerPopup";
import { WhatsAppWidget } from "@/components/popups/WhatsAppWidget";
import { ArrangeGridPopup } from "@/components/popups/ArrangeGridPopup";
import { GoogleReviewPopup } from "@/components/experiences/GoogleReviewPopup";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  getOrganizationSchema,
  getWebSiteSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const autourOne = Autour_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-autour-one",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mughal Xpress | Explore Biryani & Indian Food",
    template: "%s | Mughal Xpress",
  },
  description:
    "Explore the Mughal Xpress menu featuring biryani, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mughal Xpress | Explore Biryani & Indian Food",
    description:
      "Explore the Mughal Xpress menu featuring biryani, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
    url: SITE_URL,
    siteName: "Mughal Xpress",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Mughal Xpress Biryani" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mughal Xpress | Explore Biryani & Indian Food",
    description:
      "Explore the Mughal Xpress menu featuring biryani, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${autourOne.variable} ${plusJakarta.variable} ${caveat.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[#641B2B] selection:text-[#FFF9F0]">
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
        <LenisProvider>
          <StorehouseProvider>
            <SavedProvider>
            <PopupProvider>
              {children}
              <WelcomePopup />
              <FeaturedDishPopup />
              <DeliveryPartnerPopup />
              <WhatsAppWidget />
              <ArrangeGridPopup />
              <GoogleReviewPopup />
            </PopupProvider>
          </SavedProvider>
          </StorehouseProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
