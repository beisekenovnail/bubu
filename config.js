// Supabase connection for Bubu (its own project, separate from any other app).
// The publishable key is safe in a web page: row level security (supabase/schema.sql)
// lets each person read and write only their own progress.
// Leave supabaseUrl empty to run in local test mode (everything stays in this browser).
window.APP_CONFIG = {
  supabaseUrl: 'https://rlmbgbgixxtvmixbxcyr.supabase.co',
  supabaseKey: 'sb_publishable_mt7m85dGRIm1gjJfqvohcw_4UJHtgSX',
};
