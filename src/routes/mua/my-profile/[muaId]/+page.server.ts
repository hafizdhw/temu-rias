import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';

interface Review {
  user: string;
  comment: string;
  rating: number;
}

export const load: PageServerLoad = async ({ params, locals: { supabase, session } }) => {
  const id = Number(params.muaId);

  if (isNaN(id)) {
    return {
      mua: null,
      error: 'ID tidak valid.',
      session
    };
  }

  // Fetch MUA profile by id
  const { data: mua, error: muaError } = await supabase
    .from('muas')
    .select('*')
    .eq('id', id)
    .single();

  if (muaError || !mua) {
    return {
      mua: null,
      error: 'Profil MUA tidak ditemukan.',
      session
    };
  }

  // Only allow editing if the session user is the owner
  const isOwner = session?.user?.id && mua.user_id === session.user.id;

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
    session,
    isOwner
  };
};

export const actions: Actions = {
  updateProfile: async ({ request, params, locals: { supabase, session } }) => {
    const id = Number(params.muaId);
    if (isNaN(id)) {
      return fail(400, { error: 'ID MUA tidak valid.' });
    }

    // Check ownership
    const { data: mua } = await supabase
      .from('muas')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!mua || mua.user_id !== session?.user?.id) {
      return fail(403, { error: 'Anda tidak diizinkan mengedit profil ini.' });
    }

    const data = await request.formData();
    const name = (data.get('name') ?? '').toString().trim();
    const city = (data.get('city') ?? '').toString().trim();
    const bio = (data.get('bio') ?? '').toString().trim();
    const whatsapp = (data.get('whatsapp') ?? '').toString().trim();

    const errors: Record<string, string> = {};
    if (!name) errors.name = 'Nama wajib diisi';
    if (!city) errors.city = 'Kota wajib diisi';

    if (Object.keys(errors).length > 0) {
      return fail(400, { errors });
    }

    const { error } = await supabase
      .from('muas')
      .update({ name, city, bio, whatsapp })
      .eq('id', id);

    if (error) {
      return fail(500, { error: 'Gagal memperbarui profil.' });
    }

    return { success: 'Profil berhasil diperbarui.' };
  },

  updateAbout: async ({ request, params, locals: { supabase, session } }) => {
    const id = Number(params.muaId);
    if (isNaN(id)) {
      return fail(400, { error: 'ID MUA tidak valid.' });
    }

    // Check ownership
    const { data: mua } = await supabase
      .from('muas')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!mua || mua.user_id !== session?.user?.id) {
      return fail(403, { error: 'Anda tidak diizinkan mengedit profil ini.' });
    }

    const data = await request.formData();
    const bio = (data.get('bio') ?? '').toString().trim();
    const availability = (data.get('availability') ?? '').toString().trim();
    const instagram = (data.get('instagram') ?? '').toString().trim();
    const tiktok = (data.get('tiktok') ?? '').toString().trim();
    const other_socials_raw = (data.get('other_socials') ?? '').toString().trim();

    let other_socials = null;
    try {
      other_socials = other_socials_raw ? JSON.parse(other_socials_raw) : null;
    } catch {
      return fail(400, { error: 'Format media sosial lain tidak valid.' });
    }

    const { error } = await supabase
      .from('muas')
      .update({ bio, availability, instagram, tiktok, other_socials })
      .eq('id', id);

    if (error) {
      return fail(500, { error: 'Gagal memperbarui informasi tentang.' });
    }

    return { success: 'Informasi tentang berhasil diperbarui.' };
  },

  updatePortfolio: async ({ request, params, locals: { supabase, session } }) => {
    const id = Number(params.muaId);
    if (isNaN(id)) {
      return fail(400, { error: 'ID MUA tidak valid.' });
    }

    // Check ownership
    const { data: mua } = await supabase
      .from('muas')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!mua || mua.user_id !== session?.user?.id) {
      return fail(403, { error: 'Anda tidak diizinkan mengedit profil ini.' });
    }

    const data = await request.formData();
    const portfolio_raw = data.getAll('portfolio');
    const portfolio = portfolio_raw.map((item) => item.toString());

    const { error } = await supabase
      .from('muas')
      .update({ portfolio })
      .eq('id', id);

    if (error) {
      return fail(500, { error: 'Gagal memperbarui portofolio.' });
    }

    return { success: 'Portofolio berhasil diperbarui.' };
  },

  updateServices: async ({ request, params, locals: { supabase, session } }) => {
    const id = Number(params.muaId);
    if (isNaN(id)) {
      return fail(400, { error: 'ID MUA tidak valid.' });
    }

    // Check ownership
    const { data: mua } = await supabase
      .from('muas')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!mua || mua.user_id !== session?.user?.id) {
      return fail(403, { error: 'Anda tidak diizinkan mengedit profil ini.' });
    }

    const data = await request.formData();
    const services_raw = data.getAll('services');
    const services = services_raw.map((item) => item.toString());
    const price_raw = (data.get('price') ?? '').toString().trim();
    const price = price_raw ? Number(price_raw) : null;
    const main_services_raw = data.getAll('main_services');
    const main_services = main_services_raw.map((item) => item.toString());
    const services_list_raw = (data.get('services_list') ?? '').toString().trim();

    let services_list = null;
    try {
      services_list = services_list_raw ? JSON.parse(services_list_raw) : null;
    } catch {
      return fail(400, { error: 'Format daftar layanan tidak valid.' });
    }

    const { error } = await supabase
      .from('muas')
      .update({ services, price, main_services, services_list })
      .eq('id', id);

    if (error) {
      return fail(500, { error: 'Gagal memperbarui layanan.' });
    }

    return { success: 'Layanan berhasil diperbarui.' };
  }
};
