import { uploadMediaToStorage } from "./firebase";
import { supabase } from "@/integrations/supabase/client";

/** Permanent app-served URL for a private storage object (proxied through our public API). */
export function storageProxyUrl(bucket: string, path: string) {
  return `/api/public/storage/${bucket}/${path}`;
}

export type MediaUploadType = "photo" | "video" | "certificate" | "banner";

export interface UploadOptions {
  folder?: string;
  onProgress?: (progressPercent: number) => void;
  maxSizeBytes?: number;
}

/** Upload a photo or video file using Firebase Storage with fallback handling. */
export async function uploadPhotoOrVideo(
  file: File,
  options: UploadOptions = {}
): Promise<string> {
  const isVideo = file.type.startsWith("video/");
  const isPdf = file.type === "application/pdf";
  const isImage = file.type.startsWith("image/");

  if (!isImage && !isVideo && !isPdf) {
    throw new Error("Only images (JPEG, PNG, WEBP), videos (MP4, WEBM, MOV), and PDF certificates are supported.");
  }

  // Max sizes: 100MB for video, 20MB for images/PDFs
  const defaultMax = isVideo ? 100 * 1024 * 1024 : 20 * 1024 * 1024;
  const maxAllowed = options.maxSizeBytes || defaultMax;

  if (file.size > maxAllowed) {
    const sizeInMB = Math.round(maxAllowed / (1024 * 1024));
    throw new Error(
      isVideo
        ? `Video exceeds the ${sizeInMB}MB limit. Please upload a smaller video clip.`
        : `File exceeds the ${sizeInMB}MB limit. Please compress the file and try again.`
    );
  }

  const folder = options.folder || (isVideo ? "gemstone-videos" : isPdf ? "certificates" : "gemstone-photos");

  // Attempt Firebase Storage first
  try {
    const downloadUrl = await uploadMediaToStorage(file, folder, options.onProgress);
    if (downloadUrl) return downloadUrl;
  } catch (err) {
    console.warn("[Upload] Firebase Storage direct upload error, attempting secondary fallback:", err);
  }

  // If Supabase session exists, try Supabase storage
  try {
    const { data: sess } = await supabase.auth.getSession();
    if (sess?.session) {
      const bucket = isPdf ? "certificates" : "product-images";
      const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from(bucket).upload(path, file, {
        upsert: true,
        contentType: file.type || "application/octet-stream",
      });
      if (!error) {
        return storageProxyUrl(bucket, path);
      }
    }
  } catch (supaErr) {
    console.warn("[Upload] Supabase upload fallback bypassed:", supaErr);
  }

  // Guaranteed resilient fallback: Convert to Data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => resolve(URL.createObjectURL(file));
    reader.readAsDataURL(file);
  });
}

/** Legacy adapter for bucket upload */
export async function uploadToBucket(bucket: string, file: File, folder: string): Promise<string> {
  return uploadPhotoOrVideo(file, { folder });
}
