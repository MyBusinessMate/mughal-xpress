import type { ReactNode } from "react";

/** 4-petal Mughal lotus / diamond motif */
export function MughalMotif({
  className = "h-4 w-4",
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
        fill={color}
      />
      <circle cx="12" cy="12" r="2.2" fill="#F30805" />
    </svg>
  );
}

/** Ornamental horizontal divider matching the Mughal Express brand sheet */
export function MughalDivider({
  className = "",
  lineColor = "#D4AF37",
  motifColor = "#F30805",
}: {
  className?: string;
  lineColor?: string;
  motifColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${lineColor})`,
        }}
      />
      <span
        className="h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: lineColor }}
      />
      <MughalMotif className="h-5 w-5" color={motifColor} />
      <span
        className="h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: lineColor }}
      />
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${lineColor})`,
        }}
      />
    </div>
  );
}

/** Pointed Mughal arch frame for featured imagery and promotional cards */
export function MughalArchFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-[#D4AF37]/80 bg-[#F30805] p-1.5 shadow-[0_14px_32px_rgba(43,26,17,0.22)] ${className}`}
      style={{
        clipPath:
          "polygon(50% 0%, 66% 6%, 86% 14%, 100% 26%, 100% 100%, 0% 100%, 0% 26%, 14% 14%, 34% 6%)",
      }}
    >
      <div
        className="h-full w-full overflow-hidden border border-[#D4AF37]/40"
        style={{
          clipPath:
            "polygon(50% 0%, 66% 6%, 86% 14%, 100% 26%, 100% 100%, 0% 100%, 0% 26%, 14% 14%, 34% 6%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Pill/ticket section label badge in Mughal burgundy + gold */
export function MughalLabelBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/80 bg-[#F30805] px-4 py-1.5 font-sans text-[10px] font-bold tracking-[0.22em] text-[#EDE0CB] uppercase ${className}`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
      {children}
      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
    </span>
  );
}
