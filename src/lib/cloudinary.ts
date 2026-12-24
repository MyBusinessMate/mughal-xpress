export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  resourceType: "image" | "video";
  bytes: number;
  width?: number;
  height?: number;
}

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MiB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MiB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];

export function isCloudinaryConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
}

/**
 * Uploads an image or video to Cloudinary using a server-signed signature from /api/cloudinary/sign.
 * Never exposes CLOUDINARY_API_SECRET to the browser.
 */
export async function uploadToCloudinary(
  file: File,
  folder: string
): Promise<CloudinaryUploadResult> {
  if (file.size === 0) {
    throw new Error("Empty (0-byte) files cannot be uploaded.");
  }

  const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

  if (!isImage && !isVideo) {
    throw new Error(
      "Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF, MP4, WebM."
    );
  }

  if (isImage && file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image exceeds the 10 MiB limit.");
  }
  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    throw new Error("Video exceeds the 100 MiB limit.");
  }

  // 1. Request short-lived upload signature from server
  const signRes = await fetch("/api/cloudinary/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folder }),
  });

  if (!signRes.ok) {
    const errText = await signRes.text().catch(() => "");
    throw new Error(
      `Failed to sign Cloudinary upload (${signRes.status})${errText ? `: ${errText.slice(0, 120)}` : ""}`
    );
  }

  const { cloudName, apiKey, timestamp, signature, folder: signedFolder } =
    (await signRes.json()) as {
      cloudName: string;
      apiKey: string;
      timestamp: number;
      signature: string;
      folder: string;
    };

  // 2. Upload directly to Cloudinary CDN
  const resourceType: "image" | "video" = isVideo ? "video" : "image";
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("folder", signedFolder);
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/${resourceType}/upload`;

  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Cloudinary upload failed (${res.status})${errText ? `: ${errText.slice(0, 120)}` : ""}`
    );
  }

  const data = (await res.json()) as {
    secure_url?: string;
    public_id?: string;
    bytes?: number;
    width?: number;
    height?: number;
  };

  if (!data.secure_url || !data.public_id) {
    throw new Error("Cloudinary returned an invalid response without a secure URL.");
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
    resourceType,
    bytes: data.bytes ?? file.size,
    width: data.width,
    height: data.height,
  };
}
