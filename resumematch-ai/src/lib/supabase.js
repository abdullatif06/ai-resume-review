import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Anon Key is missing. Check your .env file.')
}

let supabase;
try {
  let validUrl = supabaseUrl;
  if (!validUrl || !validUrl.startsWith('http')) {
    validUrl = 'https://placeholder.supabase.co';
  }
  supabase = createClient(
    validUrl, 
    supabaseAnonKey || 'placeholder'
  );
} catch (error) {
  console.error('Failed to initialize Supabase client:', error);
  supabase = { auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }) } };
}

export { supabase };
