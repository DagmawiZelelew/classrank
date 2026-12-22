import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// null until .env.local is filled in, so the landing page still runs without it.
export const supabase = url && key ? createClient(url, key) : null
