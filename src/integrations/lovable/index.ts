import type { OAuthProvider } from "@lovable.dev/cloud-auth-js";
import { supabase } from "../supabase/client";

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

let _authInstance: any = null;

async function getAuthClient() {
  if (typeof window === "undefined") {
    throw new Error("OAuth authentication is only supported in browser environments.");
  }
  if (!_authInstance) {
    try {
      const { createLovableAuth } = await import("@lovable.dev/cloud-auth-js");
      _authInstance = createLovableAuth();
    } catch (e) {
      console.warn("[Auth] Failed to load @lovable.dev/cloud-auth-js:", e);
      return null;
    }
  }
  return _authInstance;
}

export const lovable = {
  auth: {
    signInWithOAuth: async (provider: OAuthProvider, opts?: SignInOptions) => {
      try {
        const client = await getAuthClient();
        if (client) {
          const result = await client.signInWithOAuth(provider, {
            ...opts,
            extraParams: {
              ...opts?.extraParams,
            },
          });

          if (result.redirected || result.error) {
            return result;
          }

          if (result.tokens) {
            try {
              await supabase.auth.setSession(result.tokens);
            } catch (e) {
              return { error: e instanceof Error ? e : new Error(String(e)) };
            }
          }
          return result;
        }
      } catch (err) {
        console.warn("[OAuth] Lovable auth error, falling back to direct Supabase OAuth:", err);
      }

      // Fallback directly to Supabase client OAuth
      const redirectTo =
        opts?.redirect_uri || (typeof window !== "undefined" ? window.location.origin : undefined);
      const res = await supabase.auth.signInWithOAuth({
        provider: provider as any,
        options: {
          redirectTo,
        },
      });

      if (res.error) {
        return { error: res.error, redirected: false };
      }
      return { error: null, redirected: true };
    },
  },
};
