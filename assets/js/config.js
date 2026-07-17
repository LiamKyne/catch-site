/* Public runtime config for the Catch site.
   The Supabase anon key is SAFE to expose publicly — RLS restricts the
   `waitlist_signups` table to insert-only for the anon role (no read).
   Values are filled in during Phase C (waitlist wiring). */
window.CATCH_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
