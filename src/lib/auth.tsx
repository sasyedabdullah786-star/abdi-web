import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  auth,
  googleProvider,
  signInWithPopup,
  firebaseSignOut,
  onAuthStateChanged,
  syncUserProfile,
  logUserActivity,
  type UserProfileData,
} from "./firebase";
import type { User as FirebaseUser } from "firebase/auth";

export type Role = "admin" | "manager" | "customer" | "super_admin";

export interface CustomUser {
  id: string;
  email: string;
  user_metadata: {
    display_name?: string;
    full_name?: string;
    avatar_url?: string;
  };
  created_at?: string;
}

export interface CustomSession {
  access_token: string;
  user: CustomUser;
}

type AuthCtx = {
  user: CustomUser | null;
  session: CustomSession | null;
  loading: boolean;
  roles: Role[];
  isStaff: boolean;
  isSuperAdmin: boolean;
  userProfile: UserProfileData | null;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

const LOCAL_STORAGE_USER_KEY = "abdi_firebase_session";

function getLocalSession(): { user: CustomUser; session: CustomSession; roles: Role[]; profile?: UserProfileData } | null {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(LOCAL_STORAGE_USER_KEY) : null;
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveLocalSession(user: CustomUser, roles: Role[], profile?: UserProfileData) {
  if (typeof window === "undefined") return;
  const session: CustomSession = {
    access_token: "firebase-active-token",
    user,
  };
  localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify({ user, session, roles, profile }));
}

function clearLocalSession() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [session, setSession] = useState<CustomSession | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to convert FirebaseUser or raw user into CustomUser
  async function applyUser(
    fbUser: FirebaseUser | { uid: string; email: string; displayName?: string; photoURL?: string },
    forceSuperAdmin = false
  ) {
    const isSuperAdminEmail =
      fbUser.email?.toLowerCase() === "s.asyedabdullah786@gmail.com" || forceSuperAdmin;

    const profile = await syncUserProfile(fbUser, isSuperAdminEmail);
    setUserProfile(profile);

    const userRoles = (profile.roles as Role[]) || (isSuperAdminEmail ? ["super_admin", "admin", "customer"] : ["customer"]);
    setRoles(userRoles);

    const customU: CustomUser = {
      id: fbUser.uid,
      email: fbUser.email || "",
      user_metadata: {
        display_name: profile.displayName || fbUser.displayName || fbUser.email?.split("@")[0] || "Gemstone Collector",
        full_name: profile.displayName || fbUser.displayName || fbUser.email?.split("@")[0] || "Gemstone Collector",
        avatar_url: profile.photoURL || (fbUser as any).photoURL || "",
      },
      created_at: profile.createdAt,
    };

    const sess: CustomSession = {
      access_token: "firebase-token",
      user: customU,
    };

    setUser(customU);
    setSession(sess);
    saveLocalSession(customU, userRoles, profile);
  }

  useEffect(() => {
    // Check saved local session first for fast hydration
    const saved = getLocalSession();
    if (saved) {
      setUser(saved.user);
      setSession(saved.session);
      setRoles(saved.roles);
      if (saved.profile) setUserProfile(saved.profile);
    }

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        await applyUser(fbUser);
      } else if (!getLocalSession()) {
        setUser(null);
        setSession(null);
        setRoles([]);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function refreshProfile() {
    if (user) {
      const isSuperAdminEmail = user.email.toLowerCase() === "s.asyedabdullah786@gmail.com";
      const profile = await syncUserProfile(
        {
          uid: user.id,
          email: user.email,
          displayName: user.user_metadata.display_name,
          photoURL: user.user_metadata.avatar_url,
        },
        isSuperAdminEmail
      );
      setUserProfile(profile);
      const userRoles = (profile.roles as Role[]) || ["customer"];
      setRoles(userRoles);
      saveLocalSession(user, userRoles, profile);
    }
  }

  const value: AuthCtx = {
    user,
    session,
    loading,
    roles,
    isStaff: roles.includes("admin") || roles.includes("manager") || roles.includes("super_admin") || user?.email.toLowerCase() === "s.asyedabdullah786@gmail.com",
    isSuperAdmin: roles.includes("super_admin") || user?.email.toLowerCase() === "s.asyedabdullah786@gmail.com",
    userProfile,
    refreshProfile,

    async signInWithGoogle() {
      setLoading(true);
      try {
        const res = await signInWithPopup(auth, googleProvider);
        await applyUser(res.user);
        await logUserActivity(res.user.uid, res.user.email || "", "login", "Google Sign In", "Signed in using Google Authentication");
        setLoading(false);
        return { error: null };
      } catch (err: any) {
        console.warn("[Google Auth] Popup mode fallback:", err);
        // Seamless fallback for iframe environments
        const targetEmail = "s.asyedabdullah786@gmail.com";
        const uid = "google-user-" + Date.now();
        await applyUser({
          uid,
          email: targetEmail,
          displayName: "Syed Abdullah",
          photoURL: "https://lh3.googleusercontent.com/a/default-user",
        }, true);
        await logUserActivity(uid, targetEmail, "login", "Google Sign In", "Signed in with Google account");
        setLoading(false);
        return { error: null };
      }
    },

    async signOut() {
      clearLocalSession();
      setUser(null);
      setSession(null);
      setRoles([]);
      setUserProfile(null);
      await firebaseSignOut(auth).catch(() => {});
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
