import { createFileRoute } from "@tanstack/react-router";
import { FeedbackForm } from "@/components/site/Feedback";

export const Route = createFileRoute("/feedback")({
  head: () => ({ meta: [{ title: "Feedback — ABDI X CODE" }] }),
  component: () => (
    <div className="container-luxe py-16 space-y-8">
      <h1 className="text-4xl font-semibold">How did we do?</h1>
      <FeedbackForm />
    </div>
  ),
});
