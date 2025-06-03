import type { PageServerLoad } from './$types';
import { supabase } from '$lib/server/database/db';

export const load: PageServerLoad = async ({ url }) => {
  // Get search params from URL
  const keyword = url.searchParams.get('keyword') ?? '';
  const city = url.searchParams.get('city') ?? '';
  const service = url.searchParams.get('service') ?? '';

  // Build Supabase query
  let query = supabase.from('muas').select('*');

  if (city) {
    query = query.ilike('city', city);
  }

  if (service) {
    query = query.contains('services', [service]);
  }

  if (keyword) {
    query = query.or(`name.ilike.%${keyword}%,bio.ilike.%${keyword}%`);
  }

  const { data, error } = await query;

  return {
    results: data ?? [],
    error: error ? error.message : null,
    searched: Boolean(keyword || city || service),
    keyword,
    city,
    service
  };
};
