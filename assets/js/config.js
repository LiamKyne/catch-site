/* Public runtime config for the Catch marketing site.

   The Supabase ANON key is SAFE to expose publicly and is committed on purpose.
   It is the same key already shipped inside the deployed Catch app bundle, and
   it is not a secret: Row Level Security is the actual boundary. For this site's
   only table, `waitlist_signups`:
     - anon holds INSERT only, on (email, source, referrer) -- column-level grant
     - there is NO select policy and NO select grant, so the public key cannot
       read or enumerate the list; only the service role (dashboard) can
   See catch-site/supabase/waitlist_signups.sql. NEVER put the service_role key
   here -- that one IS a secret and bypasses RLS entirely.

   Wired up 2026-07-23 (Beta Phase E). */
window.CATCH_CONFIG = {
  SUPABASE_URL: 'https://aerbrgromnlanzeweyih.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlcmJyZ3JvbW5sYW56ZXdleWloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0OTE5NjcsImV4cCI6MjA5ODA2Nzk2N30.RqwdA8TSvNUKaMATIEsgnFXpNgaNBMs33Z1pZXHbvlg'
};
