"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GrabfoldBook,
  type GrabfoldBookHandle,
  type Layout,
  type PageRef,
} from "grabfold/react";
import type { CentralCategory, CentralDish } from "@/lib/dataService";
import {
  buildMenuBookPages,
  formatMenuPrice,
  type MenuBookPage,
  type MenuDishRecord,
} from "@/lib/menuHelpers";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type KeyframePair = readonly [number, number];

function buildBookKeyframes(totalTransitions: number): KeyframePair[] {
  const frames: KeyframePair[] = [
    [0.0, 0],
    [0.03, 0],
  ];

  const intermediateTurns = Math.max(0, totalTransitions - 1);
  const bodyStart = 0.03;
  const closeStart = 0.77;
  const closeEnd = 0.89;

  if (intermediateTurns > 0) {
    const span = (closeStart - bodyStart) / intermediateTurns;
    for (let i = 0; i < intermediateTurns; i++) {
      const slotStart = bodyStart + i * span;
      const turnEnd = slotStart + span * 0.44;
      const plateauEnd = slotStart + span;
      frames.push([turnEnd, i + 1]);
      frames.push([plateauEnd, i + 1]);
    }
  } else {
    frames.push([closeStart, 0]);
  }

  frames.push([closeEnd, totalTransitions]);
  frames.push([1.0, totalTransitions]);

  return frames;
}

function progressToBookStep(
  progress: number,
  keyframes: KeyframePair[],
  maxStep: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < keyframes.length - 1; i++) {
    const [p0, u0] = keyframes[i];
    const [p1, u1] = keyframes[i + 1];
    if (p <= p1) {
      if (u0 === u1 || p1 <= p0) return u1;
      const t = (p - p0) / (p1 - p0);
      const smooth = t * t * (3 - 2 * t);
      return u0 + (u1 - u0) * smooth;
    }
  }
  return maxStep;
}

function stepForProgressAtTarget(
  targetPageNumber: number,
  sheetsCount: number,
  keyframes: KeyframePair[]
): number {
  const stepIndex = Math.max(1, Math.min(sheetsCount, Math.ceil(targetPageNumber / 2)));

  for (let i = 0; i < keyframes.length; i++) {
    if (keyframes[i][1] === stepIndex) {
      const next = keyframes[i + 1];
      if (next && next[1] === stepIndex) {
        return (keyframes[i][0] + next[0]) * 0.5;
      }
      return keyframes[i][0];
    }
  }
  return 0.25;
}

function leftPageRef(leaf: number, sheets: number): PageRef | null {
  if (leaf >= 0 && leaf < sheets) return { kind: "back", sheet: leaf };
  if (leaf === -1) return { kind: "cover", side: "front", face: "inside" };
  if (leaf === sheets) return { kind: "cover", side: "back", face: "outside" };
  return null;
}

function rightPageRef(leaf: number, sheets: number): PageRef | null {
  if (leaf >= 0 && leaf < sheets) return { kind: "front", sheet: leaf };
  if (leaf === -1) return { kind: "cover", side: "front", face: "outside" };
  if (leaf === sheets) return { kind: "cover", side: "back", face: "inside" };
  return null;
}

interface ScrubFlightPlan {
  direction: "next" | "prev";
  from: number;
  to: number;
  jump: boolean;
  hard: boolean;
  cell: "left" | "right";
  spine: "left" | "right";
  arriving: boolean;
  under: { left: PageRef | null; right: PageRef | null };
  resting: PageRef | null;
  turned: PageRef | null;
}

interface ScrubbableGrabfold {
  position: number;
  isTurning: boolean;
  jumpTo: (position: number) => void;
  size?: { cellHeight?: number };
  flight?: {
    plan: ScrubFlightPlan;
    progress: number;
    lift: number;
    peek: boolean;
  } | null;
  begin?: (
    plan: ScrubFlightPlan,
    source: "drag" | "api" | "keyboard",
    grabY: number,
    lift?: number,
    peek?: boolean
  ) => void;
  drawFlight?: () => void;
}

function buildStepPlan(from: number, sheets: number): ScrubFlightPlan {
  const leaf = from + 1;
  const hard = leaf === -1 || leaf === sheets;

  return {
    direction: "next",
    from,
    to: from + 1,
    jump: false,
    hard,
    cell: "right",
    spine: "left",
    arriving: false,
    under: {
      left: leftPageRef(from, sheets),
      right: rightPageRef(from + 2, sheets),
    },
    resting: rightPageRef(leaf, sheets),
    turned: leftPageRef(leaf, sheets),
  };
}

function applyGrabfoldStep(
  book: ScrubbableGrabfold | null,
  step: number,
  sheets: number,
  layout: Layout
): void {
  if (!book) return;
  const maxStep = sheets + 2;
  const clamped = Math.max(0, Math.min(maxStep, step));
  const nearest = Math.round(clamped);

  if (Math.abs(clamped - nearest) <= 0.002) {
    const pos = nearest - 2;
    if (book.isTurning || book.flight || book.position !== pos) {
      book.jumpTo(pos);
    }
    return;
  }

  const seg = Math.min(maxStep - 1, Math.max(0, Math.floor(clamped)));
  const from = seg - 2;
  const to = from + 1;
  const frac = clamped - seg;

  if (typeof book.begin === "function" && typeof book.drawFlight === "function" && layout === "spread") {
    const active = book.flight;
    if (
      !active ||
      active.peek ||
      active.plan.from !== from ||
      active.plan.to !== to
    ) {
      book.jumpTo(from);
      const cellH = book.size?.cellHeight ?? 500;
      book.begin(buildStepPlan(from, sheets), "drag", cellH / 2, 0, false);
    }
    if (book.flight) {
      book.flight.progress = frac;
      book.flight.lift = 0;
      book.drawFlight();
      return;
    }
  }

  const fallbackPos = frac >= 0.5 ? to : from;
  if (book.position !== fallbackPos) {
    book.jumpTo(fallbackPos);
  }
}

const walnutWoodBackCoverStyle: React.CSSProperties = {
  backgroundColor: "#2C160B",
  backgroundImage: [
    "radial-gradient(ellipse at 50% 45%, rgba(88, 44, 20, 0.25) 0%, rgba(28, 12, 6, 0.65) 100%)",
    'url("/images/menu/walnut-wood-grain.webp")',
  ].join(", "),
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover, cover",
  backgroundPosition: "center, center",
  boxShadow: "inset 0 0 48px rgba(0,0,0,0.72)",
  opacity: 1,
};

const coffeePaperPageStyle: React.CSSProperties = {
  backgroundColor: "#D8C0A2",
  backgroundImage: [
    "radial-gradient(ellipse at 50% 45%, rgba(235, 217, 193, 0.44) 0%, rgba(216, 192, 162, 0.14) 58%, rgba(186, 156, 120, 0.34) 100%)",
    "linear-gradient(to bottom, rgba(234, 214, 189, 0.24) 0%, rgba(216, 192, 162, 0) 50%, rgba(180, 150, 114, 0.22) 100%)",
  ].join(", "),
  opacity: 1,
};

function HardcoverEdgeTreatment({ side }: { side: "front" | "back" }) {
  const isFront = side === "front";
  return (
    <div
      className={`pointer-events-none absolute top-0 bottom-0 z-10 w-[5px] ${isFront ? "right-0" : "left-0"}`}
      style={{
        background: isFront
          ? "linear-gradient(to left, #0C0A09 0%, #3A3229 45%, #231F1B 100%)"
          : "linear-gradient(to right, #0C0A09 0%, #3A3229 45%, #231F1B 100%)",
      }}
    />
  );
}

function CoverHingeCrease({ side }: { side: "front" | "back" }) {
  const isFront = side === "front";
  return (
    <div
      className={`pointer-events-none absolute top-0 bottom-0 z-10 ${isFront ? "left-0" : "right-0"} w-7 sm:w-8 flex ${isFront ? "flex-row" : "flex-row-reverse"}`}
      style={{
        background: isFront
          ? "linear-gradient(to right, #1D120C 0%, #342117 45%, #24150D 100%)"
          : "linear-gradient(to left, #1D120C 0%, #342117 45%, #24150D 100%)",
      }}
    >
      <div className="w-[1px] h-full bg-black/70" style={{ marginInline: "10px" }} />
      <div className="w-[1px] h-full bg-[#4A3D2F]/25" />
    </div>
  );
}

function LeatherCoverBorder({ side }: { side: "front" | "back" }) {
  const isFront = side === "front";
  return (
    <div
      className={`pointer-events-none absolute inset-4 sm:inset-6 ${isFront ? "left-8 sm:left-10" : "right-8 sm:right-10"} border border-[#C5A059]/45 rounded-sm z-10`}
    >
      <div className="absolute inset-1.5 border border-[#C5A059]/25 rounded-sm" />
    </div>
  );
}

function GutterCurvatureShading({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      className={`pointer-events-none absolute top-0 bottom-0 ${isLeft ? "right-0" : "left-0"} w-10 sm:w-14 z-10`}
      style={{
        background: isLeft
          ? "linear-gradient(to left, rgba(36,21,10,0.24) 0%, rgba(36,21,10,0.08) 45%, transparent 100%)"
          : "linear-gradient(to right, rgba(36,21,10,0.24) 0%, rgba(36,21,10,0.08) 45%, transparent 100%)",
      }}
    />
  );
}

function PaperPageWrapper({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  const isLeft = side === "left";
  return (
    <div
      className={`w-full h-full text-[#24160E] relative overflow-hidden ${isLeft
        ? "rounded-l-[4px] border-l border-t border-b border-[#B49672]/80"
        : "rounded-r-[4px] border-r border-t border-b border-[#B49672]/80"
        }`}
      style={{
        ...coffeePaperPageStyle,
        boxShadow: isLeft
          ? "inset -1px 0 3px rgba(36,21,10,0.08)"
          : "inset 1px 0 3px rgba(36,21,10,0.08)",
      }}
    >
      <GutterCurvatureShading side={side} />
      <div className="relative z-20 w-full h-full">{children}</div>
    </div>
  );
}

function attachGrabfoldEnforcer(bookEl: HTMLElement): () => void {
  const PAPER_BG = "#D8C0A2";
  const SHEET_Z = "20";
  const PAGES_Z = "1";

  function enforce() {
    const sheets = bookEl.querySelectorAll<HTMLElement>(".grabfold-sheet");
    sheets.forEach((sh) => {
      if (sh.style.zIndex !== SHEET_Z) sh.style.zIndex = SHEET_Z;
    });

    const pages = bookEl.querySelector<HTMLElement>(".grabfold-pages");
    if (pages && pages.style.zIndex !== PAGES_Z) pages.style.zIndex = PAGES_Z;

    const flaps = bookEl.querySelectorAll<HTMLElement>(".grabfold-flap");
    flaps.forEach((flap) => {
      const sheet = flap.closest<HTMLElement>(".grabfold-sheet");
      if (!sheet || sheet.style.display === "none") return;
      flap.style.backgroundColor = PAPER_BG;
      if (flap.style.opacity !== "1") flap.style.opacity = "1";
    });

    const leafs = bookEl.querySelectorAll<HTMLElement>(".grabfold-leaf");
    leafs.forEach((leaf) => {
      leaf.style.backgroundColor = PAPER_BG;
      if (leaf.style.opacity !== "1") leaf.style.opacity = "1";
    });

    const boardFaces = bookEl.querySelectorAll<HTMLElement>(".grabfold-board-face");
    boardFaces.forEach((face) => {
      if (face.style.opacity !== "1") face.style.opacity = "1";
    });

    const pageCells = bookEl.querySelectorAll<HTMLElement>(".grabfold-page");
    pageCells.forEach((cell) => {
      cell.style.backgroundColor = PAPER_BG;
      if (cell.style.opacity !== "1") cell.style.opacity = "1";
    });
  }

  enforce();
  const observer = new MutationObserver(enforce);
  observer.observe(bookEl, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style"],
  });

  return () => observer.disconnect();
}

function FrontCover() {
  return (
    <div className="w-full h-full bg-[#3D101C] text-[#FFF9F0] overflow-hidden relative select-none rounded-r-[6px] rounded-l-none flex flex-col items-center justify-between p-8 text-center">
      <HardcoverEdgeTreatment side="front" />
      <CoverHingeCrease side="front" />
      <LeatherCoverBorder side="front" />
      <div className="h-4" />
      <div className="relative z-10 flex flex-col items-center">
        <h3 className="font-display text-4xl font-black italic tracking-tight text-[#FFF9F0]">
          Mughal
        </h3>
        <p className="mt-1 font-display text-2xl font-bold italic text-[#D4AF37]">
          Xpress
        </p>
        <div className="my-5 h-px w-12 bg-[#D4AF37]/70" />
        <p className="font-display text-sm italic text-[#F2E7D5]">The Master Menu</p>
        <p className="mt-1.5 text-xs italic text-[#D4AF37]/90">Good Food · Great Mood</p>
      </div>
      <p className="relative z-10 text-[10px] tracking-[0.28em] uppercase text-[#D4AF37]/80">
        MUGHAL XPRESS
      </p>
    </div>
  );
}

function BackCover() {
  return (
    <div
      className="w-full h-full text-white p-6 sm:p-10 flex flex-col justify-between border-t border-l border-b border-[#3A2216]/80 overflow-hidden relative select-none rounded-l-[6px] rounded-r-none"
      style={walnutWoodBackCoverStyle}
    >
      <HardcoverEdgeTreatment side="back" />
      <CoverHingeCrease side="back" />
      <LeatherCoverBorder side="back" />

      <div className="relative z-20 h-4 sm:h-8" />

      <div className="relative z-20 text-center my-auto px-4 max-w-sm mx-auto space-y-4 sm:space-y-5">
        <div>
          <h2 className="font-bodoni italic font-bold text-2xl sm:text-3xl text-[#F4EFE5] tracking-tight">
            The Menu
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#C5A059] mt-1">
            Signature Collection
          </p>
        </div>

        <div className="w-12 h-[1px] bg-[#C5A059]/30 mx-auto" />

        <div className="space-y-2 text-xs sm:text-[13px] text-[#E3DACD]/90">
          <p className="font-sans font-medium tracking-wide text-[#F4EFE5]">
            +91 98492 86169
          </p>
          <p className="font-serif text-[#A69986] text-xs leading-relaxed max-w-xs mx-auto">
            Crafted Fresh Daily
          </p>
          <p className="font-sans text-[11px] sm:text-xs text-[#C5A059] tracking-wider uppercase pt-0.5">
            Open Daily: 1:00 PM — 11:30 PM
          </p>
        </div>
      </div>

      <div className="relative z-20 text-center pb-2 sm:pb-3">
        <p className="font-serif italic text-xs text-[#A69986]">
          Bade Miyan Kababs
        </p>
      </div>
    </div>
  );
}

function MenuCategoryBookPage({
  page,
  side,
  onSelectItem,
  onHoverItem,
  oppositeHoveredItem,
}: {
  page: MenuBookPage;
  side: "left" | "right";
  onSelectItem: (item: MenuDishRecord, categoryName: string, pageNumber: number) => void;
  onHoverItem: (item: MenuDishRecord | null) => void;
  oppositeHoveredItem: MenuDishRecord | null;
}) {
  const formattedPageNum = String(page.pageNumber).padStart(2, "0");
  const visibleItems = page.items.slice(0, 5);
  const previewImage = oppositeHoveredItem?.image || "";

  return (
    <div className="relative w-full h-full px-5 py-5 sm:px-7 sm:py-7 md:px-8 md:py-8 flex flex-col justify-between text-[#24160E]">
      {/* Opposite-Page Dish Image Preview Overlay */}
      <div
        aria-hidden={!oppositeHoveredItem}
        className={`absolute inset-4 z-30 rounded-[3px] bg-[#f7f1e3]/96 border border-[#c59b57]/45 shadow-[0_12px_32px_rgba(36,22,14,0.18)] flex flex-col items-center justify-center p-5 text-center pointer-events-none transition-all duration-300 ease-out ${
          oppositeHoveredItem
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-2"
        }`}
      >
        {oppositeHoveredItem && (
          <>
            <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden border border-[#6B4C1B]/25 bg-[#e9dec6] mb-4 shadow-inner">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt={oppositeHoveredItem.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out scale-100"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs italic text-[#6B4C1B]/70">
                  No image available
                </div>
              )}
            </div>
            <h3
              style={{
                fontFamily:
                  'var(--font-cormorant-garamond), "Cormorant Garamond", Georgia, serif',
              }}
              className="font-semibold text-xl sm:text-2xl text-[#24160E] leading-snug"
            >
              {oppositeHoveredItem.name}
            </h3>
            <span className="mt-1 font-sans text-sm font-semibold text-[#6B4C1B]">
              {formatMenuPrice(oppositeHoveredItem.price)}
            </span>
            {(oppositeHoveredItem.desc_line1 || oppositeHoveredItem.description) && (
              <p className="mt-2 font-sans text-xs text-[#4E3824]/90 line-clamp-2 max-w-[280px]">
                {oppositeHoveredItem.desc_line1 || oppositeHoveredItem.description}
              </p>
            )}
          </>
        )}
      </div>

      <div>
        <div className="pb-2 sm:pb-2.5 flex items-baseline justify-between gap-2">
          <h2
            style={{
              fontFamily:
                'var(--font-cormorant-garamond), "Cormorant Garamond", Georgia, serif',
            }}
            className="font-semibold text-[23px] sm:text-[27px] md:text-[30px] text-[#24160E] leading-tight tracking-[-0.01em]"
          >
            {page.categoryName}
          </h2>
          {page.totalParts > 1 && (
            <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#6B4C1B] shrink-0">
              {page.partIndex + 1} / {page.totalParts}
            </span>
          )}
        </div>

        <div className="mt-3 sm:mt-4">
          {visibleItems.map((item, idx) => {
            const formattedPrice = formatMenuPrice(item.price);
            const hasPrice = Boolean((item.price ?? "").trim());
            const showDividerBetween = idx < visibleItems.length - 1;

            return (
              <div key={item.id}>
                <button
                  type="button"
                  data-grabfold-no-peek
                  onMouseEnter={() => onHoverItem(item)}
                  onMouseLeave={() => onHoverItem(null)}
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectItem(item, page.categoryName, page.pageNumber);
                  }}
                  className="group w-full text-left py-2.5 sm:py-3.5 first:pt-1.5 flex flex-col cursor-pointer transition-colors duration-200 focus:outline-none"
                >
                  <div className="w-full flex items-baseline justify-between gap-2">
                    <span className="font-sans font-medium text-[14.5px] sm:text-[15.5px] text-[#24160E] group-hover:text-[#5B3D16] transition-colors">
                      {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 mx-2 border-b border-dotted border-[#7A5923]/30 group-hover:border-[#6B4C1B]/55 transition-colors self-center"
                    />
                    <span
                      className={`font-sans shrink-0 ${hasPrice
                        ? "font-semibold text-[13.5px] sm:text-[14.5px] text-[#6B4C1B]"
                        : "text-xs text-[#6B4C1B]/85"
                        }`}
                    >
                      {formattedPrice}
                    </span>
                  </div>
                  {(item.description || item.desc_line1) && (
                    <p className="font-sans text-[11px] text-[#4E3824]/90 leading-snug mt-1 line-clamp-1 pr-2">
                      {item.desc_line1 || item.description}
                    </p>
                  )}
                </button>
                {showDividerBetween && (
                  <div aria-hidden="true" className="h-[1px] w-full bg-[#6B4C1B]/22" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-2.5 sm:pt-3 flex items-center justify-between text-[10.5px] sm:text-xs text-[#6B4C1B] font-sans">
        {side === "left" ? (
          <>
            <span>The Menu</span>
            <span className="font-semibold tracking-widest">{formattedPageNum}</span>
          </>
        ) : (
          <>
            <span className="font-semibold tracking-widest">{formattedPageNum}</span>
            <span>The Menu</span>
          </>
        )}
      </div>
    </div>
  );
}

function ColophonInsideBackPage({ pageNumber }: { pageNumber: number }) {
  return (
    <div className="relative w-full h-full px-6 py-7 sm:px-8 sm:py-9 flex flex-col justify-between text-[#24160E]">
      <div className="h-4" />

      <div className="text-center max-w-xs mx-auto space-y-3 my-auto">
        <p
          style={{
            fontFamily:
              'var(--font-cormorant-garamond), "Cormorant Garamond", Georgia, serif',
          }}
          className="font-semibold text-2xl sm:text-3xl text-[#24160E]"
        >
          Bade Miyan Kababs
        </p>
        <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#6B4C1B]">
          Select any dish to view details
        </p>
      </div>

      <div className="pt-3 flex items-center justify-between text-xs text-[#6B4C1B] font-sans">
        <span className="font-semibold tracking-widest">
          {String(pageNumber).padStart(2, "0")}
        </span>
        <span>Bade Miyan Kababs</span>
      </div>
    </div>
  );
}

interface DesktopMenuBookProps {
  dishes: CentralDish[];
  categories: CentralCategory[];
  onSelectItem: (item: MenuDishRecord, categoryName: string, pageNumber: number) => void;
}

export default function DesktopMenuBook({
  dishes,
  categories,
  onSelectItem,
}: DesktopMenuBookProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedContainerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookContainerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const bookRef = useRef<GrabfoldBookHandle>(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [hoveredDish, setHoveredDish] = useState<{
    item: MenuDishRecord;
    side: "left" | "right";
  } | null>(null);

  const bookPages = useMemo(
    () => buildMenuBookPages(categories, dishes),
    [categories, dishes]
  );

  const totalSheets = useMemo(() => {
    const count = Math.max(2, bookPages.length);
    return Math.max(1, Math.ceil(Math.max(0, count - 2) / 2));
  }, [bookPages.length]);

  const keyframes = useMemo(
    () => buildBookKeyframes(totalSheets + 2),
    [totalSheets]
  );

  useEffect(() => {
    if (!bookContainerRef.current) return;
    return attachGrabfoldEnforcer(bookContainerRef.current);
  }, []);

  const renderedStepRef = useRef({ value: 0 });

  useEffect(() => {
    const coreBook =
      (bookRef.current?.book ?? null) as unknown as ScrubbableGrabfold | null;
    if (!coreBook) return;

    const tween = gsap.to(renderedStepRef.current, {
      value: currentStep,
      duration: 0.75,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => {
        applyGrabfoldStep(
          coreBook,
          renderedStepRef.current.value,
          totalSheets,
          "spread"
        );
      },
    });

    return () => {
      tween.kill();
    };
  }, [currentStep, totalSheets]);

  /* ScrollTrigger removed: controlled via Back & Forth buttons */
  void scrollTriggerRef;
  void keyframes;
  const renderPage = (page: PageRef) => {
    if (
      page.kind === "cover" &&
      page.side === "front" &&
      page.face === "outside"
    ) {
      return <FrontCover />;
    }

    if (
      page.kind === "cover" &&
      page.side === "back" &&
      page.face === "outside"
    ) {
      return <BackCover />;
    }

    let linearIndex = -1;
    let side: "left" | "right" = "right";

    if (page.kind === "cover" && page.side === "front" && page.face === "inside") {
      linearIndex = 0;
      side = "left";
    } else if (page.kind === "front") {
      linearIndex = page.sheet * 2 + 1;
      side = "right";
    } else if (page.kind === "back") {
      linearIndex = page.sheet * 2 + 2;
      side = "left";
    } else if (page.kind === "cover" && page.side === "back" && page.face === "inside") {
      linearIndex = totalSheets * 2 + 1;
      side = "right";
    }

    const pageData = linearIndex >= 0 ? bookPages[linearIndex] : undefined;

    if (pageData) {
      return (
        <PaperPageWrapper side={side}>
          <MenuCategoryBookPage
            page={pageData}
            side={side}
            onSelectItem={onSelectItem}
            onHoverItem={(item) => setHoveredDish(item ? { item, side } : null)}
            oppositeHoveredItem={
              hoveredDish && hoveredDish.side !== side ? hoveredDish.item : null
            }
          />
        </PaperPageWrapper>
      );
    }

    return (
      <PaperPageWrapper side={side}>
        <ColophonInsideBackPage pageNumber={bookPages.length + 1} />
      </PaperPageWrapper>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="menu-book-section"
      suppressHydrationWarning
      className="relative w-full bg-[#2A0B12] text-[#F8F5EE] select-none overflow-x-clip py-16"
    >
      <div
        ref={pinnedContainerRef}
        className="w-full flex flex-col items-center justify-center overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,133,40,0.06)_0%,transparent_75%)]" />

        <div
          ref={headerRef}
          className="relative z-10 text-left w-full max-w-5xl px-6 sm:px-8 mb-3 sm:mb-6 flex items-baseline justify-between gap-4 will-change-transform"
        >
          <h2 className="font-bodoni italic font-normal text-3xl sm:text-4xl md:text-5xl text-[#F8F5EE] tracking-[-0.015em]">
            The Master Menu
          </h2>
          <Link
            href="/menu"
            className="min-h-[44px] inline-flex items-center font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#E5BE64] hover:text-[#F8F5EE] border-b border-[#E5BE64]/45 pb-0.5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E5BE64] shrink-0"
          >
            Full Menu &rarr;
          </Link>
        </div>

        <div
          ref={stageRef}
          suppressHydrationWarning
          className="relative z-20 flex items-center justify-center will-change-transform w-full max-w-5xl h-[520px] sm:h-[560px] md:h-[600px] px-4"
        >
          <div
            ref={bookContainerRef}
            suppressHydrationWarning
            className="grabfold-book-wrapper w-full h-full relative"
            style={{ width: "100%", height: "100%" }}
          >
            <GrabfoldBook
              key={`spread-${totalSheets}`}
              ref={bookRef}
              className="w-full h-full relative"
              style={{ width: "100%", height: "100%" }}
              sheets={totalSheets}
              covers="hard"
              layout="spread"
              pageRatio={0.78}
              fit="contain"
              grabBlock={true}
              duration={650}
              thickness={12}
              shadow={0.42}
              gutter={0.1}
              lift={35}
              gestures={true}
              flick={true}
              peek={true}
              center={true}
              defaultPosition={-2}
              renderPage={renderPage}
            />
          </div>
        </div>

        {/* Back & Forth Page Controls */}
        <div className="relative z-20 mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={currentStep <= 0}
            onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
            className="px-4 py-2 rounded border border-[#E5BE64]/45 bg-[#1A1008]/90 text-[#E5BE64] hover:bg-[#2E1A0C] hover:text-[#F8F5EE] disabled:opacity-35 disabled:cursor-not-allowed font-sans text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            ← Previous
          </button>
          <span className="font-sans text-[11px] tracking-[0.18em] text-[#E5BE64]/80 uppercase">
            {currentStep === 0
              ? "Cover"
              : currentStep > totalSheets
              ? "Back"
              : `Page ${currentStep} / ${totalSheets}`}
          </span>
          <button
            type="button"
            disabled={currentStep >= totalSheets + 1}
            onClick={() => setCurrentStep((s) => Math.min(totalSheets + 1, s + 1))}
            className="px-4 py-2 rounded border border-[#E5BE64]/45 bg-[#1A1008]/90 text-[#E5BE64] hover:bg-[#2E1A0C] hover:text-[#F8F5EE] disabled:opacity-35 disabled:cursor-not-allowed font-sans text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
