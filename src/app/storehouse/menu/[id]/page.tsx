"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";
import { DishEditorForm } from "@/components/storehouse/DishEditorForm";

export default function StorehouseEditDishPage() {
  const params = useParams();
  const id = params?.id as string;
  const { dishes } = useStorehouse();
  const dish = dishes.find((d) => d.id === id);

  if (!dish) {
    return (
      <div className="rounded-lg border border-[#EAEAEA] bg-white p-8 text-center">
        <h1 className="text-lg font-semibold text-[#111111]">Dish Not Found</h1>
        <p className="mt-1 text-xs text-[#787774]">
          This dish may have been removed from the prototype session.
        </p>
        <Link
          href="/storehouse/menu"
          className="mt-4 inline-block rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white"
        >
          Back to Menu Management
        </Link>
      </div>
    );
  }

  return <DishEditorForm mode="edit" initialDish={dish} />;
}
