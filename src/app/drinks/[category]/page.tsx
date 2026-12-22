import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DEVILS_DEN_CATEGORIES, DEVILS_DEN_DRINKS } from "@/data/wolfies-den";
import { DEVILS_DEN_HERO_IMAGES } from "@/data/assets";
import { WolfStarStamp } from "@/components/wolf/WolfGraphics";

const CATEGORY_HERO_MAP: Record<string, string> = {
  coffee: DEVILS_DEN_HERO_IMAGES.icedCoffee,
  "cold-coffee": DEVILS_DEN_HERO_IMAGES.coldBrew,
  milkshakes: DEVILS_DEN_HERO_IMAGES.hellfireShake,
  coolers: DEVILS_DEN_HERO_IMAGES.sinfulStrawberry,
  specials: DEVILS_DEN_HERO_IMAGES.mocha,
  pasta: "/images/wd-menu-images/spaghetti-in-tomato-basil-sauce.png",
  pizza: "/images/wd-menu-images/classic-margherita-pizza.png",
  burgers: "/images/wd-menu-images/double-crispy-chicken-cheese-burger.png",
  desserts: "/images/wd-menu-images/classic-italian-tiramisu.png",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = DEVILS_DEN_CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: "Drinks | WOLFI'S Den" };
  return {
    title: `${cat.name} | WOLFI'S Den`,
    description: cat.description,
    alternates: { canonical: `/drinks/${cat.slug}` },
  };
}

export default async function DrinkCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = DEVILS_DEN_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const drinks = DEVILS_DEN_DRINKS.filter((d) => d.category === cat.slug);
  const heroImage = CATEGORY_HERO_MAP[cat.slug] ?? DEVILS_DEN_HERO_IMAGES.coldBrew;
  const related = DEVILS_DEN_CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <div className="wolf-theme min-h-screen bg-black text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-wolf-body text-xs text-[#808080]">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link href="/drinks" className="hover:text-white">
            Drinks
          </Link>
          <span>/</span>
          <span className="text-white">{cat.name}</span>
        </nav>

        {/* Category Hero */}
        <section className="mt-8 grid items-center gap-8 border border-[#262626] bg-[#0D0B0D] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WolfStarStamp label={cat.sinLabel} />
            <h1 className="mt-4 font-wolf-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
              {cat.name}
            </h1>
            <p className="mt-4 max-w-lg font-wolf-body text-sm text-[#D7CDD0] sm:text-base">
              {cat.description}
            </p>
            <div className="mt-6">
              <Link
                href="/drinks"
                className="inline-flex items-center gap-2 rounded-full border border-[#262626] px-5 py-2.5 font-wolf-body text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#8B0000]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Catalogue
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={heroImage}
              alt={cat.name}
              className="mx-auto h-64 w-auto object-contain drop-shadow-[0_24px_40px_rgba(139,0,0,0.35)] sm:h-80"
            />
          </div>
        </section>

        {/* Category Products or Empty State */}
        <section className="mt-10">
          {drinks.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {drinks.map((drink) => (
                <article
                  key={drink.id}
                  className="border border-[#262626] bg-[#0D0B0D] p-5 transition hover:border-[#8B0000]"
                >
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="h-56 w-full object-contain"
                  />
                  <h2 className="mt-4 font-wolf-accent text-2xl text-white">
                    {drink.name}
                  </h2>
                  <p className="mt-1 font-wolf-body text-xs text-[#808080]">
                    {drink.description}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#262626] bg-[#0D0B0D] p-10 text-center">
              <p className="font-wolf-accent text-2xl text-white">
                {cat.name} items are being curated.
              </p>
              <p className="mt-2 font-wolf-body text-sm text-[#808080]">
                Verified drink names, sizes, and prices will appear here once
                configured.
              </p>
            </div>
          )}
        </section>

        {/* Related Categories */}
        <section className="mt-14 border-t border-[#262626] pt-10">
          <h2 className="font-wolf-accent text-2xl text-white sm:text-3xl">
            Explore Other Sips
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/drinks/${r.slug}`}
                className="group flex items-center justify-between border border-[#262626] bg-[#0D0B0D] p-4 transition hover:border-[#8B0000]"
              >
                <div>
                  <span className="font-wolf-body text-[10px] font-extrabold tracking-[0.2em] text-[#8B0000] uppercase">
                    {r.sinLabel}
                  </span>
                  <div className="mt-1 font-wolf-accent text-xl text-white">
                    {r.name}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#8B0000] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <DevilsDenFooter />
    </div>
  );
}
