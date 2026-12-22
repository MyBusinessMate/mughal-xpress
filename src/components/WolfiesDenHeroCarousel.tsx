"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroDrink {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  duration: string;
  delay: string;
}

const HERO_DRINKS: HeroDrink[] = [
  {
    id: "cold-brew",
    name: "WOLFI'S Cold Brew",
    subtitle: "Slow-steeped & dangerously smooth",
    image: "/images/dd-hero-section/devils-cold-brew.webp",
    duration: "4.4s",
    delay: "0s",
  },
  {
    id: "iced-coffee",
    name: "WOLFI'S Iced Coffee",
    subtitle: "Chilled espresso with a dark kick",
    image: "/images/dd-hero-section/devils-iced-coffee.webp",
    duration: "5.0s",
    delay: "-1.1s",
  },
  {
    id: "mocha",
    name: "WOLFI'S Mocha",
    subtitle: "Rich cocoa meets bold roast",
    image: "/images/dd-hero-section/devils-mocha.webp",
    duration: "4.7s",
    delay: "-2.2s",
  },
  {
    id: "hellfire-shake",
    name: "Hellfire Chocolate Shake",
    subtitle: "Thick, dark & unapologetic",
    image: "/images/dd-hero-section/hellfire-chocolate-shake.webp",
    duration: "5.3s",
    delay: "-0.7s",
  },
  {
    id: "sinful-strawberry",
    name: "Sinful Strawberry Frappe",
    subtitle: "Sweet chaos in a tall glass",
    image: "/images/dd-hero-section/sinful-strawberry-frappe.webp",
    duration: "4.8s",
    delay: "-1.7s",
  },
];

function getSlotTransform(offset: number): React.CSSProperties {
  switch (offset) {
    case 0:
      return {
        transform: "translate3d(0%, -6%, 0) scale(1.12) rotate(-2deg)",
        zIndex: 30,
        opacity: 1,
      };
    case 1:
      return {
        transform: "translate3d(78%, -14%, 0) scale(0.84) rotate(11deg)",
        zIndex: 20,
        opacity: 0.94,
      };
    case 2:
      return {
        transform: "translate3d(150%, 6%, 0) scale(0.64) rotate(18deg)",
        zIndex: 10,
        opacity: 0.72,
      };
    case 3:
      return {
        transform: "translate3d(-150%, 6%, 0) scale(0.64) rotate(-18deg)",
        zIndex: 10,
        opacity: 0.72,
      };
    case 4:
    default:
      return {
        transform: "translate3d(-78%, -14%, 0) scale(0.84) rotate(-11deg)",
        zIndex: 20,
        opacity: 0.94,
      };
  }
}

export function DevilsDenHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_DRINKS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const activeDrink = HERO_DRINKS[activeIndex];

  return (
    <section
      aria-label="WOLFI'S Den Featured Drinks"
      className="relative overflow-hidden border-b border-[#262626] bg-[#000000] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 58%, rgba(139, 0, 0, 0.28) 0%, rgba(139, 0, 0, 0.08) 42%, rgba(0, 0, 0, 0) 74%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[290px] w-[340px] -translate-x-1/2 rounded-t-full border-t border-[#8B0000]/60 bg-gradient-to-b from-[#8B0000]/30 to-[#000000] sm:h-[380px] sm:w-[520px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-wolf-display text-4xl leading-tight tracking-wide text-white sm:text-6xl lg:text-7xl">
            Good People.{" "}
            <span className="text-[#8B0000]">Bad Coffee</span> Decisions.
          </h1>
          <p className="font-wolf-body mt-3 text-sm text-[#808080] sm:text-base">
            Your daily dose of caffeine, chaos and questionable decisions.
          </p>
        </div>

        <div className="relative mx-auto mt-8 flex h-[300px] w-full max-w-[1000px] items-center justify-center sm:mt-10 sm:h-[400px] lg:h-[440px]">
          {HERO_DRINKS.map((drink, idx) => {
            const offset = (idx - activeIndex + HERO_DRINKS.length) % HERO_DRINKS.length;
            const slotStyle = getSlotTransform(offset);
            const isCenter = offset === 0;

            return (
              <div
                key={drink.id}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-label={`Feature ${drink.name}`}
                className="absolute flex h-[220px] w-[150px] cursor-pointer items-center justify-center sm:h-[320px] sm:w-[220px] lg:h-[360px] lg:w-[250px]"
                style={{
                  ...slotStyle,
                  transition: reducedMotion
                    ? "none"
                    : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 850ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity",
                }}
              >
                <div
                  className="h-full w-full"
                  style={{
                    animation: reducedMotion
                      ? "none"
                      : `dd-float ${drink.duration} ease-in-out ${drink.delay} infinite`,
                  }}
                >
                  <img
                    src={drink.image}
                    alt={drink.name}
                    width={250}
                    height={360}
                    decoding="async"
                    className="block h-full w-full object-contain select-none"
                    style={{
                      filter: isCenter
                        ? "drop-shadow(0 28px 36px rgba(0, 0, 0, 0.75))"
                        : "drop-shadow(0 16px 22px rgba(0, 0, 0, 0.55))",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-20 mt-2 flex flex-col items-center text-center">
          <div className="font-display text-lg font-bold text-white sm:text-xl">
            {activeDrink.name}
          </div>
          <p className="mt-0.5 text-xs text-[#D7CDD0] sm:text-sm">
            {activeDrink.subtitle}
          </p>

          <div className="mt-4 flex items-center gap-2" role="tablist" aria-label="Select drink">
            {HERO_DRINKS.map((drink, idx) => (
              <button
                key={drink.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={drink.name}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-7 bg-[#E52B38]"
                    : "w-2 bg-[#39262B] hover:bg-[#D7CDD0]/50"
                }`}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/wolfies-den/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#B81414]"
            >
              EXPLORE THE MENU <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#wolf-favourites"
              className="inline-flex items-center gap-2 rounded-full border border-[#808080]/50 bg-black px-7 py-3.5 font-wolf-body text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#8B0000] hover:text-[#8B0000]"
            >
              MEET THE WOLF
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes dd-float {
          0%,
          100% {
            transform: translate3d(0, 0px, 0);
          }
          50% {
            transform: translate3d(0, -14px, 0);
          }
        }
      `}</style>
    </section>
  );
}
