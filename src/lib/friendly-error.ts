/** Extract a readable message from any thrown value (Error, Supabase PostgrestError, plain object, string). */
export function errorMessage(e: unknown, fallback = "Something went wrong"): string {
  if (!e) return fallback;
  if (typeof e === "string") return e;
  if (e instanceof Error) return e.message || fallback;
  if (typeof e === "object") {
    const obj = e as Record<string, unknown>;
    const msg =
      obj.message ?? obj.error_description ?? obj.error ?? obj.msg ?? obj.hint ?? obj.details;
    if (typeof msg === "string" && msg) return msg;
    try {
      const s = JSON.stringify(e);
      if (s && s !== "{}") return s;
    } catch {
      /* ignore */
    }
  }
  return fallback;
}

/** Map common admin/supabase errors to a friendly sentence. */
export function friendlyAdminError(e: unknown, fallback = "Action failed"): string {
  const m = errorMessage(e, fallback);
  if (/permission denied|row-level security|is_staff|not authorized|insufficient/i.test(m)) {
    return "Admin permission failed. Sign out and back in, then retry.";
  }
  if (/duplicate key/i.test(m)) return "That value already exists. Use a different one.";
  if (/jwt|token|expired|invalid signature/i.test(m)) return "Your session expired. Sign in again.";
  if (/bucket|storage/i.test(m)) return `Upload failed: ${m}`;
  return m || fallback;
}
