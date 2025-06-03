import type { PageServerLoad } from './$types';
import { supabase } from '$lib/server/database/db';
import type { Database } from '$lib/server/database/schema';

type Mua = Database['public']['Tables']['muas']['Row'];
type MuaReview = Pick<
  Database['public']['Tables']['mua_reviews']['Row'],
  'user_name' | 'comment' | 'rating'
>;

interface Review {
  user: string;
  comment: string;
  rating: number;
}

interface MuaWithReviews extends Mua {
  reviewList: Review[];
}

interface LoadResult {
  mua: MuaWithReviews | null;
  error: string | null;
}

export const load: PageServerLoad = async ({ params }): Promise<LoadResult> => {
  const id = Number(params.id);

  if (isNaN(id)) {
    return {
      mua: null,
      error: 'ID tidak valid.'
    };
  }

  // Fetch MUA detail
  const { data: mua, error: muaError } = await supabase
    .from('muas')
    .select('*')
    .eq('id', id)
    .single<Mua>();

  if (muaError || !mua) {
    return {
      mua: null,
      error: 'MUA tidak ditemukan.'
    };
  }

  // Fetch reviews for this MUA
  const { data: reviews, error: reviewError } = await supabase
    .from('mua_reviews')
    .select('user_name, comment, rating')
    .eq('mua_id', id)
    .order('created_at', { ascending: false });

  const reviewList: Review[] =
    (reviews as MuaReview[] | null)?.map((r) => ({
      user: r.user_name,
      comment: r.comment,
      rating: r.rating
    })) ?? [];

  return {
    mua: {
      ...mua,
      reviewList
    },
    error: null
  };
};
