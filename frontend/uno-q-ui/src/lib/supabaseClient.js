//This is the shared connection to the Supabase.

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase settings: check .env.local, then restart npm run dev."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);