import { supabase } from "@/integrations/supabase/client";

// A signed-in message must carry that user's id; a visitor's message has none
export async function sendMessage(m: { name: string; email: string; phone?: string; notes: string }): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  const { error } = await supabase.from("orders").insert({
    user_id: data.session?.user.id ?? null,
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
  // The code helps to find the cause from a screenshot
  return `Not sent (${error.code}: ${error.message}). Please message us on WhatsApp.`;
}
