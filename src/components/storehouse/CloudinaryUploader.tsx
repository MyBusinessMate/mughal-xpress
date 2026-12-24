"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import {
  isCloudinaryConfigured,
  uploadToCloudinary,
  type CloudinaryUploadResult,
} from "@/lib/cloudinary";

export function CloudinaryUploader({
  folder,
  onUploaded,
  label = "Upload Image / Video",
  accept = "image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm",
}: {
  folder: string;
  onUploaded: (result: CloudinaryUploadResult) => void;
  label?: string;
  accept?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const configured = isCloudinaryConfigured();

  const handleFile = async (file: File | undefined) => {
    if (!file || uploading) return;
    setError(null);
    setUploading(true);
    try {
      const result = await uploadToCloudinary(file, folder);
      onUploaded(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <button
        type="button"
        disabled={uploading || !configured}
        onClick={() => inputRef.current?.click()}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#D4AF37]/70 bg-white px-4 py-2.5 text-xs font-medium text-[#2F3437] transition hover:border-[#8B0000] hover:bg-[#F7F6F3] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        <Upload className="h-3.5 w-3.5 text-[#8B0000]" />
        <span>
          {uploading
            ? "Uploading to Cloudinary..."
            : configured
            ? label
            : "Add Cloudinary env vars to upload"}
        </span>
      </button>
      {error && (
        <p className="rounded bg-[#FDEBEC] px-2.5 py-1.5 text-xs text-[#9F2F2D]">
          {error}
        </p>
      )}
    </div>
  );
}
