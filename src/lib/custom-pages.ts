import { useSiteContentValue } from "@/lib/site-content";

export type PageBlock =
  | { id: string; type: "hero"; title: string; subtitle?: string; media_url?: string }
  | { id: string; type: "text"; heading?: string; body: string }
  | { id: string; type: "media"; url: string; caption?: string }
  | { id: string; type: "cta"; title: string; button_label: string; button_url: string };

export type CustomPage = {
  id: string;
  slug: string;
  title: string;
  seo_description?: string;
  published: boolean;
  show_in_header: boolean;
  show_in_footer: boolean;
  blocks: PageBlock[];
};

export const PAGES_KEY = "custom_pages";

export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function isVideoUrl(url = "") {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url);
}

export function youtubeEmbed(url = ""): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export function usePublishedPages() {
  const pages = useSiteContentValue<CustomPage[]>(PAGES_KEY, []);
  return (Array.isArray(pages) ? pages : []).filter((p) => p.published);
}
