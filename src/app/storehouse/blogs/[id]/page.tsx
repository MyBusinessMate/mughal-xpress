"use client";

import React from "react";
import { useParams } from "next/navigation";
import { BlogEditor } from "@/components/storehouse/BlogEditor";

export default function StorehouseEditBlogPage() {
  const params = useParams();
  const id = params?.id as string;
  return <BlogEditor mode="edit" postId={id} />;
}
