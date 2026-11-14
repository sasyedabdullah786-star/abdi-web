# Deploying ABDI X CODE on free hosting (Cloudflare)

This app renders pages on the server (TanStack Start + Nitro, Cloudflare target), so it needs a
host that runs JavaScript. Plain static hosts (InfinityFree) cannot run it.

## Database
Supabase project **Abdi** (`jsjcwoboohmtebxedbrq`). Schema, security rules and the two public
storage buckets (`product-images`, `certificates`) are already created from `supabase/migrations`.
The URL and anon key are public and already used as defaults in `src/integrations/supabase/*`.

## 1. Cloudflare (Workers Builds, connected to this GitHub repo)
- Build command: `npm install && npm run build`
- Deploy command: `npx wrangler deploy`
- If the build fails, copy the log - it is usually a one-line fix.

### Variables / secrets to add in Cloudflare (Settings > Variables and Secrets)
| Name | Type | Value |
|---|---|---|
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret** | Supabase dashboard > Project Settings > API Keys > service_role. Never commit it. |
| `VITE_SITE_URL` | Build variable | Your final address, e.g. `https://yourname.workers.dev` (no trailing slash) |

Without the service-role key the site still runs, but server-side admin reads use the public key
(row-level security applies), so some admin features may be limited.

## 2. Supabase dashboard
1. Authentication > Providers: enable **Google** (create an OAuth client in Google Cloud Console;
   its authorised redirect URI is `https://jsjcwoboohmtebxedbrq.supabase.co/auth/v1/callback`).
2. Authentication > URL Configuration: set **Site URL** to your Cloudflare address and add it
   (plus `/**`) to **Redirect URLs**.
3. Authentication > Sign In / Providers: turn **off** email signups (the app uses Google only);
   admin roles are granted by e-mail address in `handle_new_user()`.

## 3. Search engines
1. Add the site in Google Search Console (URL-prefix property) and submit `/sitemap.xml`.
2. `public/robots.txt` blocks admin, profile and login pages.

## 4. Keep the free database awake
A free Supabase project can pause when idle. Add `.github/workflows/keepalive.yml`
(see the pull request description) so GitHub pings it every 3 days.

## Not working outside Lovable
- Admin "generate copy with AI" needs a Lovable AI key and will show "AI service unavailable".
- Large files in `public/assets/brand` (about 10 MB video, several 1-2.5 MB PNGs) should be compressed.
