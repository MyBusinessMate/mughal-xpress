import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";

export function DealOfTheDay() {
  const { active, title, desktopBanner, mobileBanner, destinationUrl, altText } =
    SITE_CONFIG.dealOfTheDay;

  if (!active || (!desktopBanner && !mobileBanner)) return null;

  const content = (
    <div className="overflow-hidden rounded-[24px] border border-[#DCC9B8] bg-[#FFF9F0] shadow-md">
      {desktopBanner && (
        <img
          src={desktopBanner}
          alt={altText || title || "The Dish of the Day"}
          className="hidden aspect-[16/5] w-full object-cover md:block"
        />
      )}
      {mobileBanner && (
        <img
          src={mobileBanner}
          alt={altText || title || "The Dish of the Day"}
          className="block aspect-[4/5] w-full object-cover md:hidden"
        />
      )}
    </div>
  );

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-4">
        <h2 className="font-display text-2xl font-extrabold text-[#32151D] sm:text-3xl">
          THE DISH OF THE DAY
        </h2>
        <p className="text-sm text-[#765D5D]">Today&apos;s craving deserves the spotlight.</p>
      </div>
      {destinationUrl ? <Link href={destinationUrl}>{content}</Link> : content}
    </section>
  );
}
