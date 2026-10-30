import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const Input = z.object({
  prompt: z.string().min(3).max(2000),
  context: z.string().max(2000).optional(),
});

export const generateSiteCopy = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => Input.parse(input))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("AI service unavailable");

    const gateway = createLovableAiGatewayProvider(key);
    const model = gateway("google/gemini-3-flash-preview");

    const { text } = await generateText({
      model,
      system:
        "You are a senior brand copywriter for Abd'i Studio, a one-craftsman web & design studio in Bengaluru building websites, e-commerce, and brand identity. Write in a confident, modern, founder-to-founder voice. Output ONLY the requested copy, no markdown, no preamble, no quotes.",
      prompt: data.context
        ? `Existing content for context:\n${data.context}\n\nTask: ${data.prompt}`
        : data.prompt,
    });

    return { text: text.trim() };
  });
