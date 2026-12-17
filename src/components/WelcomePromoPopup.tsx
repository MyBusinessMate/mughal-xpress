"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check } from "lucide-react";

const SESSION_KEY = "mughal_xpress_signboard_dismissed";

export function WelcomePromoPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [consentUpdates, setConsentUpdates] = useState(true);
  const [consentPrivacy, setConsentPrivacy] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // Ignore storage errors
    }

    // Appears 18 seconds (15-20s) after user enters the website
    const timer = setTimeout(() => {
      setOpen(true);
    }, 18000);

    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !consentPrivacy) return;
    setSubmitted(true);
    setTimeout(dismiss, 2200);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Personalised Recommendations"
          className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4"
        >
          {/* Subtle Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 bg-[#32151D]/55 backdrop-blur-xs"
          />

          {/* Hanging Signboard Container */}
          <motion.div
            initial={{ y: -420, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -420, opacity: 0 }}
            transition={{ type: "spring", stiffness: 130, damping: 16 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            {/* Two Hanging Cords */}
            <div className="flex w-44 justify-between px-4">
              <div className="h-8 w-1 bg-[#3D101C] shadow" />
              <div className="h-8 w-1 bg-[#3D101C] shadow" />
            </div>

            {/* Swaying Wooden/Burgundy Signboard */}
            <motion.div
              animate={{ rotate: [-1.1, 1.1, -1.1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "top center" }}
              className="relative w-full rounded-[24px] border-4 border-[#3D101C] bg-[#FFF9F0] p-6 text-[#32151D] shadow-2xl sm:p-7"
            >
              {/* Brass Nail Pins */}
              <span
                aria-hidden="true"
                className="absolute top-3 left-14 h-2.5 w-2.5 rounded-full bg-[#641B2B]"
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-14 h-2.5 w-2.5 rounded-full bg-[#641B2B]"
              />

              <button
                type="button"
                onClick={dismiss}
                aria-label="Close signboard"
                className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#3D101C] text-[#FFF9F0] transition hover:bg-[#641B2B]"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#641B2B] text-[#FFF9F0]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-[#641B2B]">
                    You&apos;re on the list!
                  </h3>
                  <p className="mt-1 text-xs text-[#765D5D]">
                    We&apos;ll tailor Mughal Xpress recommendations for you.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                  <div className="text-center">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-[#641B2B] sm:text-2xl">
                      Want more personalised recommendations?
                    </h3>
                    <p className="mt-1 text-xs text-[#765D5D]">
                      Tell us where you&apos;re craving from.
                    </p>
                  </div>

                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-[12px] border border-[#DCC9B8] bg-[#F2E7D5]/60 px-3.5 py-2.5 text-sm text-[#32151D] placeholder:text-[#765D5D] focus:border-[#641B2B] focus:outline-none"
                  />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-[12px] border border-[#DCC9B8] bg-[#F2E7D5]/60 px-3.5 py-2.5 text-sm text-[#32151D] placeholder:text-[#765D5D] focus:border-[#641B2B] focus:outline-none"
                  />

                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country"
                    className="w-full rounded-[12px] border border-[#DCC9B8] bg-[#F2E7D5]/60 px-3.5 py-2.5 text-sm text-[#32151D] placeholder:text-[#765D5D] focus:border-[#641B2B] focus:outline-none"
                  />

                  <div className="space-y-2 pt-1 text-left text-xs text-[#765D5D]">
                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={consentUpdates}
                        onChange={(e) => setConsentUpdates(e.target.checked)}
                        className="mt-0.5 accent-[#641B2B]"
                      />
                      <span>Send me personalised dish &amp; Devil&apos;s Den recommendations.</span>
                    </label>
                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        required
                        checked={consentPrivacy}
                        onChange={(e) => setConsentPrivacy(e.target.checked)}
                        className="mt-0.5 accent-[#641B2B]"
                      />
                      <span>I agree to the privacy terms for collecting this info.</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#641B2B] py-3 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347]"
                  >
                    Get Recommendations
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
