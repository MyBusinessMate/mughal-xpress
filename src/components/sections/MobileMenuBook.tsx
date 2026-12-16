"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CentralCategory, CentralDish } from "@/lib/dataService";
import {
  buildMenuBookPages,
  formatMenuPrice,
  type MenuBookPage,
  type MenuDishRecord,
} from "@/lib/menuHelpers";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const walnutBackStyle: React.CSSProperties = {
  backgroundColor: "#3D101C",
  backgroundImage:
    "radial-gradient(ellipse at 50% 45%, rgba(142, 51, 71, 0.35) 0%, rgba(30, 6, 12, 0.9) 100%)",
};

const coffeePaperSheetStyle: React.CSSProperties = {
  backgroundColor: "#D8C0A2",
  backgroundImage: [
    "radial-gradient(ellipse at 50% 42%, rgba(238, 220, 196, 0.48) 0%, rgba(216, 192, 162, 0.14) 60%, rgba(178, 146, 110, 0.34) 100%)",
    "linear-gradient(to bottom, rgba(160, 128, 92, 0.16) 0%, rgba(216, 192, 162, 0) 14%, rgba(176, 144, 108, 0.22) 100%)",
  ].join(", "),
};

/**
 * Evenly spaced semicircular ticket cut-outs along the top perforation edge.
 */
const ticketPerforationMask: React.CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(circle at 11px 0px, transparent 4.8px, #000 5.3px)",
  maskImage:
    "radial-gradient(circle at 11px 0px, transparent 4.8px, #000 5.3px)",
  WebkitMaskSize: "22px 100%",
  maskSize: "22px 100%",
  WebkitMaskRepeat: "repeat-x",
  maskRepeat: "repeat-x",
};

/**
 * Top stub semicircular notches matching the detaching sheet below.
 */
const topStubPerforationMask: React.CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(circle at 11px 100%, transparent 4.8px, #000 5.3px)",
  maskImage:
    "radial-gradient(circle at 11px 100%, transparent 4.8px, #000 5.3px)",
  WebkitMaskSize: "22px 100%",
  maskSize: "22px 100%",
  WebkitMaskRepeat: "repeat-x",
  maskRepeat: "repeat-x",
};

function applyHorizontalTicketTear(
  sheetEl: HTMLDivElement,
  perfGlowEl: HTMLDivElement | null,
  progress: number
) {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.001) {
    sheetEl.style.clipPath = "inset(0% 0% 0% 0%)";
    if (perfGlowEl) {
      perfGlowEl.style.opacity = "0";
      perfGlowEl.style.clipPath = "inset(0 100% 0 0)";
    }
    return;
  }

  // Progressive horizontal separation along the perforation from left (0%) to right (100%)
  const frontX = Math.min(100, p * 100);
  const gapPct = 2.6;
  sheetEl.style.clipPath = `polygon(0% ${gapPct}%, ${frontX.toFixed(1)}% ${gapPct}%, ${Math.min(100, frontX + 4).toFixed(1)}% 0%, 100% 0%, 100% 100%, 0% 100%)`;

  if (perfGlowEl) {
    perfGlowEl.style.opacity = p >= 0.99 ? "0" : "1";
    perfGlowEl.style.clipPath = `inset(0 ${(100 - frontX).toFixed(1)}% 0 0)`;
  }
}

interface MobileMenuBookProps {
  dishes: CentralDish[];
  categories: CentralCategory[];
  onSelectItem: (item: MenuDishRecord, categoryName: string, pageNumber: number) => void;
}

export default function MobileMenuBook({
  dishes,
  categories,
  onSelectItem,
}: MobileMenuBookProps) {
  const menuSectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const perfGlowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startY: number;
    startX: number;
    startScroll: number;
  }>({ active: false, startY: 0, startX: 0, startScroll: 0 });

  const bookPages: MenuBookPage[] = useMemo(
    () => buildMenuBookPages(categories, dishes),
    [categories, dishes]
  );

  // Total sheets: Front Cover (0) + Category Pages (1..N) + Back Cover (N+1)
  const totalPages = bookPages.length;
  const totalSheets = totalPages + 2;

  useLayoutEffect(() => {
    const section = menuSectionRef.current;
    const pinTarget = containerRef.current || section;
    if (!section || !pinTarget) return;

    const sheets = sheetRefs.current.slice(0, totalSheets).filter(Boolean) as HTMLDivElement[];
    if (sheets.length === 0) return;

    const tearableCount = Math.max(0, sheets.length - 1);
    const finalHoldUnits = 0.85;
    const totalTimelineUnits = tearableCount + finalHoldUnits;

    const getScrollDistance = () => {
      const vh = window.innerHeight;
      return Math.max(vh * 5.2, sheets.length * vh * 0.56);
    };

    sheets.forEach((sheet, idx) => {
      gsap.set(sheet, {
        y: 0,
        rotation: 0,
        rotateX: 0,
        scale: 1,
        autoAlpha: 1,
        pointerEvents: "auto",
        zIndex: sheets.length - idx,
        transformOrigin: "right top",
        transformPerspective: 1800,
      });
      applyHorizontalTicketTear(sheet, perfGlowRefs.current[idx] ?? null, 0);
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      // Sheets 0 (Front Cover) .. N (Last Category Page) tear horizontally along top perforation and fall down,
      // leaving Sheet N+1 (Back Cover with contact info) cleanly seated at the end.
      for (let idx = 0; idx < tearableCount; idx++) {
        const sheet = sheets[idx];
        const glow = perfGlowRefs.current[idx] ?? null;
        const tearProxy = { p: 0 };

        // Phase A (0.00 -> 0.46): Horizontal rip along semicircular perforation + slight downward tilt on torn side
        tl.to(
          tearProxy,
          {
            p: 1,
            ease: "none",
            duration: 0.46,
            onUpdate: () => {
              applyHorizontalTicketTear(sheet, glow, tearProxy.p);
            },
          },
          idx
        );

        tl.to(
          sheet,
          {
            y: 10,
            rotation: -3.2,
            rotateX: -6,
            ease: "power1.inOut",
            duration: 0.46,
          },
          idx
        );

        // Phase B (0.46 -> 0.92): Detached sheet rotates & falls freely DOWNWARD beyond the book's bottom edge
        tl.set(sheet, { pointerEvents: "none" }, idx + 0.45);
        tl.to(
          sheet,
          {
            y: () => Math.max(480, window.innerHeight * 0.72),
            rotation: -8.5,
            rotateX: -14,
            scale: 0.94,
            ease: "power2.in",
            duration: 0.46,
          },
          idx + 0.46
        );

        tl.to(
          sheet,
          {
            autoAlpha: 0,
            ease: "none",
            duration: 0.12,
          },
          idx + 0.84
        );
      }

      // Hold the final Back Cover completely visible
      tl.to({}, { duration: finalHoldUnits }, tearableCount);

      /* ScrollTrigger removed: controlled via Previous / Next buttons */
      tlRef.current = tl;
      tl.pause(0);
    }, section);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, [totalPages, totalSheets]);

  // Manual grab-and-tear handler along the horizontal perforation strip:
  // Drives window.scrollY within [st.start, st.end] so manual drag & scroll are 100% unified.
  const handlePerforationPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stRef.current;
    if (!st) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      startY: e.clientY,
      startX: e.clientX,
      startScroll: window.scrollY,
    };
  };

  const handlePerforationPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stRef.current;
    if (!dragStateRef.current.active || !st) return;
    const dy = e.clientY - dragStateRef.current.startY;
    const dx = e.clientX - dragStateRef.current.startX;
    // Dragging down or rightward across the perforation advances tear; dragging up reconnects
    const delta = dy * 2.2 + dx * 1.4;
    const nextScroll = Math.max(st.start, Math.min(st.end, dragStateRef.current.startScroll + delta));
    window.scrollTo({ top: nextScroll, behavior: "instant" });
    ScrollTrigger.update();
  };

  const handlePerforationPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.active) {
      dragStateRef.current.active = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
    }
  };

  return (
    <section
      ref={menuSectionRef}
      id="menu-book-section"
      className="relative w-full bg-[#060606] text-[#F8F5EE] overflow-x-clip select-none"
    >
      <div
        ref={containerRef}
        className="w-full h-[100dvh] pt-[72px] pb-7 px-5 sm:px-8 flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Compact Header Strip */}
        <div className="w-[min(86vw,calc((100dvh-175px)*0.789))] max-w-[360px] flex items-end justify-between px-0.5 shrink-0 pb-3">
          <div>
            <h2 className="font-bodoni italic font-normal text-xl min-[375px]:text-2xl text-[#F8F5EE] tracking-[-0.015em] leading-none">
              The Master Menu
            </h2>
          </div>

          <Link
            href="/menu"
            className="text-[10px] uppercase tracking-[0.24em] text-[#E5BE64] border-b border-[#E5BE64]/70 pb-0.5 hover:text-[#F8F5EE] hover:border-[#F8F5EE] transition-colors font-sans shrink-0"
          >
            Full Menu &rarr;
          </Link>
        </div>

        {/* Proportional Walnut Restaurant Menu Folder with overflow-visible so torn pages fall freely below */}
        <div className="relative w-[min(86vw,calc((100dvh-175px)*0.789))] max-w-[360px] aspect-[764/968] shrink-0 flex flex-col rounded-[8px] overflow-visible shadow-[0_24px_60px_rgba(0,0,0,0.88)] border border-[#4A2B18]/60 bg-[#2C160B]">
          {/* Attached Top Stub (walnut wood + left leather spine + semicircular ticket notches along bottom seam) */}
          <div
            className="relative z-40 w-full h-[22px] shrink-0 overflow-hidden rounded-t-[8px]"
            style={{
              ...walnutBackStyle,
              ...topStubPerforationMask,
              boxShadow: "0 4px 10px rgba(0,0,0,0.45)",
            }}
          >
            {/* Left leather spine continuation */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[20px] border-r border-black/50"
              style={{
                background:
                  "linear-gradient(to right, #1D120C 0%, #3A2519 48%, #22140D 100%)",
              }}
            />
          </div>

          {/* Interactive Manual Grab Zone right along the Horizontal Perforation Line */}
          <div
            role="slider"
            aria-label="Drag or scroll to tear menu page along perforation"
            aria-valuemin={0}
            aria-valuemax={totalSheets - 1}
            aria-valuenow={0}
            tabIndex={0}
            onPointerDown={handlePerforationPointerDown}
            onPointerMove={handlePerforationPointerMove}
            onPointerUp={handlePerforationPointerEnd}
            onPointerCancel={handlePerforationPointerEnd}
            className="absolute top-[6px] inset-x-0 h-[40px] z-50 cursor-grab active:cursor-grabbing touch-none"
          />

          {/* Ticket-Tear Sheet Stack Stage (overflow-visible so detached sheets fall past bottom edge) */}
          <div className="relative flex-1 min-h-0 w-full overflow-visible">
            {/* Sheet 0: Exact Walnut Wood Front Cover (matching desktop FrontCover) */}
            <div
              ref={(el) => {
                sheetRefs.current[0] = el;
              }}
              data-sheet-index={0}
              data-sheet-type="front-cover"
              className="tear-menu-sheet mobile-book-cover absolute inset-0 rounded-b-[8px] overflow-hidden will-change-transform bg-[#2C160B]"
              style={{
                ...ticketPerforationMask,
                boxShadow: "0 14px 32px rgba(0,0,0,0.75)",
              }}
            >
              <div
                ref={(el) => {
                  perfGlowRefs.current[0] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[8px] z-30 bg-gradient-to-b from-[#E5BE64]/45 to-transparent opacity-0"
              />
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-between bg-[#3D101C] p-6 text-center text-[#FFF9F0]">
                <div className="pointer-events-none absolute inset-3 border border-[#c59b57]/55 rounded-[2px]">
                  <div className="absolute inset-1.5 border border-[#c59b57]/35 rounded-[1px]" />
                </div>
                <div className="h-3" />
                <div className="relative z-10 flex flex-col items-center">
                  <h3 className="font-display text-3xl font-black italic tracking-tight text-[#FFF9F0]">
                    Mughal
                  </h3>
                  <p className="mt-1 font-display text-xl font-bold italic text-[#D4AF37]">
                    Xpress
                  </p>
                  <div className="my-4 h-px w-10 bg-[#D4AF37]/70" />
                  <p className="font-display text-xs italic text-[#F2E7D5]">The Master Menu</p>
                  <p className="mt-1 text-[11px] italic text-[#D4AF37]/90">
                    Good Food · Great Mood
                  </p>
                </div>
                <p className="relative z-10 text-[9px] tracking-[0.26em] uppercase text-[#D4AF37]/80">
                  MUGHAL XPRESS
                </p>
              </div>
            </div>

            {/* Sheets 1..N: Coffee-Beige Menu Category Pages (Max 5 items/page, 0 food photos) */}
            {bookPages.map((page, pageIdx) => {
              const sheetIdx = pageIdx + 1;
              return (
                <div
                  key={`${page.categoryId}-part-${page.partIndex}`}
                  ref={(el) => {
                    sheetRefs.current[sheetIdx] = el;
                  }}
                  data-sheet-index={sheetIdx}
                  data-page-number={page.pageNumber}
                  className="tear-menu-sheet absolute inset-0 rounded-b-[8px] overflow-hidden flex flex-col justify-between pl-[38px] min-[375px]:pl-[42px] pr-[20px] min-[375px]:pr-[24px] pt-[26px] min-[375px]:pt-[30px] pb-[20px] min-[375px]:pb-[22px] will-change-transform"
                  style={{
                    ...coffeePaperSheetStyle,
                    ...ticketPerforationMask,
                    boxShadow: "0 10px 26px rgba(18, 10, 4, 0.52)",
                  }}
                >
                  {/* Left walnut folder spine visible behind the paper stack */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-[18px] z-20 border-r border-black/45"
                    style={{
                      background:
                        "linear-gradient(to right, #1D120C 0%, #3A2519 50%, #22140D 100%)",
                    }}
                  />

                  {/* Subtle rip highlight along active perforation */}
                  <div
                    ref={(el) => {
                      perfGlowRefs.current[sheetIdx] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[7px] z-30 bg-gradient-to-b from-[#24160E]/30 to-transparent opacity-0"
                  />

                  {/* Thin inner decorative frame inset evenly inside the usable paper area */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[28px] right-[10px] top-[14px] bottom-[10px] border border-[#24160E]/20 rounded-[2px]"
                  />

                  {/* Category Heading + Dishes */}
                  <div className="relative z-10 flex flex-col min-h-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2 pb-2 mb-1 border-b border-[#24160E]/22">
                      <div className="min-w-0">
                        <h3 className="font-bodoni text-[19px] min-[375px]:text-[22px] font-medium text-[#24160E] leading-[1.1] tracking-[-0.01em] truncate">
                          {page.categoryName}
                        </h3>
                        {page.partIndex > 0 && (
                          <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#7A5428] font-sans mt-0.5">
                            Continued
                          </p>
                        )}
                      </div>

                      {page.totalParts > 1 && (
                        <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#24160E]/65 font-sans shrink-0">
                          {page.partIndex + 1} / {page.totalParts}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-start divide-y divide-[#24160E]/12">
                      {page.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            onSelectItem(item, page.categoryName, page.pageNumber)
                          }
                          className="group w-full text-left py-1.5 min-[375px]:py-2 px-0 flex items-baseline gap-2.5 cursor-pointer transition-colors hover:bg-[#24160E]/[0.04] active:bg-[#24160E]/[0.08] rounded-[2px]"
                        >
                          <span className="font-sans text-[13px] min-[375px]:text-[14px] font-medium text-[#24160E] group-hover:text-[#7A4B16] transition-colors shrink-0 max-w-[65%] leading-snug">
                            {item.name}
                          </span>

                          <span className="flex-1 border-b border-dotted border-[#24160E]/35 mb-[3px] min-w-[14px]" />

                          <span className="font-sans text-[12.5px] min-[375px]:text-[13.5px] font-semibold text-[#24160E] tabular-nums shrink-0 text-right">
                            {formatMenuPrice(item.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sheet Footer */}
                  <div className="relative z-10 flex items-center justify-between pt-2 mt-2 border-t border-[#24160E]/18 text-[9px] min-[375px]:text-[9.5px] uppercase tracking-[0.2em] text-[#24160E]/68 font-sans shrink-0">
                    <span>
                      Page {String(page.pageNumber).padStart(2, "0")} /{" "}
                      {String(totalPages).padStart(2, "0")}
                    </span>
                    <span>Tap Dish for Details</span>
                  </div>
                </div>
              );
            })}

            {/* Final Sheet (N+1): Walnut Wood Back Cover with Restaurant Contact Info */}
            <div
              ref={(el) => {
                sheetRefs.current[totalSheets - 1] = el;
              }}
              data-sheet-index={totalSheets - 1}
              data-sheet-type="back-cover"
              className="tear-menu-sheet mobile-back-cover absolute inset-0 rounded-b-[8px] text-white pl-7 pr-5 py-5 flex flex-col justify-between overflow-hidden will-change-transform"
              style={walnutBackStyle}
            >
              {/* Left leather spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-[20px] z-10 border-r border-black/50"
                style={{
                  background:
                    "linear-gradient(to right, #1D120C 0%, #3A2519 50%, #22140D 100%)",
                }}
              />

              {/* Double antique-gold border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 left-6 border border-[#C5A059]/45 rounded-sm z-10"
              >
                <div className="absolute inset-1.5 border border-[#C5A059]/25 rounded-sm" />
              </div>

              <div className="relative z-20 h-2" />

              <div className="relative z-20 text-center my-auto px-2.5 space-y-3">
                <div>
                  <h3 className="font-display italic font-bold text-xl min-[375px]:text-2xl text-[#FFF9F0] tracking-tight">
                    Mughal Xpress
                  </h3>
                  <p className="font-hand text-lg text-[#D4AF37] mt-0.5">
                    Good Food · Great Mood
                  </p>
                </div>

                <div className="w-10 h-[1px] bg-[#C5A059]/40 mx-auto" />

                <p className="text-xs text-[#F2E7D5]/80 max-w-[230px] mx-auto">
                  Legendary Hyderabadi biryanis, char-grilled starters, and bold flavours.
                </p>

                <div className="pt-1">
                  <Link
                    href="/menu"
                    className="inline-block rounded-full border border-[#C5A059]/60 px-5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#E5BE64] hover:bg-[#C5A059] hover:text-[#3D101C] transition-colors font-sans"
                  >
                    Explore Full Catalogue &rarr;
                  </Link>
                </div>
              </div>

              <div className="relative z-20 text-center pb-1">
                <p className="font-display text-[10px] tracking-[0.25em] uppercase text-[#C5A059]">
                  MUGHAL XPRESS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Controls (Direct Timeline Control, No Scroll-Lock) */}
        <div className="mt-5 flex w-full max-w-[340px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              const tl = tlRef.current;
              if (!tl) return;
              const prevTime = Math.max(0, Math.floor(tl.time() - 0.01));
              tl.tweenTo(prevTime, { duration: 0.45, ease: "power2.out" });
            }}
            className="flex-1 rounded-full border border-[#C5A059]/50 bg-[#3D101C] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => {
              const tl = tlRef.current;
              if (!tl) return;
              const nextTime = Math.min(totalSheets - 1, Math.floor(tl.time()) + 1);
              tl.tweenTo(nextTime, { duration: 0.45, ease: "power2.out" });
            }}
            className="flex-1 rounded-full bg-[#641B2B] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
