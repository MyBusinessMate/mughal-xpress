import { ProductCardSkeleton } from "@/components/Loaders";

export default function MenuLoading() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-36 w-full animate-pulse rounded-[24px] bg-[#DCC9B8]/60" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
