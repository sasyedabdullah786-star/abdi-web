import { supabase } from "@/integrations/supabase/client";

// The database accepts a signed-in message only when it carries that user's id
export async function sendMessage(m: { name: string; email: string; phone?: string; notes: string }): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  const userId = data.session?.user.id ?? null;
  const { error } = await supabase.from("orders").insert({
    user_id: userId,
    customer_name: m.name,
    customer_email: m.email,
    customer_phone: m.phone ?? "",
    notes: m.notes,
    status: "new" as const,
    total: 0,
    currency: "INR",
  });
  if (!error) return null;
  console.error(error);
  return userId ? `Couldn't send: ${error.message}` : "Please sign in first, or message us on WhatsApp.";
}
