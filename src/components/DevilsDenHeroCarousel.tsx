"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroDrink {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  floatDuration: string;
  floatDelay: string;
}

const HERO_DRINKS: HeroDrink[] = [
  {
    id: "cold-brew",
    name: "Devil's Cold Brew",
    subtitle: "Slow-steeped & dangerously smooth",
    image: "/images/dd-hero-section/devils-cold-brew.png",
    floatDuration: "4.4s",
    floatDelay: "0s",
  },
  {
    id: "iced-coffee",
    name: "Devil's Iced Coffee",
    subtitle: "Chilled espresso with a dark kick",
    image: "/images/dd-hero-section/devils-iced-coffee.png",
    floatDuration: "5.1s",
    floatDelay: "-1.2s",
  },
  {
    id: "mocha",
    name: "Devil's Mocha",
    subtitle: "Rich cocoa meets bold roast",
    image: "/images/dd-hero-section/devils-mocha.png",
    floatDuration: "4.7s",
    floatDelay: "-2.4s",
  },
  {
    id: "hellfire-shake",
    name: "Hellfire Chocolate Shake",
    subtitle: "Thick, dark & unapologetic",
    image: "/images/dd-hero-section/hellfire-chocolate-shake.png",
    floatDuration: "5.4s",
    floatDelay: "-0.8s",
  },
  {
    id: "sinful-strawberry",
    name: "Sinful Strawberry Frappe",
    subtitle: "Sweet chaos in a tall glass",
    image: "/images/dd-hero-section/sinful-strawberry-frappe.png",
    floatDuration: "4.9s",
    floatDelay: "-1.8s",
  },
];

// 5-slot circular 3D positions (desktop & mobile responsive via CSS variables/classes)
function getSlotStyle(offset: number): React.CSSProperties {
  // offset in {0, 1, 2, 3, 4} where 0 is center
  switch (offset) {
    case 0:
      return {
        transform: "translate3d(0%, -4%, 0) scale(1.08) rotate(-2deg)",
        zIndex: 30,
        opacity: 1,
      };
    case 1:
      return {
        transform: "translate3d(68%, -10%, 0) scale(0.82) rotate(9deg)",
        zIndex: 20,
        opacity: 0.92,
      };
    case 2:
      return {
        transform: "translate3d(132%, 6%, 0) scale(0.62) rotate(16deg)",
        zIndex: 10,
        opacity: 0.68,
      };
    case 3:
      return {
        transform: "translate3d(-132%, 6%, 0) scale(0.62) rotate(-16deg)",
        zIndex: 10,
        opacity: 0.68,
      };
    case 4:
    default:
      return {
        transform: "translate3d(-68%, -10%, 0) scale(0.82) rotate(-9deg)",
        zIndex: 20,
        opacity: 0.92,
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
    }, 2500);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const activeDrink = HERO_DRINKS[activeIndex];

  return (
    <section
      aria-label="Devil's Den Featured Drinks"
      className="relative overflow-hidden border-b border-[#39262B] bg-[#0D0B0D] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Subtle atmospheric dark-red radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 58%, rgba(229, 43, 56, 0.16) 0%, rgba(48, 11, 21, 0.25) 38%, rgba(13, 11, 13, 0) 72%)",
        }}
      />

      {/* Arch / curved dark-wine backdrop behind center glass (inspired by reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[290px] w-[340px] -translate-x-1/2 rounded-t-full border-t border-[#E52B38]/30 bg-gradient-to-b from-[#300B15]/90 to-[#0D0B0D] sm:h-[380px] sm:w-[520px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Headline */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            GOOD PEOPLE.{" "}
            <span className="text-[#E52B38]">BAD COFFEE</span> DECISIONS.
          </h1>
          <p className="mt-3 text-sm text-[#D7CDD0] sm:text-base">
            Bold brews, ice-cold shakes, and late-night caffeine rituals.
          </p>
        </div>

        {/* 3D Floating Product Carousel Stage */}
        <div className="relative mx-auto mt-8 flex h-[300px] w-full max-w-[1000px] items-center justify-center sm:mt-10 sm:h-[400px] lg:h-[440px]">
          {HERO_DRINKS.map((drink, idx) => {
            const offset = (idx - activeIndex + HERO_DRINKS.length) % HERO_DRINKS.length;
            const slotStyle = getSlotStyle(offset);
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
                      : `dd-float ${drink.floatDuration} ease-in-out ${drink.floatDelay} infinite`,
                  }}
                >
                  <img
                    src={drink.image}
                    alt={drink.name}
                    loading="eager"
                    className="h-full w-full object-contain select-none"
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

        {/* Active Drink Caption + 5 Indicators + CTA */}
        <div className="relative z-40 mt-2 flex flex-col items-center text-center">
          <div className="font-display text-lg font-bold text-white sm:text-xl">
            {activeDrink.name}
          </div>
          <p className="mt-0.5 text-xs text-[#D7CDD0] sm:text-sm">
            {activeDrink.subtitle}
          </p>

          {/* 5 Product Indicators */}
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

          <div className="mt-6">
            <Link
              href="/devils-den/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#E52B38] px-7 py-3.5 font-display text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#FF4545]"
            >
              EXPLORE THE MENU <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Independent GPU-friendly floating keyframes */}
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
