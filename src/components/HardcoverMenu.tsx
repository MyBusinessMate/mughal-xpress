"use client";

import React, { useRef, useState } from "react";

export interface HardcoverMenuProps {
  /** Main title (e.g. "Mughal") */
  brandTitle?: string;
  /** Secondary italic gold title (e.g. "Xpress") */
  brandSubtitle?: string;
  /** Menu label below the divider (e.g. "The Master Menu") */
  menuLabel?: string;
  /** Location or tagline */
  locationText?: string;
  /** Small uppercase footer text */
  footerText?: string;
  /** Optional click handler (e.g. to open a modal or navigate to the menu) */
  onOpen?: () => void;
  /** Enable interactive 3D tilt + specular light sheen on hover (default: true) */
  interactive3D?: boolean;
  /** Optional custom className for sizing/positioning */
  className?: string;
}

export const HardcoverMenu: React.FC<HardcoverMenuProps> = ({
  brandTitle = "Mughal",
  brandSubtitle = "Xpress",
  menuLabel = "The Master Menu",
  locationText = "Good Food · Great Mood",
  footerText = "MUGHAL XPRESS",
  onOpen,
  interactive3D = true,
  className = "",
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, sheenX: 50, sheenY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;

    setTilt({
      rotateX,
      rotateY,
      sheenX: x * 100,
      sheenY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, sheenX: 50, sheenY: 50 });
  };

  return (
    <div
      className={`relative flex items-center justify-center p-6 select-none ${className}`}
      style={{ perspective: "1200px" }}
    >
      {/* Inline SVG filter for realistic organic wood/leather grain */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="hardcover-wood-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035 0.18"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="
                0.18 0    0    0 0.14
                0    0.08 0    0 0.05
                0    0    0.04 0 0.02
                0    0    0    0.38 0"
              in="noise"
              result="coloredNoise"
            />
          </filter>
        </defs>
      </svg>

      {/* Book Container */}
      <div
        ref={cardRef}
        onClick={onOpen}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        role={onOpen ? "button" : undefined}
        tabIndex={onOpen ? 0 : undefined}
        onKeyDown={(e) => {
          if (onOpen && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onOpen();
          }
        }}
        className={`relative w-full max-w-[380px] aspect-[3/4] rounded-r-md rounded-l-[3px] overflow-hidden transition-all duration-300 ease-out ${
          onOpen ? "cursor-pointer" : ""
        }`}
        style={{
          backgroundColor: "#2e1307",
          transform: interactive3D
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
                isHovered ? "-6px" : "0px"
              })`
            : undefined,
          transformStyle: "preserve-3d",
          boxShadow: isHovered
            ? "0 35px 70px -15px rgba(0,0,0,0.95), 0 0 1px rgba(255,255,255,0.15)"
            : "0 25px 60px -15px rgba(0,0,0,0.85), 0 0 1px rgba(255,255,255,0.1)",
          backgroundImage: `
            radial-gradient(ellipse at 60% 38%, rgba(120, 56, 22, 0.32) 0%, rgba(20, 7, 2, 0.78) 100%),
            repeating-linear-gradient(
              6deg,
              rgba(255, 255, 255, 0.014) 0px,
              rgba(255, 255, 255, 0.014) 2px,
              rgba(0, 0, 0, 0.06) 2px,
              rgba(0, 0, 0, 0.06) 5px
            ),
            repeating-linear-gradient(
              -3deg,
              rgba(75, 32, 13, 0.14) 0px,
              rgba(28, 10, 3, 0.2) 14px,
              rgba(75, 32, 13, 0.14) 28px
            )
          `,
        }}
      >
        {/* Procedural Wood/Leather Grain Layer */}
        <div
          className="absolute inset-0 pointer-events-none opacity-65 mix-blend-overlay"
          style={{ filter: "url(#hardcover-wood-grain)" }}
        />

        {/* Dynamic Specular Sheen (follows cursor) */}
        {interactive3D && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
            style={{
              opacity: isHovered ? 0.18 : 0,
              background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255, 225, 180, 0.45) 0%, rgba(255, 225, 180, 0) 60%)`,
            }}
          />
        )}

        {/* Hardcover Top/Right/Bottom Edge Bevel */}
        <div
          className="absolute inset-0 pointer-events-none z-20 rounded-r-md rounded-l-[3px]"
          style={{
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.12), inset -1px 0 2px rgba(0,0,0,0.6), inset 0 -2px 4px rgba(0,0,0,0.65)",
          }}
        />

        {/* Left Book Spine */}
        <div
          className="absolute inset-y-0 left-0 w-4 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 32%, rgba(0,0,0,0.55) 76%, rgba(0,0,0,0.8) 100%)",
            boxShadow: "inset -1px 0 2px rgba(255,255,255,0.08)",
          }}
        />

        {/* Spine Hinge / Crease */}
        <div className="absolute inset-y-0 left-4 w-[2px] bg-black/55 z-20 pointer-events-none" />

        {/* Outer Gold Foil Border */}
        <div className="absolute inset-3.5 left-6 border border-[#c59b57]/55 rounded-[2px] pointer-events-none z-10 shadow-[0_0_6px_rgba(197,155,87,0.08)]">
          {/* Inner Gold Foil Border */}
          <div className="absolute inset-[5px] border border-[#c59b57]/40 rounded-[1px]" />
        </div>

        {/* Cover Content */}
        <div className="relative z-10 flex flex-col items-center justify-between h-full pl-6 pr-4 py-10 text-center">
          <div className="h-4" />

          {/* Center Typography Block */}
          <div className="flex flex-col items-center">
            <h1
              className="text-4xl sm:text-[42px] font-semibold italic tracking-tight text-[#f5efe6] leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {brandTitle}
            </h1>

            {brandSubtitle && (
              <p
                className="mt-1.5 text-2xl sm:text-[26px] italic font-medium text-[#d4a85d] tracking-wide drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {brandSubtitle}
              </p>
            )}

            {/* Gold Divider Line */}
            <div className="w-10 h-[1px] bg-[#c59b57]/75 my-6 shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />

            {menuLabel && (
              <p
                className="text-sm sm:text-base italic font-medium text-[#f0e6d8]/95 tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {menuLabel}
              </p>
            )}

            {locationText && (
              <p
                className="mt-2 text-xs sm:text-[13px] italic text-[#d4a85d]/90 tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {locationText}
              </p>
            )}
          </div>

          {/* Bottom Footer Stamp */}
          {footerText && (
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#c59b57]/75 font-sans drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {footerText}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HardcoverMenu;
