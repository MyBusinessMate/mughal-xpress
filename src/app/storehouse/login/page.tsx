"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getFirebaseErrorMessage } from "@/lib/firebase/errors";
import { getSafeNextPath } from "@/components/storehouse/AuthGuard";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, profile, loading, configured, signIn, resetPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const submittingRef = useRef(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const nextPath = getSafeNextPath(searchParams.get("next"));

  useEffect(() => {
    if (!loading && user && profile && profile.isActive) {
      router.replace(nextPath);
    }
  }, [loading, user, profile, nextPath, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || busy) return;
    setError(null);
    setMessage(null);

    if (!configured) {
      setError("Firebase is not configured. Populate .env.local and restart the server.");
      return;
    }

    submittingRef.current = true;
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      // AuthContext listener loads storehouseUsers/{uid} and triggers redirect via useEffect
    } catch (err) {
      setError(getFirebaseErrorMessage(err));
      setBusy(false);
    } finally {
      submittingRef.current = false;
    }
  };

  const handleReset = async () => {
    if (submittingRef.current || busy) return;
    setError(null);
    setMessage(null);
    if (!email.trim()) {
      setError("Enter your email address first to receive a reset link.");
      return;
    }
    if (!configured) {
      setError("Firebase is not configured. Populate .env.local and restart the server.");
      return;
    }
    submittingRef.current = true;
    setBusy(true);
    try {
      await resetPassword(email.trim());
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      submittingRef.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-[100svh] w-full items-center justify-center bg-[#F7F6F3] px-4 py-10">
      <div className="w-full max-w-[440px] rounded-2xl border border-[#EAEAEA] bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,0.06)] sm:p-9">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8B0000] text-sm font-bold text-white">
            SH
          </span>
          <div>
            <h1 className="font-sans text-xl font-semibold tracking-tight text-[#111111]">
              Storehouse Sign In
            </h1>
            <p className="font-sans text-xs text-[#787774]">
              Mughal Xpress &amp; Wolfi&apos;s Den
            </p>
          </div>
        </div>

        {!configured && (
          <div className="mt-5 rounded-lg border border-[#D4AF37]/60 bg-[#FFFBF0] p-3.5 font-sans text-xs leading-relaxed text-[#2F3437]">
            Firebase environment variables are not set in this runtime. Copy{" "}
            <code>.env.example</code> to <code>.env.local</code>, add your project
            configuration, and restart the server.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block font-sans text-xs font-medium text-[#2F3437]"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="mt-1.5 w-full rounded-lg border border-[#E2E2E2] bg-white px-3.5 py-2.5 font-sans text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000]"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block font-sans text-xs font-medium text-[#2F3437]"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[#E2E2E2] bg-white px-3.5 py-2.5 pr-10 font-sans text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#787774] hover:text-[#111111]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-[#FDEBEC] px-3.5 py-2.5 font-sans text-xs text-[#9F2F2D]">
              {error}
            </p>
          )}
          {message && (
            <p className="rounded-lg bg-[#E8F5E9] px-3.5 py-2.5 font-sans text-xs text-[#1B5E20]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !configured}
            className="w-full rounded-lg bg-[#8B0000] px-4 py-2.5 font-sans text-sm font-semibold text-white transition hover:bg-[#6B0000] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Signing in..." : "Sign In"}
          </button>

          <button
            type="button"
            disabled={busy || !configured}
            onClick={handleReset}
            className="w-full text-center font-sans text-xs font-medium text-[#787774] transition hover:text-[#111111] disabled:opacity-50"
          >
            Forgot password?
          </button>
        </form>
      </div>
    </div>
  );
}

export default function StorehouseLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center bg-[#F7F6F3]" />
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
