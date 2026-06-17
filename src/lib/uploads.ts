import { supabase } from "@/integrations/supabase/client";

/** Permanent app-served URL for a private storage object (proxied through our public API). */
export function storageProxyUrl(bucket: string, path: string) {
  return `/api/public/storage/${bucket}/${path}`;
}

/** Upload a file to a storage bucket and return a URL that always loads on the website. */
export async function uploadToBucket(bucket: string, file: File, folder: string): Promise<string> {
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) throw new Error("Please sign in again before uploading.");
  const maxSize = file.type.startsWith("video/") ? 80 * 1024 * 1024 : 12 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(file.type.startsWith("video/") ? "Video must be under 80MB." : "File must be under 12MB.");
  }
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
    contentType: file.type || "application/octet-stream",
  });
  if (error) throw error;
  return storageProxyUrl(bucket, path);
}
