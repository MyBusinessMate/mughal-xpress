import type { Metadata } from "next";
import { Autour_One, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { SavedProvider } from "@/context/SavedContext";
import { LenisProvider } from "@/components/LenisProvider";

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

export const metadata: Metadata = {
  title: {
    default: "Mughal Xpress — Good Food. Great Mood.",
    template: "%s | Mughal Xpress",
  },
  description:
    "From legendary biryanis to irresistible starters, discover the Mughal Xpress menu and Devil's Den coffee & drinks.",
  openGraph: {
    title: "Mughal Xpress — Good Food. Great Mood.",
    description:
      "From legendary biryanis to irresistible starters, your next favourite meal is waiting.",
    type: "website",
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
        <LenisProvider>
          <SavedProvider>{children}</SavedProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
