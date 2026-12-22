import Link from "next/link";
import { notFound } from "next/navigation";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DevilsDenHowItHits } from "@/components/WolfiesDenHowItHits";
import { DEVILS_DEN_DRINKS } from "@/data/wolfies-den";

export default async function DevilsDenDrinkDetailPage({
  params,
}: {
  params: Promise<{ "drink-slug": string }>;
}) {
  const { "drink-slug": drinkSlug } = await params;
  const drink = DEVILS_DEN_DRINKS.find((d) => d.slug === drinkSlug);
  if (!drink) notFound();

  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white">
      <DevilsDenNavbar />
      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/devils-den/menu"
          className="font-display text-xs font-bold text-[#E52B38] uppercase hover:underline"
        >
          ← Back to Devil&apos;s Menu
        </Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] border border-[#39262B] bg-[#191316] lg:col-span-6">
            <img
              src={drink.image}
              alt={drink.name}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="space-y-4 lg:col-span-6">
            <span className="font-display text-xs font-extrabold tracking-widest text-[#E52B38] uppercase">
              {drink.categoryLabel}
            </span>
            <h1 className="font-display text-4xl font-extrabold">{drink.name}</h1>
            <p className="text-base text-[#D7CDD0]">{drink.description}</p>
            {drink.price !== undefined && (
              <p className="font-display text-3xl font-extrabold text-[#FF4545]">
                ₹{drink.price}
              </p>
            )}
          </div>
        </div>
      </main>
      <DevilsDenHowItHits />
      <DevilsDenFooter />
    </div>
  );
}
