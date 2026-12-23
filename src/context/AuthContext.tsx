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

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setError(null);

      if (!nextUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const db = getFirebaseDb();
      if (!db) {
        setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, "storehouseUsers", nextUser.uid));
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            uid: nextUser.uid,
            email: nextUser.email ?? "",
            displayName: typeof data.displayName === "string" ? data.displayName : undefined,
            role: data.role as StorehouseRole,
            brandAccess: Array.isArray(data.brandAccess) ? (data.brandAccess as BrandId[]) : [],
            isActive: Boolean(data.isActive),
          });
        } else {
          setProfile(null);
        }
      } catch (err) {
        setError(getFirebaseErrorMessage(err));
        setProfile(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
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
