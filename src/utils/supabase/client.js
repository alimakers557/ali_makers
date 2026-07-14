import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Browser-side Supabase client (use in "use client" components,
// e.g. uploading product images to Storage from the admin page).
export const createClient = () => createBrowserClient(supabaseUrl, supabaseKey);
