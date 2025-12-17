import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Helper function to handle Supabase errors
export function handleSupabaseError(error: any) {
  console.error('🔥 Supabase error details:', {
    message: error.message,
    details: error.details,
    hint: error.hint,
    code: error.code,
    fullError: error
  });
  
  // Provide more helpful error messages
  if (error.code === 'PGRST116') {
    throw new Error('Database query returned no results. The record may not exist.');
  }
  
  if (error.code === 'PGRST204') {
    throw new Error('Database query returned multiple results when expecting one.');
  }
  
  if (error.message?.includes('RLS')) {
    throw new Error('Database access denied. Row Level Security may be blocking the operation.');
  }
  
  throw new Error(error.message || 'Database operation failed');
}