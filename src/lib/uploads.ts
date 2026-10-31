import { supabase } from "@/integrations/supabase/client";

/** Permanent app-served URL for a private storage object (proxied through our public API). */
export function storageProxyUrl(bucket: string, path: string) {
  return `/api/public/storage/${bucket}/${path}`;
}

export type MediaUploadType = "photo" | "video" | "certificate" | "banner";

export interface UploadOptions {
  bucket?: string;
  folder?: string;
  onProgress?: (progressPercent: number) => void;
  maxSizeBytes?: number;
}

/** Upload agency media, project assets, photos, videos or documents directly to Supabase Storage. */
export async function uploadPhotoOrVideo(file: File, options: UploadOptions = {}): Promise<string> {
  const isVideo = file.type.startsWith("video/");
  const isPdf = file.type === "application/pdf";
  const isImage = file.type.startsWith("image/");

  if (!isImage && !isVideo && !isPdf) {
    throw new Error(
      "Only images (JPEG, PNG, WEBP), videos (MP4, WEBM, MOV), and PDF documents are supported.",
    );
  }

  // Max sizes: 100MB for video, 20MB for images/PDFs
  const defaultMax = isVideo ? 100 * 1024 * 1024 : 20 * 1024 * 1024;
  const maxAllowed = options.maxSizeBytes || defaultMax;

  if (file.size > maxAllowed) {
    const sizeInMB = Math.round(maxAllowed / (1024 * 1024));
    throw new Error(
      isVideo
        ? `Video exceeds the ${sizeInMB}MB limit. Please upload a smaller video clip.`
        : `File exceeds the ${sizeInMB}MB limit. Please compress the file and try again.`,
    );
  }

  // Default shared storage bucket is product-images
  const bucket = options.bucket || "product-images";
  // Default storage folders: agency-media for general uploads and portfolio-uploads for documents/media
  const folder =
    options.folder || (isVideo ? "agency-media" : isPdf ? "portfolio-uploads" : "agency-media");
  const ext =
    (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;

  options.onProgress?.(20);

  const { data: sess } = await supabase.auth.getSession();
  if (!sess?.session) {
    throw new Error("Authentication required: Please sign in to upload media to cloud storage.");
  }

  options.onProgress?.(50);

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
    contentType: file.type || "application/octet-stream",
  });

  if (error) {
    console.error("[Upload] Supabase Storage upload error:", error);
    throw new Error(`Cloud storage upload failed: ${error.message}`);
  }

  options.onProgress?.(100);

  const { data: pubData } = supabase.storage.from(bucket).getPublicUrl(path);
  // Return the public URL if accessible, otherwise the storage proxy URL
  return pubData?.publicUrl || storageProxyUrl(bucket, path);
}

/** Legacy adapter for bucket upload */
export async function uploadToBucket(bucket: string, file: File, folder: string): Promise<string> {
  return uploadPhotoOrVideo(file, {
    bucket: bucket || "product-images",
    folder: folder || "agency-media",
  });
}
