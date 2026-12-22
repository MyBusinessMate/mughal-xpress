import Link from "next/link";
import { notFound } from "next/navigation";
import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { DEVILS_DEN_CATEGORIES, DEVILS_DEN_DRINKS } from "@/data/wolfies-den";

export default async function DevilsDenCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = DEVILS_DEN_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const drinks = DEVILS_DEN_DRINKS.filter((d) => d.category === category);

  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white">
      <DevilsDenNavbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/devils-den/menu"
          className="font-display text-xs font-bold tracking-wider text-[#E52B38] uppercase hover:underline"
        >
          ← All Drinks
        </Link>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {cat.name}
        </h1>
        <p className="mt-2 text-base text-[#D7CDD0]">{cat.description}</p>

        {drinks.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {drinks.map((drink) => (
              <Link
                key={drink.id}
                href={`/devils-den/drinks/${drink.slug}`}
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
              No {cat.name.toLowerCase()} configured yet.
            </p>
          </div>
        )}
      </main>

      <DevilsDenFooter />
    </div>
  );
}
