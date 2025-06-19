import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';
import type { Database } from '$lib/server/database/schema';

type Review = Database['public']['Tables']['mua_reviews']['Row'];

export const load: PageServerLoad = async ({ params, locals: { supabase, session, role } }) => {
  const id = Number(params.id);

  if (isNaN(id)) {
    return {
      mua: null,
      error: 'ID tidak valid.',
      session,
      role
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
      session,
      role
    };
  }

  // Fetch reviews for this MUA
  const { data: reviews } = await supabase
    .from('mua_reviews')
    .select('*')
    .eq('mua_id', id)
    .order('created_at', { ascending: false });

  const reviewList: Review[] = (reviews as Review[] | null) ?? [];

  return {
    mua: {
      ...mua,
      reviewList
    },
    error: null,
    session,
    role
  };
};

export const actions: Actions = {
  review: async ({ request, params, locals: { supabase, session, role } }) => {
    if (role !== 'user') {
      return {
        status: 401,
        error: 'Anda harus login sebagai user untuk memberikan ulasan.'
      };
    }

    const id = Number(params.id);

    if (!session?.user) {
      return {
        status: 401,
        error: 'Anda harus login untuk memberikan ulasan.'
      };
    }

    const data = await request.formData();
    const rating = Number(data.get('rating'));
    const comment = (data.get('comment') ?? '').toString().trim();

    const errors: Record<string, string> = {};
    if (isNaN(rating) || rating < 1 || rating > 5) {
      errors.rating = 'Rating harus antara 1 sampai 5';
    }
    if (!comment) {
      errors.comment = 'Komentar wajib diisi';
    }

    if (Object.keys(errors).length > 0) {
      return {
        status: 400,
        errors
      };
    }

    // Insert review into mua_reviews table
    const { error } = await supabase.from('mua_reviews').insert([
      {
        mua_id: id,
        user_id: session.user.id,
        rating,
        comment
      }
    ]);

    if (error) {
      return {
        status: 500,
        error: 'Gagal menambahkan ulasan. Silakan coba lagi.'
      };
    }

    return {
      status: 200,
      success: true
    };
  }
};
