import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3/+esm';

const SUPABASE_URL = 'https://ccebawfpmtlgmytwwhiq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_l_YO5bTz7BN_33ZuUZ_ShA_vm4Szc5S';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

