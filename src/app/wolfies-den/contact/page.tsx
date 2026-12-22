import { DevilsDenNavbar, DevilsDenFooter } from "@/components/WolfiesDenChrome";
import { SITE_CONFIG } from "@/data/site-config";

export default function DevilsDenContactPage() {
  return (
    <div className="min-h-screen bg-[#0D0B0D] text-white">
      <DevilsDenNavbar />
      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E52B38] uppercase">
          Find The Den
        </span>
        <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">
          Visit Wolfi&apos;s Den.
        </h1>
        <div className="mt-8 rounded-[22px] border border-[#39262B] bg-[#191316] p-6 sm:p-8">
          <p className="text-sm text-[#D7CDD0]">
            {SITE_CONFIG.location.address ||
              "Verified location and opening hours will appear here once configured."}
          </p>
        </div>
      </main>
      <DevilsDenFooter />
    </div>
  );
}
