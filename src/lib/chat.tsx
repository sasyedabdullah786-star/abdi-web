import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export type Conversation = {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_email: string | null;
  last_message: string | null;
  last_message_at: string;
  unread_admin: number;
  unread_user: number;
};
export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string | null;
  sender_role: string;
  body: string | null;
  image_url: string | null;
  created_at: string;
};

export function useOrCreateMyConversation(
  userId: string | null,
  name?: string,
  email?: string | null,
) {
  const [conv, setConv] = useState<Conversation | null>(null);
  useEffect(() => {
    if (!userId) {
      setConv(null);
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle();
      if (cancelled) return;
      if (error) {
        toast.error("Chat failed to load: " + error.message);
        return;
      }
      if (data) setConv(data as Conversation);
      else {
        const { data: created, error: createError } = await supabase
          .from("conversations")
          .upsert(
            {
              user_id: userId,
              customer_name: name || "Customer",
              customer_email: email || null,
            },
            { onConflict: "user_id" },
          )
          .select("*")
          .single();
        if (createError) {
          toast.error("Chat could not be started: " + createError.message);
          return;
        }
        if (!cancelled && created) setConv(created as Conversation);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId, name, email]);
  return conv;
}

export function useMessages(conversationId: string | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  useEffect(() => {
    if (!conversationId) {
      setMessages([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .order("created_at");
      if (error) {
        toast.error("Message history failed to load: " + error.message);
        return;
      }
      if (!cancelled) setMessages((data ?? []) as Message[]);
    })();
    const ch = supabase.channel(`msg_${conversationId}_${Math.random().toString(36).slice(2)}`);
    ch.on(
      "postgres_changes" as any,
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload: any) => {
        setMessages((prev) => [...prev, payload.new as Message]);
      },
    ).subscribe();
    return () => {
      cancelled = true;
      supabase.removeChannel(ch);
    };
  }, [conversationId]);

  const send = useCallback(
    async (body: string, role: "user" | "admin", senderId: string | null) => {
      if (!conversationId || !body.trim()) return;
      const { error: msgError } = await supabase
        .from("messages")
        .insert({ conversation_id: conversationId, sender_id: senderId, sender_role: role, body });
      if (msgError) throw msgError;
    },
    [conversationId],
  );

  const markRead = useCallback(
    async (target: "admin" | "user") => {
      if (!conversationId) return;
      await supabase
        .from("conversations")
        .update(target === "admin" ? { unread_admin: 0 } : { unread_user: 0 })
        .eq("id", conversationId);
    },
    [conversationId],
  );

  return { messages, send, markRead };
}

export function useAllConversations() {
  const [list, setList] = useState<Conversation[]>([]);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("*")
        .order("last_message_at", { ascending: false });
      if (error) {
        toast.error("Admin chat failed to load: " + error.message);
        return;
      }
      if (!cancelled) setList((data ?? []) as Conversation[]);
    };
    load();
    const ch = supabase.channel(`convs_${Math.random().toString(36).slice(2)}`);
    ch.on(
      "postgres_changes" as any,
      { event: "*", schema: "public", table: "conversations" },
      load,
    ).subscribe();
    return () => {
      cancelled = true;
      supabase.removeChannel(ch);
    };
  }, []);
  return list;
}

export function useChatNotifications(userId: string | null, isStaff: boolean) {
  useEffect(() => {
    if (!userId) return;
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let cancelled = false;

    const notify = (title: string, body: string) => {
      toast.message(title, { description: body || "New chat message" });
      if (
        typeof window !== "undefined" &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        new Notification(title, { body: body || "New chat message" });
      }
    };

    (async () => {
      let filter: string | undefined;
      if (!isStaff) {
        const { data } = await supabase
          .from("conversations")
          .select("id")
          .eq("user_id", userId)
          .maybeSingle();
        if (!data?.id || cancelled) return;
        filter = `conversation_id=eq.${data.id}`;
      }

      channel = supabase.channel(`chat_notify_${userId}_${Math.random().toString(36).slice(2)}`);
      channel
        .on(
          "postgres_changes" as any,
          { event: "INSERT", schema: "public", table: "messages", ...(filter ? { filter } : {}) },
          (payload: any) => {
            const msg = payload.new as Message;
            if (isStaff && msg.sender_role === "user") notify("New customer chat", msg.body ?? "");
            if (!isStaff && msg.sender_role === "admin")
              notify("ABDI X CODE Studio replied", msg.body ?? "");
          },
        )
        .subscribe();
    })();

    return () => {
      cancelled = true;
      if (channel) supabase.removeChannel(channel);
    };
  }, [userId, isStaff]);
}
