import type { PageServerLoad } from './$types';

interface Review {
  user: string;
  comment: string;
  rating: number;
}

export const load: PageServerLoad = async ({ params, locals: { supabase, session } }) => {
  const id = Number(params.id);

  if (isNaN(id)) {
    return {
      mua: null,
      error: 'ID tidak valid.',
      session
    };
  }

  // Fetch MUA detail
  const { data: mua, error: muaError } = await supabase
    .from('muas')
    .select('*')
    .eq('id', id)
    .single();

  if (muaError || !mua) {
    return {
      mua: null,
      error: 'MUA tidak ditemukan.',
      session
    };
  }

  // Fetch reviews for this MUA
  const { data: reviews } = await supabase
    .from('mua_reviews')
    .select(
      `
      user:user_name,
      comment,
      rating
    `
    )
    .eq('mua_id', id)
    .order('created_at', { ascending: false });

  const reviewList: Review[] = (reviews as Review[] | null) ?? [];

  return {
    mua: {
      ...mua,
      reviewList
    },
    error: null,
    session
  };
};
