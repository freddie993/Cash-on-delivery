import { createClient } from "@supabase/supabase-js";
import { CONFIG } from "../config";

/**
 * Initializes the Supabase client.
 * Using provided public URL and publishable key for direct client-side insertions.
 */
export const supabase = createClient(
  CONFIG.SUPABASE_URL,
  CONFIG.SUPABASE_PUBLISHABLE_KEY
);
