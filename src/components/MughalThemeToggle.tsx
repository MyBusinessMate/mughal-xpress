"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";

type MxTheme = "dark" | "light";

export function MughalThemeToggle() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<MxTheme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("mx-theme") as MxTheme | null;
    const initial: MxTheme = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-mx-theme", initial);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: MxTheme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-mx-theme", next);
    window.localStorage.setItem("mx-theme", next);
  };

  if (!mounted) return null;
  if (pathname?.startsWith("/storehouse") || pathname === "/color") return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "Beige (Light)" : "Black (Dark)"} mode`}
      className={`fixed bottom-5 left-5 z-[9990] inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-sans text-[11px] font-bold tracking-wider uppercase shadow-xl backdrop-blur-md transition ${
        theme === "dark"
          ? "border-[#D4AF37]/70 bg-black/90 text-[#EDE0CB] hover:bg-[#D4AF37] hover:text-black"
          : "border-[#000000]/30 bg-[#EDE0CB]/95 text-[#000000] hover:bg-black hover:text-[#EDE0CB]"
      }`}
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#F30805]" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
