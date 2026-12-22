"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WOLFIES_HERO_MEDIA } from "@/data/wolfies-events";

export function WolfiesDenVideoHero() {
  const prefersReducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(WOLFIES_HERO_MEDIA.videoUrl) && !videoFailed;

  return (
    <section
      aria-label="WOLFI'S Den Rooftop Hero"
      className="relative flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-black text-white sm:min-h-[88svh]"
    >
      {/* Background Video or Atmospheric Image Fallback */}
      {showVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={WOLFIES_HERO_MEDIA.posterImage}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={WOLFIES_HERO_MEDIA.videoUrl} />
        </video>
      ) : (
        <img
          src={WOLFIES_HERO_MEDIA.posterImage}
          alt="WOLFI'S Den rooftop atmosphere"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Cinematic Dark Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.22),transparent_65%)]"
      />

      {/* Centered Hero Content */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8"
      >
        <p className="font-wolf-body text-[11px] font-bold tracking-[0.28em] text-[#D7CDD0] uppercase sm:text-xs">
          Rooftop Cafe · Music · Culture
        </p>

        <h1 className="mt-5 font-wolf-display text-5xl leading-[0.98] tracking-normal text-white sm:text-7xl lg:text-8xl">
          Above The Noise.
          <span className="mt-2 block text-[#8B0000]">After Dark.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl font-wolf-body text-sm leading-relaxed text-[#D7CDD0] sm:text-base">
          Wolfi&apos;s Den is a rooftop destination for speciality coffee, late-night dining,
          live music, open mic sessions, and unforgettable evenings.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link
            href="/contact#book-table"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8B0000] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-white uppercase transition hover:bg-white hover:text-black sm:w-auto"
          >
            Book a Table <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="#brand-intro"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/40 bg-black/40 px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-white uppercase backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black sm:w-auto"
          >
            Explore Wolfi&apos;s Den
          </Link>
        </div>

        <div className="mt-6">
          <Link
            href="/wolfies-den/events"
            className="inline-flex items-center gap-1.5 border-b border-[#8B0000] pb-1 font-wolf-body text-xs font-bold tracking-[0.18em] text-[#D7CDD0] uppercase transition hover:border-white hover:text-white"
          >
            Events at Wolfi&apos;s Den
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
