import Link from "next/link";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DEVILS_DEN_CATEGORIES, DEVILS_DEN_DRINKS } from "@/data/wolfies-den";

export default function DevilsDenMenuPage() {
  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
          Devil&apos;s Menu
        </span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Coffee, Shakes &amp; Coolers.
        </h1>

        {/* Sticky Category Nav */}
        <div className="sticky top-16 z-30 -mx-4 mt-6 border-y border-[#39262B] bg-[#0D0B0D]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-8 lg:px-8">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <Link
              href="/wolfies-den/menu"
              className="shrink-0 rounded-full bg-[#E52B38] px-4 py-1.5 font-display text-xs font-bold text-white uppercase"
            >
              All
            </Link>
            {DEVILS_DEN_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/wolfies-den/menu/${c.slug}`}
                className="shrink-0 rounded-full border border-[#39262B] bg-[#191316] px-4 py-1.5 font-display text-xs font-bold text-[#D7CDD0] uppercase hover:border-[#E52B38]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        {DEVILS_DEN_DRINKS.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEVILS_DEN_DRINKS.map((drink) => (
              <Link
                key={drink.id}
                href={`/wolfies-den/drinks/${drink.slug}`}
                className="rounded-[16px] border border-[#39262B] bg-[#191316] p-4"
              >
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="aspect-[4/5] w-full rounded-[12px] object-cover"
                />
                <h2 className="mt-3 font-display text-lg font-bold">{drink.name}</h2>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[22px] border border-dashed border-[#39262B] bg-[#191316] p-10 text-center">
            <p className="font-display text-lg font-bold">
              Wolfi&apos;s Den drink menu items are ready to be configured.
            </p>
            <p className="mt-2 text-sm text-[#D7CDD0]">
              Verified drink names, descriptions, and prices will appear here once added.
            </p>
          </div>
        )}
      </main>

      <DevilsDenFooter />
    </div>
  );
}
