import type { Metadata, Viewport } from "next";
import {
  Autour_One,
  Plus_Jakarta_Sans,
  Caveat,
  UnifrakturMaguntia,
  Pirata_One,
  Montserrat,
  Cinzel_Decorative,
  Bodoni_Moda,
} from "next/font/google";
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
import { MughalThemeToggle } from "@/components/MughalThemeToggle";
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

const unifraktur = UnifrakturMaguntia({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-wolf-display",
  display: "swap",
});

const pirataOne = Pirata_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-wolf-accent",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-wolf-body",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-mx-display",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["italic", "normal"],
  variable: "--font-mx-accent",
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
    default: "WOLFI'S Den | Bold Brews, Shakes & Drinks",
    template: "%s | WOLFI'S Den",
  },
  description:
    "Step into WOLFI'S Den for bold cold brews, thick shakes, and late-night pours. Also explore Mughal Xpress for authentic biryanis and Indian favourites.",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "WOLFI'S Den | Bold Brews, Shakes & Drinks",
    description:
      "Bold brews, thick dark shakes, and late-night pours at WOLFI'S Den. Explore Mughal Xpress for authentic biryanis and starters.",
    url: SITE_URL,
    siteName: "WOLFI'S Den",
    type: "website",
    images: [{ url: "/images/dd-hero-section/devils-cold-brew.webp", alt: "WOLFI'S Den Cold Brew" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WOLFI'S Den | Bold Brews, Shakes & Drinks",
    description:
      "Bold brews, thick dark shakes, and late-night pours at WOLFI'S Den.",
    images: ["/images/dd-hero-section/devils-cold-brew.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${autourOne.variable} ${plusJakarta.variable} ${caveat.variable} ${unifraktur.variable} ${pirataOne.variable} ${montserrat.variable} ${cinzelDecorative.variable} ${bodoniModa.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#F30805] selection:text-[#F6EFE3]">
        <MughalThemeToggle />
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
