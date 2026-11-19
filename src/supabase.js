import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

// null when the keys are not set yet: the public site then shows its built-in
// sample content and the members' area explains what is missing.
export const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { flowType: 'implicit', persistSession: true, detectSessionInUrl: true },
  })
  : null;

export const IMAGES_BUCKET = 'images';
