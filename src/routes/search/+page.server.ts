import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, locals: { supabase, session } }) => {
  // Get search params from URL
  const keyword = url.searchParams.get('keyword') ?? '';

  // Support multi city and services (comma separated or repeated params)
  let city: string[] = [];
  let service: string[] = [];

  // Handle both repeated params and comma-separated values
  if (url.searchParams.has('city')) {
    const cityParams = url.searchParams.getAll('city').filter((c) => c !== 'all');
    city = cityParams.flatMap((c) => c.split(',').map((s) => s.trim()).filter(Boolean));
  }

  if (url.searchParams.has('service')) {
    const serviceParams = url.searchParams.getAll('service').filter((s) => s !== 'all');
    service = serviceParams.flatMap((s) => s.split(',').map((v) => v.trim()).filter(Boolean));
  }

  // Build Supabase query
  let query = supabase.from('muas').select('*');

  if (city.length > 0) {
    // Build OR ilike for each city
    const cityOr = city.map((c) => `city.ilike.%${c}%`).join(',');
    query = query.or(cityOr);
  }

  if (service.length > 0) {
    // Build OR contains for each service
    // Supabase Postgres: array column, so use contains for each service
    // But we want to match if any of the selected services are present
    // So we use or() with contains for each
    const serviceOr = service.map((s) => `services.cs.{${JSON.stringify([s]).slice(1, -1)}}`).join(',');
    query = query.or(serviceOr);
  }

  if (keyword) {
    query = query.or(`name.ilike.%${keyword}%,bio.ilike.%${keyword}%`);
  }

  const { data, error } = await query;

  return {
    results: data ?? [],
    error: error ? error.message : null,
    searched: Boolean(keyword || city.length > 0 || service.length > 0),
    keyword,
    city,
    service,
    session
  };
};
