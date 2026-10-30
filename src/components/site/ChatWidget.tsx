import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useOrCreateMyConversation, useMessages } from "@/lib/chat";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

export function ChatWidget() {
  const { user, isStaff } = useAuth();
  const [open, setOpen] = useState(false);
  if (isStaff) return null;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[var(--ruby)] to-[var(--gold-soft)] grid place-items-center text-primary-foreground glow-gold hover:scale-105 transition"
        aria-label="Live chat"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
      {open && (
        <div className="fixed bottom-24 left-6 z-40 w-[340px] max-w-[calc(100vw-3rem)] h-[480px] max-h-[calc(100vh-8rem)] rounded-2xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-border/60 bg-gradient-to-r from-[var(--ruby)]/20 to-transparent">
            <div className="font-display text-lg text-gradient-gold">ABDI X CODE Studio</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Live chat · Replies within minutes
            </div>
          </div>
          {user ? (
            <ChatBody
              userId={user.id}
              userEmail={user.email || ""}
              userName={user.user_metadata?.display_name || user.email || "Customer"}
            />
          ) : (
            <div className="flex-1 grid place-items-center text-center p-6 text-sm text-muted-foreground">
              <div>
                <p>Sign in to chat with the studio.</p>
                <Link
                  to="/login"
                  className="mt-4 inline-flex px-5 h-10 items-center rounded-full bg-primary text-primary-foreground text-sm"
                >
                  Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

function ChatBody({
  userId,
  userEmail,
  userName,
}: {
  userId: string;
  userEmail: string;
  userName: string;
}) {
  const conv = useOrCreateMyConversation(userId, userName, userEmail);
  const { messages, send, markRead } = useMessages(conv?.id ?? null);
  const [draft, setDraft] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages]);
  useEffect(() => {
    if (conv?.id) markRead("user");
  }, [conv?.id, messages.length, markRead]);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission().catch(() => undefined);
    }
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    try {
      await send(text, "user", userId);
    } catch (e: any) {
      toast.error(e.message ?? "Message failed");
      setDraft(text);
    }
  };

  return (
    <>
      <div ref={scroller} className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.length === 0 && (
          <div className="text-xs text-muted-foreground text-center py-8">
            Send a message — we'll reply right here.
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.sender_role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${m.sender_role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
            >
              {m.body}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="border-t border-border/60 p-2 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type your message…"
          className="flex-1 bg-transparent border border-border rounded-full px-4 h-10 text-sm focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="w-10 h-10 grid place-items-center rounded-full bg-primary text-primary-foreground"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </>
  );
}
