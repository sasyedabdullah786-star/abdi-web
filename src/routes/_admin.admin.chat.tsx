import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { useAllConversations, useMessages } from "@/lib/chat";
import { useAuth } from "@/lib/auth";
import { Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/admin/chat")({
  head: () => ({ meta: [{ title: "Live Chat — ABDI X CODE Studio Admin" }] }),
  component: AdminChat,
});

function AdminChat() {
  const { user } = useAuth();
  const conversations = useAllConversations();
  const [activeId, setActiveId] = useState<string | null>(null);
  const { messages, send, markRead } = useMessages(activeId);
  const [draft, setDraft] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages]);
  useEffect(() => {
    if (activeId) markRead("admin");
  }, [activeId, messages.length, markRead]);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission().catch(() => undefined);
    }
  }, []);

  return (
    <div className="grid md:grid-cols-[300px_1fr] gap-6 h-[calc(100vh-12rem)]">
      <aside className="border border-border/60 rounded-lg overflow-y-auto">
        <div className="p-3 border-b border-border/60 font-display text-lg">Conversations</div>
        {conversations.length === 0 && (
          <div className="p-4 text-sm text-muted-foreground">No conversations yet.</div>
        )}
        {conversations.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={`w-full text-left p-3 border-b border-border/40 hover:bg-accent/10 ${activeId === c.id ? "bg-accent/10" : ""}`}
          >
            <div className="flex items-center justify-between">
              <div className="font-medium text-sm">{c.customer_name}</div>
              {c.unread_admin > 0 && (
                <span className="bg-primary text-primary-foreground text-[10px] rounded-full w-5 h-5 grid place-items-center">
                  {c.unread_admin}
                </span>
              )}
            </div>
            <div className="text-xs text-muted-foreground truncate">{c.last_message || "—"}</div>
          </button>
        ))}
      </aside>
      <section className="border border-border/60 rounded-lg flex flex-col overflow-hidden">
        {!activeId && (
          <div className="flex-1 grid place-items-center text-sm text-muted-foreground">
            Select a conversation
          </div>
        )}
        {activeId && (
          <>
            <div ref={scroller} className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender_role === "admin" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] px-3 py-2 rounded-2xl text-sm ${m.sender_role === "admin" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                  >
                    {m.body}
                  </div>
                </div>
              ))}
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const t = draft.trim();
                if (!t) return;
                setDraft("");
                try {
                  await send(t, "admin", user?.id ?? null);
                } catch (err: any) {
                  toast.error(err.message ?? "Reply failed");
                  setDraft(t);
                }
              }}
              className="border-t border-border/60 p-3 flex gap-2"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Reply…"
                className="flex-1 bg-transparent border border-border rounded-full px-4 h-10 text-sm focus:outline-none focus:border-primary"
              />
              <button className="w-10 h-10 grid place-items-center rounded-full bg-primary text-primary-foreground">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
