import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Cloudinary server credentials are not configured." },
      { status: 500 }
    );
  }

  let folder = "storehouse";
  try {
    const body = (await req.json()) as { folder?: unknown };
    if (typeof body?.folder === "string" && /^[a-zA-Z0-9/_-]+$/.test(body.folder)) {
      folder = body.folder;
    }
  } catch {
    // Use default folder
  }

  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = crypto
    .createHash("sha1")
    .update(`${paramsToSign}${apiSecret}`)
    .digest("hex");

  return NextResponse.json({
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
  });
}
