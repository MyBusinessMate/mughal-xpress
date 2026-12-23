"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase/client";
import { getFirebaseErrorMessage } from "@/lib/firebase/errors";

export default function StorehouseLoginPage() {
  const router = useRouter();
  const configured = isFirebaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Firebase is not configured. Populate .env.local with your project config.");
      return;
    }

    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/storehouse");
    } catch (err) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    setError(null);
    setMessage(null);
    if (!email.trim()) {
      setError("Enter your email address first to receive a reset link.");
      return;
    }
    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Firebase is not configured. Populate .env.local with your project config.");
      return;
    }
    setBusy(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F6F3] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#EAEAEA] bg-white p-7 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#8B0000] text-xs font-bold text-white">
            SH
          </span>
          <div>
            <h1 className="text-lg font-semibold text-[#111111]">Storehouse Sign In</h1>
            <p className="text-xs text-[#787774]">Mughal Xpress &amp; Wolfi&apos;s Den</p>
          </div>
        </div>

        {!configured && (
          <div className="mt-5 rounded-md border border-[#D4AF37]/60 bg-[#FFFBF0] p-3 text-xs text-[#2F3437]">
            Firebase environment variables are not set yet. Copy <code>.env.example</code> to{" "}
            <code>.env.local</code> and add your project configuration.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-medium text-[#2F3437]">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm text-[#111111] focus:border-[#8B0000] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-[#2F3437]">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm text-[#111111] focus:border-[#8B0000] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-md bg-[#FDEBEC] px-3 py-2 text-xs text-[#9F2F2D]">{error}</p>
          )}
          {message && (
            <p className="rounded-md bg-[#E8F5E9] px-3 py-2 text-xs text-[#1B5E20]">{message}</p>
          )}

          <button
            type="submit"
            disabled={busy || !configured}
            className="w-full rounded-md bg-[#8B0000] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6B0000] disabled:opacity-50"
          >
            {busy ? "Signing in..." : "Sign In"}
          </button>

          <button
            type="button"
            disabled={busy || !configured}
            onClick={handleReset}
            className="w-full text-center text-xs font-medium text-[#787774] hover:text-[#111111]"
          >
            Forgot password?
          </button>
        </form>
      </div>
    </div>
  );
}
