import { useSiteContent } from "@/lib/site-content";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  need: string;
  built: string;
  hard: string;
  status: string;
  url: string;
  screens: string[];
  featured: boolean;
};

const DMJ: Project = {
  slug: "dmj",
  name: "Daily Money Journal",
  summary: "Spent money and forgot where? Write it down in seconds.",
  need: "A simple way to manage money coming in, money going out, and payments still to pay or collect.",
  built: "A web app with a money journal and a pending list, private to each signed-in user.",
  hard: "Setting up sign-in with email and Google.",
  status: "Available as a web app. PhonePe integration was planned and is not part of it yet.",
  url: "https://dailymoneyjournal-abdi.lovable.app/",
  screens: [],
  featured: true,
};

export const projectPath = (p: Project) => (p.slug === "dmj" ? "/dmj" : `/case/${p.slug}`);

export function useProjects(): Project[] {
  return useSiteContent().project_pages ?? [DMJ];
}
