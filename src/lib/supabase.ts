import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Do not throw at import time: API routes are evaluated during `next build`
// page-data collection, where env vars may legitimately be absent. When
// unconfigured, `supabase` is null and route handlers fail with a caught
// 500 instead of breaking the entire build/deploy.
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase env vars (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY) are not set — database-backed routes will return errors until configured.'
  )
}

export const supabase = (
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null
) as SupabaseClient

export function isSupabaseConfigured(): boolean {
  return supabase !== null
}

export default supabase
