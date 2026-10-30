import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { syncUserProfile, type UserProfileData } from "./user-data";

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
  signInWithGoogle: () => Promise<{ error: Error | null; redirected: boolean }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

// Legacy key from the previous (insecure) client-side session cache — wipe it.
const LEGACY_SESSION_KEY = "abdi_firebase_session";

async function applyUser(u: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
  created_at?: string;
}) {
  const email = u.email || "";
  const meta = u.user_metadata ?? {};
  const displayName =
    (meta.full_name as string) ||
    (meta.display_name as string) ||
    (meta.name as string) ||
    email.split("@")[0] ||
    "Member";
  const photoURL = (meta.avatar_url as string) || (meta.picture as string) || "";

  const profile = await syncUserProfile({ uid: u.id, email, displayName, photoURL });
  const userRoles = (profile.roles as Role[]) ?? ["customer"];

  const customU: CustomUser = {
    id: u.id,
    email,
    user_metadata: {
      display_name: profile.displayName,
      full_name: profile.displayName,
      avatar_url: profile.photoURL || photoURL,
    },
    created_at: u.created_at || profile.createdAt,
  };

  return { customU, userRoles, profile };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [session, setSession] = useState<CustomSession | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(LEGACY_SESSION_KEY);
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
        setSession(null);
        setRoles([]);
        setUserProfile(null);
        setLoading(false);
        return;
      }
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "USER_UPDATED") {
        if (session?.user) {
          applyUser(session.user)
            .then(({ customU, userRoles, profile }) => {
              setUser(customU);
              setSession({ access_token: session.access_token, user: customU });
              setRoles(userRoles);
              setUserProfile(profile);
            })
            .catch((err) => console.warn("[Auth] Session hydration issue:", err))
            .finally(() => setLoading(false));
        } else {
          setLoading(false);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function refreshProfile() {
    if (!user) return;
    const profile = await syncUserProfile({
      uid: user.id,
      email: user.email,
      displayName: user.user_metadata.display_name,
      photoURL: user.user_metadata.avatar_url,
    });
    const userRoles = (profile.roles as Role[]) ?? ["customer"];
    setUserProfile(profile);
    setRoles(userRoles);
  }

  const value: AuthCtx = {
    user,
    session,
    loading,
    roles,
    isStaff: roles.includes("admin") || roles.includes("manager") || roles.includes("super_admin"),
    isSuperAdmin: roles.includes("super_admin"),
    userProfile,
    refreshProfile,

    async signInWithGoogle() {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) {
        return { error: result.error as Error, redirected: false };
      }
      if (result.redirected) {
        // Full-page OAuth: browser is navigating away.
        return { error: null, redirected: true };
      }
      // Tokens returned and session already set — hydrate immediately.
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        const { customU, userRoles, profile } = await applyUser(data.session.user);
        setUser(customU);
        setSession({ access_token: data.session.access_token, user: customU });
        setRoles(userRoles);
        setUserProfile(profile);
      }
      return { error: null, redirected: false };
    },

    async signOut() {
      setUser(null);
      setSession(null);
      setRoles([]);
      setUserProfile(null);
      await supabase.auth.signOut().catch(() => {});
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
