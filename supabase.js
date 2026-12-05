
const SUPABASE_URL = "https://oxqoaehcdrtksqcqwozk.supabase.co";
const SUPABASE_KEY = "sb_publishable_ypPVvK0YOHBzRqiDh8pbxw_yQiLobmT";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase client initialized!");
