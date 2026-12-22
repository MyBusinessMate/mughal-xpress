import React from "react";

export function TornPaperEdge({
  topColor = "#000000",
  bottomColor = "#0A0A0A",
  className = "",
}: {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-9"
      >
        <path
          d="M0,36 L0,18 L24,22 L48,12 L76,20 L108,8 L140,19 L174,10 L210,24 L248,11 L286,21 L324,7 L366,18 L404,9 L442,22 L480,10 L518,20 L558,6 L598,19 L638,11 L676,23 L714,9 L754,19 L792,8 L832,21 L870,12 L908,22 L948,8 L986,20 L1026,11 L1064,23 L1104,10 L1142,20 L1176,12 L1200,18 L1200,36 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function WolfBarcode({
  className = "",
  color = "#FFFFFF",
}: {
  className?: string;
  color?: string;
}) {
  const bars = [
    3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 1,
  ];
  let x = 0;
  return (
    <svg
      viewBox="0 0 92 28"
      className={`h-7 w-24 shrink-0 ${className}`}
      aria-hidden="true"
    >
      {bars.map((w, i) => {
        const rect = (
          <rect
            key={i}
            x={x}
            y={0}
            width={w * 1.4}
            height={28}
            fill={i % 2 === 0 ? color : "transparent"}
          />
        );
        x += w * 1.4 + 0.8;
        return rect;
      })}
    </svg>
  );
}

export function WolfStarStamp({
  label = "WOLFI'S",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 border border-[#8B0000] bg-black px-3 py-1 font-wolf-body text-[10px] font-extrabold tracking-[0.22em] text-white uppercase ${className}`}
    >
      <span className="text-[#8B0000]" aria-hidden="true">
        ✦
      </span>
      <span>{label}</span>
    </div>
  );
}

export function WolfMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.2 8.8L21 12L14.2 15.2L12 22L9.8 15.2L3 12L9.8 8.8L12 2Z"
        fill="#8B0000"
      />
    </svg>
  );
}
