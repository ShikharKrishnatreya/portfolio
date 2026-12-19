import { v2 as cloudinary } from "cloudinary";
import { env } from "./env.js";

export const cloudinaryReady = Boolean(
  env.cloudinary.cloud_name && env.cloudinary.api_key && env.cloudinary.api_secret
);

if (cloudinaryReady) cloudinary.config({ ...env.cloudinary, secure: true });

/** Upload a file buffer. PDFs are stored as "image" resources so browsers can display them. */
export function uploadBuffer(buffer, { folder = "portfolio" } = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    stream.end(buffer);
  });
}

/** Best-effort delete; never throws. */
export async function deleteAsset(publicId) {
  if (!cloudinaryReady || !publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (err) {
    console.warn("Cloudinary delete failed:", err.message);
  }
}
