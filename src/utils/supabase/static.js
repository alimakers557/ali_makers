import { createClient } from "@supabase/supabase-js";

// Cookie-less Supabase client for PUBLIC, read-only pages that should be
// statically rendered / ISR-cached (e.g. the blog). Using the cookie-based
// server client would opt the route into dynamic rendering; this doesn't.
export function createStaticClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } }
  );
}
