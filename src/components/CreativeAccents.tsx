export function PeelSticker({
  label = "TOP",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#641B2B] bg-[#FFF9F0] shadow-md select-none ${className}`}
    >
      {/* Peeled Corner Fold */}
      <span
        aria-hidden="true"
        className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-bl-[6px] bg-[#641B2B]"
      />
      <span className="font-display text-[11px] font-black tracking-wider text-[#641B2B] uppercase">
        {label}
      </span>
    </div>
  );
}

export function CheckeredDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-4 w-full ${className}`}
      style={{
        backgroundImage:
          "repeating-conic-gradient(#641B2B 0% 25%, #FFF9F0 0% 50%)",
        backgroundSize: "16px 16px",
      }}
    />
  );
}

export function StampBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-block -rotate-3 rounded-[6px] border-2 border-[#641B2B] bg-[#FFF9F0] px-3 py-1 font-display text-[10px] font-black tracking-[0.18em] text-[#641B2B] uppercase shadow-sm select-none ${className}`}
    >
      {text}
    </span>
  );
}

export function ScallopedDivider({
  topColor = "#F2E7D5",
  bottomColor = "#641B2B",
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
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="h-8 w-full sm:h-10"
      >
        <path
          d="M0,48 L0,24 Q30,0 60,24 T120,24 T180,24 T240,24 T300,24 T360,24 T420,24 T480,24 T540,24 T600,24 T660,24 T720,24 T780,24 T840,24 T900,24 T960,24 T1020,24 T1080,24 T1140,24 T1200,24 L1200,48 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function ScallopedBadge({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#641B2B] bg-[#FFF9F0] p-2 text-center shadow-md ${className}`}
    >
      <span className="font-display text-[9px] leading-tight font-black tracking-wider text-[#641B2B] uppercase">
        {label}
      </span>
    </div>
  );
}

export function SegmentedStrip({
  items,
  tilted = false,
  className = "",
}: {
  items: string[];
  tilted?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden border-y border-[#641B2B] bg-[#FFF9F0] ${
        tilted ? "-rotate-1 scale-[1.01]" : ""
      } ${className}`}
    >
      <div className="no-scrollbar mx-auto flex max-w-[1360px] items-center divide-x divide-[#DCC9B8] overflow-x-auto">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="shrink-0 px-6 py-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#641B2B] uppercase sm:px-8 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HandDrawnArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M36 8C20 12 18 24 28 28C16 32 14 44 26 52"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 48L27 53L30 44"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
