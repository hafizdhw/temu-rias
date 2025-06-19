import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request, locals: { supabase } }) => {
    const data = await request.formData();
    const email = (data.get('email') ?? '').toString().trim().toLowerCase();
    const password = (data.get('password') ?? '').toString();
    const first_name = (data.get('first_name') ?? '').toString().trim();
    const last_name = (data.get('last_name') ?? '').toString().trim();
    const phone = (data.get('phone') ?? '').toString().trim();

    const errors: Record<string, string> = {};
    if (!first_name) errors.first_name = 'Nama depan wajib diisi';
    if (!last_name) errors.last_name = 'Nama belakang wajib diisi';
    if (!email) {
      errors.email = 'Email wajib diisi';
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      errors.email = 'Format email tidak valid';
    }
    if (!password) errors.password = 'Password wajib diisi';
    if (!phone) errors.phone = 'Telepon wajib diisi';

    if (Object.keys(errors).length > 0) {
      return fail(400, { errors, first_name, last_name, email, phone });
    }

    // Sign up via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password
    });

    if (authError || !authData.user) {
      return fail(400, { error: authError?.message ?? 'Gagal mendaftar', email });
    }

    // Insert client profile
    const { error: profileError } = await supabase
      .from('client_profiles')
      .insert({
        user_id: authData.user.id,
        first_name,
        last_name,
        phone
      });

    if (profileError) {
      console.error(profileError);
      return fail(500, { error: 'Gagal membuat profil client' });
    }

    // Redirect to home or login
    throw redirect(303, '/');
  }
};
