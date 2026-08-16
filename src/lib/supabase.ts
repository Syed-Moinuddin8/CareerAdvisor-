import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || 
  process.env.VITE_SUPABASE_URL || 
  "https://donfcuslndgtjjwvjsfh.supabase.co";

const supabaseAnonKey = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) || 
  process.env.VITE_SUPABASE_ANON_KEY || 
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvbmZjdXNsbmRndGpqd3Zqc2ZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY4NzE4NzIsImV4cCI6MjEwMjQ0Nzg3Mn0.8Y-u5h7ZXgS0YmTwMwoSvdkh7wppmCT22M8uUNiYpOs";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey);
};
