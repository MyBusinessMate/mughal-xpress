"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { getFirebaseErrorMessage } from "@/lib/firebase/errors";
import type { BrandId } from "@/lib/storehouse/brand-configs";

export type StorehouseRole = "superAdmin" | "admin" | "editor" | "viewer";

export interface StorehouseUserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: StorehouseRole;
  brandAccess: BrandId[];
  isActive: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: StorehouseUserProfile | null;
  loading: boolean;
  configured: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  hasBrandAccess: (brandId: BrandId) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StorehouseUserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const configured = isFirebaseConfigured();

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }

    let requestSeq = 0;
    let unmounted = false;

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      const seq = ++requestSeq;
      if (unmounted) return;

      setUser(nextUser);
      setError(null);

      if (!nextUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const db = getFirebaseDb();
      if (!db) {
        setProfile(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const snap = await getDoc(doc(db, "storehouseUsers", nextUser.uid));
        if (unmounted || seq !== requestSeq) return;

        if (snap.exists()) {
          const data = snap.data();
          const role = data.role;
          const validRole =
            role === "superAdmin" ||
            role === "admin" ||
            role === "editor" ||
            role === "viewer";

          if (!validRole) {
            setProfile(null);
            setError("Your account has an invalid role configuration.");
          } else {
            const rawAccess = Array.isArray(data.brandAccess) ? data.brandAccess : [];
            const brandAccess = rawAccess.filter(
              (b): b is BrandId => b === "mughal-xpress" || b === "wolfies-den"
            );
            setProfile({
              uid: nextUser.uid,
              email: nextUser.email ?? "",
              displayName: typeof data.displayName === "string" ? data.displayName : undefined,
              role,
              brandAccess,
              isActive: Boolean(data.isActive),
            });
          }
        } else {
          setProfile(null);
        }
      } catch (err) {
        if (unmounted || seq !== requestSeq) return;
        setError(getFirebaseErrorMessage(err));
        setProfile(null);
      } finally {
        if (!unmounted && seq === requestSeq) {
          setLoading(false);
        }
      }
    });

    return () => {
      unmounted = true;
      unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error("Firebase is not configured yet. Add credentials to .env.local.");
    }
    setError(null);
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signOut = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    await firebaseSignOut(auth);
  };

  const resetPassword = async (email: string) => {
    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error("Firebase is not configured yet. Add credentials to .env.local.");
    }
    await sendPasswordResetEmail(auth, email.trim());
  };

  const hasBrandAccess = (brandId: BrandId) => {
    if (!profile || !profile.isActive) return false;
    return profile.role === "superAdmin" || profile.brandAccess.includes(brandId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        configured,
        error,
        signIn,
        signOut,
        resetPassword,
        hasBrandAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
