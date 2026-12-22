"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_IMAGES } from "@/data/assets";
import { AnimatedStar4, AnimatedBurst } from "./CreativeAccents";

export function HeroCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_IMAGES.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 2000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const prevSlide = () => {
    setPaused(true);
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setPaused(true);
    setActiveIdx((prev) => (prev + 1) % total);
  };

  const leftIdx = (activeIdx - 1 + total) % total;
  const rightIdx = (activeIdx + 1) % total;

  const centerDish = HERO_IMAGES[activeIdx];
  const leftDish = HERO_IMAGES[leftIdx];
  const rightDish = HERO_IMAGES[rightIdx];

  return (
    <section
      className="relative overflow-x-clip bg-[#EDE0CB] pt-5 pb-10 sm:pt-10 sm:pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Giant Plately-style Wordmark */}
      <div className="mx-auto max-w-[1360px] px-4 text-center sm:px-6 lg:px-8">
        <div className="relative inline-block max-w-full">
          <h1 className="font-display text-[clamp(2.35rem,10.5vw,9.2rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-[#F30805] select-none">
            Mughal Xpress.
          </h1>
          <span className="absolute -top-1 -right-4 font-display text-[9px] font-extrabold tracking-widest text-[#F30805] sm:top-1 sm:-right-7 sm:text-xs">
            TM
          </span>
        </div>
      </div>

      {/* 3-Plate Circular Stage: Left half-cropped, Centre dominant, Right half-cropped (Visible on Mobile & Desktop) */}
      <div className="relative -mt-1 flex h-[230px] items-center justify-center sm:-mt-5 sm:h-[380px] lg:-mt-8 lg:h-[450px]">
        {/* Left Plate (Half-cropped at left edge) */}
        <motion.button
          key={`left-${leftDish.id}`}
          type="button"
          onClick={prevSlide}
          aria-label={`Previous dish: ${leftDish.dishName}`}
          initial={{ x: -24, opacity: 0.6 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="absolute top-1/2 -left-16 z-10 h-36 w-36 -translate-y-1/2 overflow-hidden rounded-full bg-transparent shadow-xl transition hover:scale-105 sm:-left-24 sm:h-56 sm:w-56 md:-left-20 md:h-72 md:w-72 lg:-left-24 lg:h-[340px] lg:w-[340px]"
        >
          <img
            src={leftDish.src}
            alt={leftDish.alt}
            className="h-full w-full object-cover"
          />
        </motion.button>

        {/* Centre Dominant Plate */}
        <motion.div
          key={`center-${centerDish.id}`}
          initial={{ x: 50, scale: 0.92, opacity: 0.8 }}
          animate={{ x: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative z-20 h-56 w-56 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]"
        >
          <Link href={centerDish.slug} className="group block h-full w-full">
            <div className="h-full w-full overflow-hidden rounded-full bg-transparent shadow-2xl">
              <img
                src={centerDish.src}
                alt={centerDish.alt}
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>
        </motion.div>

        {/* Right Plate (Half-cropped at right edge) */}
        <motion.button
          key={`right-${rightDish.id}`}
          type="button"
          onClick={nextSlide}
          aria-label={`Next dish: ${rightDish.dishName}`}
          initial={{ x: 24, opacity: 0.6 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="absolute top-1/2 -right-14 z-10 h-28 w-28 -translate-y-1/2 overflow-hidden rounded-full bg-transparent opacity-85 shadow-xl transition hover:scale-105 sm:-right-24 sm:h-52 sm:w-52 md:-right-20 md:h-68 md:w-68 lg:-right-24 lg:h-[320px] lg:w-[320px]"
        >
          <img
            src={rightDish.src}
            alt={rightDish.alt}
            className="h-full w-full object-cover"
          />
        </motion.button>
      </div>

      {/* Minimal Controls, 5 Indicator Dots & CTAs */}
      <div className="mx-auto mt-6 max-w-2xl px-4 text-center">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous dish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-transparent text-[#000000] transition hover:border-[#F30805] hover:text-[#F30805]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_IMAGES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={`Show ${item.dishName}`}
                onClick={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIdx ? "w-8 bg-[#F30805]" : "w-2.5 bg-[#D4AF37]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next dish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-transparent text-[#000000] transition hover:border-[#F30805] hover:text-[#F30805]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 font-display text-sm font-bold text-[#F30805]">
          {centerDish.dishName}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F30805] px-5 py-2.5 font-display text-[11px] font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#C90603] sm:px-7 sm:py-3 sm:text-xs"
          >
            EXPLORE MENU <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
          <Link
            href="/menu/biryani"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F30805] bg-transparent px-5 py-2.5 font-display text-[11px] font-extrabold tracking-wider text-[#F30805] uppercase transition hover:bg-[#F30805] hover:text-[#F6EFE3] sm:px-7 sm:py-3 sm:text-xs"
          >
            ORDER NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
