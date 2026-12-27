import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — ABDI X CODE" }, { name: "description", content: "What ABDI X CODE collects and why." }] }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["What we collect", [
          "Contact form: your name, email, phone number if you give it, and your message.",
          "Feedback: your name, email, rating and message. We show your name, rating and message on the website only after you give permission and we approve it. Your email is not shown.",
          "Accounts: your email and name. If you sign in with Google, we receive basic profile details from Google.",
          "Site chat and files: messages you send us, and files you uploaded earlier through your account.",
        ]],
        ["Why we use it", ["To reply to you, run your account, deliver agreed work and show approved feedback. We do not sell your personal data."]],
        ["Services we rely on", ["We use Supabase for the database and sign-in, Cloudflare to deliver the website, and Google for Google sign-in and fonts. Messaging us on WhatsApp or email is also handled by those providers."]],
        ["Storage in your browser", ["The site stores sign-in details and preferences, such as day or night mode, in your browser."]],
        ["Your choices", ["You can ask to see, correct or delete your data, or to remove your feedback from the website. Email us and we will respond. Some records may need to be kept where the law requires it."]],
      ]}
    />
  ),
});
