import Link from "next/link";

export default function StorehouseNotFound() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#EAEAEA] bg-white p-7 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-[#111111]">
          Storehouse Page Not Found
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#787774]">
          The requested admin route does not exist or may have moved.
        </p>
        <Link
          href="/storehouse"
          className="mt-5 inline-flex items-center justify-center rounded-md bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6B0000]"
        >
          Back to Overview
        </Link>
      </div>
    </div>
  );
}
