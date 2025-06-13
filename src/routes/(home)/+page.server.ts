import type { PageServerLoad } from '../$types';

// SSR data fetching for featured MUAs
export const load: PageServerLoad = async ({ locals: { supabase, session } }) => {
  // Fetch 6 featured MUAs, ordered by rating desc, fallback to id desc
  const { data, error } = await supabase
    .from('muas')
    .select('*')
    .order('overall_rating', { ascending: false })
    .order('id', { ascending: false })
    .limit(4);

  if (error) {
    return { featuredMUAs: [], session };
  }

  // Optionally, you can add a placeholder avatar field for UI
  const featuredMUAs = (data ?? []).map((mua) => ({
    ...mua,
    avatar: '/placeholder-avatar.png'
  }));

  return {
    featuredMUAs,
    session
  };
};
