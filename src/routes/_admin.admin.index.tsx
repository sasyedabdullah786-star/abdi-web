import { createFileRoute } from "@tanstack/react-router";
import { BrandMedia } from "@/components/site/BrandMedia";
import { ProjectEditor } from "@/components/site/ProjectEditor";
import { DesktopShots } from "@/components/site/DesktopShots";
import { FeedbackAdmin } from "@/components/site/FeedbackAdmin";

export const Route = createFileRoute("/_admin/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — ABDI X CODE Studio" }] }),
  component: () => (
    <div className="space-y-8">
      <h1 className="font-display text-4xl">Dashboard</h1>
      <ProjectEditor />
      <DesktopShots />
      <FeedbackAdmin />
      <BrandMedia />
    </div>
  ),
});
