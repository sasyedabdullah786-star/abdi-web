import { supabase } from "@/integrations/supabase/client";

/**
 * User profile, media and activity data — backed by Lovable Cloud
 * (profiles, user_roles, user_media tables). Replaces the former
 * Firebase/Firestore implementation.
 */

export interface UserActivity {
  id?: string;
  userId: string;
  userEmail: string;
  type:
    | "login"
    | "upload_photo"
    | "upload_video"
    | "inquiry"
    | "order"
    | "profile_update"
    | "admin_action";
  title: string;
  description: string;
  timestamp: string;
}

export interface UserProfileData {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  roles: string[];
  createdAt: string;
  lastLoginAt: string;
}

export interface UserMediaItem {
  id?: string;
  userId: string;
  userEmail: string;
  title: string;
  description?: string;
  mediaType: "photo" | "video";
  url: string;
  fileSize?: number;
  mimeType?: string;
  createdAt: string;
}

/* ------------------------------ Activity log ------------------------------ */

const activityKey = (userId: string) => `abdi_activities_${userId}`;

export async function logUserActivity(
  userId: string,
  userEmail: string,
  type: UserActivity["type"],
  title: string,
  description: string,
) {
  try {
    if (typeof window === "undefined" || !userId) return;
    const raw = localStorage.getItem(activityKey(userId));
    const list: UserActivity[] = raw ? JSON.parse(raw) : [];
    list.unshift({
      userId,
      userEmail,
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem(activityKey(userId), JSON.stringify(list.slice(0, 50)));
  } catch (err) {
    console.warn("[User data] Activity logging skipped:", err);
  }
}

export async function getUserActivities(userId: string): Promise<UserActivity[]> {
  try {
    if (typeof window === "undefined" || !userId) return [];
    const raw = localStorage.getItem(activityKey(userId));
    const list: UserActivity[] = raw ? JSON.parse(raw) : [];
    return list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (err) {
    console.warn("[User data] Error fetching activities:", err);
    return [];
  }
}

/* --------------------------------- Media --------------------------------- */

export async function saveUserMedia(
  userId: string,
  userEmail: string,
  media: Omit<UserMediaItem, "id" | "userId" | "userEmail" | "createdAt">,
): Promise<UserMediaItem> {
  const item: UserMediaItem = {
    userId,
    userEmail,
    ...media,
    createdAt: new Date().toISOString(),
  };
  try {
    const { data, error } = await supabase
      .from("user_media")
      .insert({
        user_id: userId,
        title: media.title,
        description: media.description ?? null,
        media_type: media.mediaType,
        url: media.url,
        file_size: media.fileSize ?? null,
        mime_type: media.mimeType ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    item.id = data.id;
    item.createdAt = data.created_at;
  } catch (err) {
    console.warn("[User data] Save user media fallback:", err);
    item.id = "local-media-" + Date.now();
  }
  return item;
}

export async function getUserMedia(userId: string): Promise<UserMediaItem[]> {
  try {
    const { data, error } = await supabase
      .from("user_media")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      userId: row.user_id,
      userEmail: "",
      title: row.title,
      description: row.description ?? undefined,
      mediaType: row.media_type as "photo" | "video",
      url: row.url,
      fileSize: row.file_size ?? undefined,
      mimeType: row.mime_type ?? undefined,
      createdAt: row.created_at,
    }));
  } catch (err) {
    console.warn("[User data] Error fetching user media:", err);
    return [];
  }
}

export async function deleteUserMedia(mediaId: string): Promise<void> {
  try {
    await supabase.from("user_media").delete().eq("id", mediaId);
  } catch (err) {
    console.warn("[User data] Error deleting media:", err);
  }
}

/* --------------------------------- Profile -------------------------------- */

/** Ensure the profile row exists and return profile data with real DB roles. */
export async function syncUserProfile(
  user: { uid: string; email: string; displayName?: string; photoURL?: string },
  // Kept for call-site compatibility; roles now come only from the database.
  _isSuperAdminOverride = false,
): Promise<UserProfileData> {
  const uid = user.uid;
  const email = user.email || "";
  const fallbackName = email.split("@")[0] || "Member";
  const now = new Date().toISOString();

  try {
    await supabase
      .from("profiles")
      .upsert({ id: uid, display_name: user.displayName || fallbackName });

    const [rolesRes, profRes] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", uid),
      supabase.from("profiles").select("display_name, created_at").eq("id", uid).maybeSingle(),
    ]);

    const dbRoles = rolesRes.data?.map((r) => r.role as string) ?? [];
    return {
      uid,
      email,
      displayName: profRes.data?.display_name || user.displayName || fallbackName,
      photoURL: user.photoURL || "",
      roles: dbRoles.length ? dbRoles : ["customer"],
      createdAt: profRes.data?.created_at || now,
      lastLoginAt: now,
    };
  } catch (err) {
    console.warn("[User data] Profile sync issue:", err);
    return {
      uid,
      email,
      displayName: user.displayName || fallbackName,
      photoURL: user.photoURL || "",
      roles: ["customer"],
      createdAt: now,
      lastLoginAt: now,
    };
  }
}
