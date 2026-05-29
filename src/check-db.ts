import { supabase } from "./lib/supabase";

/**
 * Supabase Connection Connection & Key Authenticity Checker
 * Logs the connection status to the browser/console for easy diagnostics.
 */
export async function checkDatabaseConnection() {
  console.log("%c🔌 [Supabase Sync] Checking connection status... ", "color: #4f46e5; font-weight: bold;");
  console.log(`Endpoint URL: ${(supabase as any).supabaseUrl}`);

  try {
    const startTime = Date.now();
    
    // Attempt a lightweight SELECT on the orders table
    const { data, error } = await supabase
      .from("orders")
      .select("id")
      .limit(1);

    if (error) {
      console.group("%c⚠️ [Supabase Diagnostics] Connection responded with a structured message", "color: #d97706; font-weight: bold;");
      console.warn(`Error Code: ${error.code}`);
      console.warn(`Message: ${error.message}`);
      console.warn(`Details: ${error.details || "None provided"}`);
      console.warn(`Hint: ${error.hint || "None provided"}`);
      
      // Categorize the response elegantly
      if (error.code === "PGRST301" || error.message.includes("JW") || error.message.includes("Invalid API key")) {
        console.error("❌ KEY AUTHENTICATION ERROR: The provided Supabase Publishable Key is invalid or expired. Check CONFIG.SUPABASE_PUBLISHABLE_KEY.");
      } else if (error.code === "42P01" || (error.message && (error.message.includes("relation") && error.message.includes("does not exist")))) {
        console.log("%c✅ NETWORK & AUTH SUCCESS: Your Supabase credentials are valid and reached the server successfully! However, the 'orders' table was not found. Please create a table named 'orders' in your Supabase database schema to complete integration.", "color: #059669; font-weight: bold;");
      } else {
        console.log("❓ Connection established, but query failed due to database configuration details.");
      }
      console.groupEnd();
    } else {
      const duration = Date.now() - startTime;
      console.log(
        `%c✅ SUCCESS: Connected to Supabase perfectly! [Ping: ${duration}ms]`,
        "color: #10b981; font-weight: bold;"
      );
      if (data && data.length > 0) {
        console.log("ℹ️ Found existing records in 'orders' table:", data.length);
      } else {
        console.log("ℹ️ Connected to table 'orders' successfully. Currently 0 items in table.");
      }
    }
  } catch (err: any) {
    console.error("%c❌ FATAL SUPABASE CLIENT INIT ERROR", "color: #ef4444; font-weight: bold;", err);
  }
}

// Auto-run connection diagnostic check on module load
if (typeof window !== "undefined") {
  checkDatabaseConnection();
}
