import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
  type DocumentData,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import type { BrandId } from "@/lib/storehouse/brand-configs";

/**
 * Brand-scoped Firestore repository helper.
 * Always writes/reads under /brands/{brandId}/{subcollection} so brand data can never mix.
 */
export function getBrandCollectionRef(brandId: BrandId, subcollection: string) {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Check .env.local.");
  }
  return collection(db, "brands", brandId, subcollection);
}

export async function listBrandDocs<T extends DocumentData>(
  brandId: BrandId,
  subcollection: string
): Promise<(T & { id: string })[]> {
  const snap = await getDocs(getBrandCollectionRef(brandId, subcollection));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
}

export async function upsertBrandDoc<T extends DocumentData>(
  brandId: BrandId,
  subcollection: string,
  id: string,
  data: T
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Check .env.local.");
  }
  const ref = doc(db, "brands", brandId, subcollection, id);
  await setDoc(
    ref,
    {
      ...data,
      id,
      brandId,
      schemaVersion: 1,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function deleteBrandDoc(
  brandId: BrandId,
  subcollection: string,
  id: string
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Check .env.local.");
  }
  await deleteDoc(doc(db, "brands", brandId, subcollection, id));
}
