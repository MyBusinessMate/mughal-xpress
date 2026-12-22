import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ReceiptLineItem {
  id: string;
  label: string;
  amount: number;
}

export function ReceiptBill({
  title = "MUGHAL XPRESS",
  subtitle = "good food • great mood",
  items,
  total,
  footerLabel = "Interactive Feast Estimate",
  ctaLabel = "EXPLORE FULL MENU",
  ctaHref = "/menu",
}: {
  title?: string;
  subtitle?: string;
  items: ReceiptLineItem[];
  total: number;
  footerLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="w-full max-w-sm drop-shadow-2xl">
      {/* Serrated Top Edge */}
      <svg viewBox="0 0 320 10" className="block h-2.5 w-full" preserveAspectRatio="none" aria-hidden="true">
        <polygon
          points="0,10 8,0 16,10 24,0 32,10 40,0 48,10 56,0 64,10 72,0 80,10 88,0 96,10 104,0 112,10 120,0 128,10 136,0 144,10 152,0 160,10 168,0 176,10 184,0 192,10 200,0 208,10 216,0 224,10 232,0 240,10 248,0 256,10 264,0 272,10 280,0 288,10 296,0 304,10 312,0 320,10"
          fill="#FFFFFF"
        />
      </svg>

      <div className="bg-white px-6 py-6 font-mono text-[#1E1E1E]">
        {/* Receipt Header */}
        <div className="text-center">
          <p className="font-display text-2xl font-black tracking-tight text-[#000000] uppercase">
            {title}
          </p>
          <p className="mt-0.5 text-[11px] tracking-widest text-[#765D5D] uppercase">
            {subtitle}
          </p>
        </div>

        <div className="my-4 border-t border-dashed border-[#000000]/40" />

        {/* Line Items */}
        {items.length > 0 ? (
          <ul className="space-y-2 text-xs">
            {items.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-2">
                <span className="flex-1">*{item.label}</span>
                <span className="font-bold">₹{item.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-4 text-center text-xs text-[#765D5D]">
            * No dishes selected yet
          </p>
        )}

        <div className="my-4 border-t border-dashed border-[#000000]/40" />

        {/* Totals */}
        <div className="space-y-1 text-xs">
          <div className="flex justify-between text-sm font-black text-[#000000]">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#765D5D]">
            <span>{footerLabel}</span>
            <span>INR</span>
          </div>
        </div>

        <div className="my-5 border-t border-dashed border-[#000000]/40" />

        {/* Thank You + Barcode */}
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.25em] uppercase">THANK YOU</p>
          <svg viewBox="0 0 200 40" className="mx-auto mt-3 h-10 w-48" aria-hidden="true">
            {[
              2, 6, 9, 14, 17, 22, 26, 29, 35, 39, 44, 47, 52, 56, 61, 65, 70, 74, 79,
              84, 88, 93, 98, 102, 107, 112, 116, 121, 126, 130, 136, 140, 145, 149,
              154, 159, 164, 168, 173, 178, 182, 187, 192,
            ].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="0"
                width={idx % 3 === 0 ? 3 : 1.5}
                height="40"
                fill="#1E1E1E"
              />
            ))}
          </svg>
        </div>

        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F30805] px-5 py-3 font-sans text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#C90603]"
          >
            {ctaLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Serrated Bottom Edge */}
      <svg viewBox="0 0 320 10" className="block h-2.5 w-full" preserveAspectRatio="none" aria-hidden="true">
        <polygon
          points="0,0 8,10 16,0 24,10 32,0 40,10 48,0 56,10 64,0 72,10 80,0 88,10 96,0 104,10 112,0 120,10 128,0 136,10 144,0 152,10 160,0 168,10 176,0 184,10 192,0 200,10 208,0 216,10 224,0 232,10 240,0 248,10 256,0 264,10 272,0 280,10 288,0 296,10 304,0 312,10 320,0"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}
