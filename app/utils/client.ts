import { createClient } from '@supabase/supabase-js'

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined;
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string | undefined;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
	// Only warn on the client to avoid noisy server logs
	if (typeof window !== 'undefined') {
		// eslint-disable-next-line no-console
		console.warn('[supabase] NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set. Supabase requests will likely fail.');
	}
}

// Create a single supabase client for interacting with your database
export const supabase = createClient(SUPABASE_URL ?? '', SUPABASE_ANON_KEY ?? '');