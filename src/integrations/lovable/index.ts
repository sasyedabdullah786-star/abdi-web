import type { Provider } from "@supabase/supabase-js";
import { supabase } from "../supabase/client";

// Sign-in now goes straight through Supabase Auth (no Lovable-hosted login broker),
// so it works on any host. The export keeps the old shape so callers need no changes.
// Setup required: enable the Google provider in Supabase and add this site's address
// under Authentication > URL Configuration (Site URL and Redirect URLs).

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

export const lovable = {
  auth: {
    signInWithOAuth: async (provider: Provider, opts?: SignInOptions) => {
      const redirectTo =
        opts?.redirect_uri || (typeof window !== "undefined" ? window.location.origin : undefined);
      const res = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
          queryParams: opts?.extraParams,
        },
      });

      if (res.error) {
        return { error: res.error as Error, redirected: false };
      }
      // Full-page redirect to the provider; the browser is navigating away.
      return { error: null, redirected: true };
    },
  },
};
