import { updateSession } from "@/utils/supabase/middleware";

// Next.js 16 renamed "Middleware" to "Proxy" (same functionality).
// Keeps the Supabase session cookie fresh on every request.
export async function proxy(request) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    // Run on everything except Next internals and static image assets.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
