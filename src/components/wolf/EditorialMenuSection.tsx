"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CakeSlice, Coffee, Sandwich, UtensilsCrossed } from "lucide-react";
import { DEVILS_DEN_HERO_IMAGES } from "@/data/assets";

const EDITORIAL_ITEMS = [
  {
    num: "1.",
    name: "CLASSIC ITALIAN TIRAMISU",
    category: "DESSERTS",
    description:
      "A timeless Italian dessert with layers of coffee-soaked sponge and silky mascarpone cream.",
    image: "/images/wd-menu-images/classic-italian-tiramisu.png",
    href: "/drinks/desserts",
    imageSide: "left" as const,
    Icon: CakeSlice,
  },
  {
    num: "2.",
    name: "SPAGHETTI IN TOMATO BASIL SAUCE",
    category: "PASTA",
    description:
      "Classic Italian spaghetti tossed in a rich tomato basil sauce, finished with Parmesan and fresh herbs.",
    image: "/images/wd-menu-images/spaghetti-in-tomato-basil-sauce.png",
    href: "/drinks/pasta",
    imageSide: "right" as const,
    Icon: UtensilsCrossed,
  },
  {
    num: "3.",
    name: "DOUBLE CRISPY CHICKEN CHEESE BURGER",
    category: "BURGERS",
    description:
      "Two crunchy chicken fillets, melted cheese, fresh lettuce, tomato and our signature sauce in a soft toasted bun.",
    image: "/images/wd-menu-images/double-crispy-chicken-cheese-burger.png",
    href: "/drinks/burgers",
    imageSide: "left" as const,
    Icon: Sandwich,
  },
  {
    num: "4.",
    name: "ICED SPANISH LATTE",
    category: "COFFEE",
    description:
      "A smooth and creamy latte with a hint of caramelised sweetness, served chilled.",
    image: DEVILS_DEN_HERO_IMAGES.icedCoffee,
    href: "/drinks/cold-coffee",
    imageSide: "right" as const,
    Icon: Coffee,
  },
];

export function EditorialMenuSection() {
  return (
    <section className="w-full overflow-hidden border-t border-[#2B2B2B] bg-black">
      {/* 3-cell Full-Width Hairline Header Bar */}
      <div className="grid w-full grid-cols-1 border-b border-[#2B2B2B] sm:grid-cols-12">
        <div className="hidden items-center gap-3 px-6 py-4 font-wolf-body text-[11px] font-extrabold tracking-[0.22em] text-white uppercase sm:col-span-3 sm:flex lg:px-10">
          <span>THE DEN</span>
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#8B0000]" />
        </div>
        <div className="flex items-center justify-center gap-3 border-[#2B2B2B] px-6 py-4 sm:col-span-6 sm:border-x">
          <h2 className="font-wolf-display text-4xl leading-none tracking-wider text-[#8B0000] sm:text-6xl">
            MENU
          </h2>
          <span
            aria-hidden="true"
            className="select-none font-wolf-body text-[11px] font-bold tracking-[0.18em] text-[#808080] [writing-mode:vertical-rl]"
          >
            メニュー
          </span>
        </div>
        <div className="hidden items-center justify-end px-6 py-4 font-wolf-body text-[10px] font-extrabold tracking-[0.16em] text-white uppercase sm:col-span-3 sm:flex lg:px-10">
          PASTA · DESSERT · BURGER · COFFEE
        </div>
      </div>

      {/* 4 Full-Width Alternating Edge-Bleeding Editorial Rows */}
      <div className="relative w-full overflow-hidden py-6 sm:py-12">
          {EDITORIAL_ITEMS.map((item) => {
            const isLeft = item.imageSide === "left";
            const Icon = item.Icon;
            return (
              <div
                key={item.num}
                className="relative flex min-h-[250px] w-full items-center py-8 sm:min-h-[320px] sm:py-12"
              >
                {/* Edge-bleeding circular gingham backdrop + food PNG (half-view, cinematic slide-in) */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`hidden sm:block absolute top-1/2 -translate-y-1/2 ${
                    isLeft ? "-left-36 md:-left-40 lg:-left-44" : "-right-36 md:-right-40 lg:-right-44"
                  }`}
                >
                  <Link href={item.href} aria-label={item.name} className="group block">
                    <div
                      className="flex h-64 w-64 items-center justify-center rounded-full border border-[#8B0000]/35 md:h-80 md:w-80 lg:h-[360px] lg:w-[360px]"
                      style={{
                        backgroundImage:
                          "linear-gradient(45deg, rgba(139,0,0,0.16) 25%, transparent 25%), linear-gradient(-45deg, rgba(139,0,0,0.16) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(139,0,0,0.16) 75%), linear-gradient(-45deg, transparent 75%, rgba(139,0,0,0.16) 75%)",
                        backgroundSize: "18px 18px",
                        backgroundPosition: "0 0, 0 9px, 9px -9px, -9px 0",
                        backgroundColor: "#141010",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-56 w-56 object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105 md:h-72 md:w-72 lg:h-80 lg:w-80"
                      />
                    </div>
                  </Link>
                </motion.div>

                {/* Editorial Text Block (slides in from opposite side) */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative z-10 w-full px-5 sm:max-w-[580px] sm:px-8 ${
                    isLeft
                      ? "sm:ml-[240px] md:ml-[310px] lg:ml-[360px]"
                      : "sm:mr-[240px] sm:ml-auto md:mr-[310px] lg:mr-[360px]"
                  }`}
                >
                  {/* Mobile inline image */}
                  <div className="mb-5 flex justify-center sm:hidden">
                    <div
                      className="flex h-44 w-44 items-center justify-center rounded-full border border-[#8B0000]/35"
                      style={{
                        backgroundImage:
                          "linear-gradient(45deg, rgba(139,0,0,0.16) 25%, transparent 25%), linear-gradient(-45deg, rgba(139,0,0,0.16) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(139,0,0,0.16) 75%), linear-gradient(-45deg, transparent 75%, rgba(139,0,0,0.16) 75%)",
                        backgroundSize: "16px 16px",
                        backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
                        backgroundColor: "#141010",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-40 w-40 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
                      />
                    </div>
                  </div>

                  {/* Number + Diagonal Elbow Line + Dashed Tail + Icon Badge */}
                  <div className="flex items-center gap-2">
                    <span className="font-wolf-body text-3xl leading-none font-black text-white sm:text-4xl">
                      {item.num}
                    </span>
                    <svg
                      viewBox="0 0 110 28"
                      className="h-6 w-24 shrink-0 sm:w-28"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 24 L28 6 L60 6"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="64"
                        y1="6"
                        x2="108"
                        y2="6"
                        stroke="#8B0000"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                      />
                    </svg>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2B2B2B] bg-[#141414] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Left vertical bar + Title + Description */}
                  <Link
                    href={item.href}
                    className="group mt-3 flex gap-4 pl-3 sm:pl-6"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 w-[1.5px] shrink-0 bg-[#3A3A3A] transition-colors group-hover:bg-[#8B0000]"
                    />
                    <div>
                      <h3 className="font-wolf-body text-2xl leading-[1.08] font-black tracking-tight text-[#B81D1D] uppercase transition-colors group-hover:text-white sm:text-[28px]">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 max-w-sm font-wolf-body text-xs leading-relaxed text-[#D7CDD0] sm:text-sm">
                        {item.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-4 block h-[3px] w-9 bg-[#8B0000]"
                      />
                    </div>
                  </Link>
                </motion.div>
              </div>
            );
          })}
      </div>
    </section>
  );
}
