import React from "react";

/** 3-slash crimson claw/scratch mark from the WOLFI'S Den brand sheet */
export function WolfClawMark({
  className = "h-8 w-10",
  color = "#8B0000",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M10 46L26 6L30 8L15 48L10 46Z" fill={color} />
      <path d="M26 48L42 4L47 6L31 50L26 48Z" fill={color} />
      <path d="M43 44L56 12L60 14L47 46L43 44Z" fill={color} />
    </svg>
  );
}

/** Sharp 4-point Gothic star accent */
export function WolfSparkStar({
  className = "h-6 w-6",
  color = "#8B0000",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 0L23.5 16.5L40 20L23.5 23.5L20 40L16.5 23.5L0 20L16.5 16.5L20 0Z"
        fill={color}
      />
    </svg>
  );
}

/** Brand hairline divider with centered crimson star, diamond, or triple slash */
export function WolfDivider({
  variant = "star",
  className = "",
}: {
  variant?: "star" | "diamond" | "slash";
  className?: string;
}) {
  return (
    <div
      className={`flex w-full items-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000]/60 to-[#262626]" />
      {variant === "star" && <WolfSparkStar className="h-5 w-5" color="#8B0000" />}
      {variant === "diamond" && (
        <span className="h-2.5 w-2.5 rotate-45 border border-[#8B0000] bg-black" />
      )}
      {variant === "slash" && <WolfClawMark className="h-4 w-6" color="#8B0000" />}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#8B0000]/60 to-[#262626]" />
    </div>
  );
}

/** Scalloped crimson seal badge */
export function WolfSealBadge({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#8B0000] bg-[#0D0B0D] p-2 text-center shadow-[0_0_24px_rgba(139,0,0,0.28)] ${className}`}
    >
      <span className="font-wolf-body text-[9px] leading-tight font-extrabold tracking-[0.16em] text-white uppercase">
        {label}
      </span>
    </div>
  );
}

/** Tall arch atmospheric container shape */
export function WolfArchFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-t-full border border-[#8B0000]/45 bg-[#0D0B0D] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)] ${className}`}
    >
      {children}
    </div>
  );
}
