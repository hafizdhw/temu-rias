import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions = {
  default: async ({ request, locals: { supabase } }) => {
    const data = await request.formData();
    const name = (data.get('name') ?? '').toString().trim();
    const ownerName = (data.get('ownerName') ?? '').toString().trim();
    const email = (data.get('email') ?? '').toString().trim().toLowerCase();
    const password = (data.get('password') ?? '').toString();
    const confirmPassword = (data.get('confirmPassword') ?? '').toString();
    const agree = data.get('agree');

    const errors: Record<string, string> = {};

    // Validation
    if (!ownerName) {
      errors.ownerName = 'Nama pemilik wajib diisi';
    }
    if (!name) {
      errors.name = 'Nama wajib diisi';
    }
    if (!email) {
      errors.email = 'Email wajib diisi';
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      errors.email = 'Format email tidak valid';
    }
    if (!password) {
      errors.password = 'Password wajib diisi';
    } else if (password.length < 8) {
      errors.password = 'Password minimal 8 karakter';
    }
    if (!confirmPassword) {
      errors.confirmPassword = 'Konfirmasi password wajib diisi';
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Password tidak sama';
    }
    if (!agree) {
      errors.agree = 'Anda harus menyetujui syarat & ketentuan';
    }

    const { error, data: userData } = await supabase.auth.signUp({ email, password });
    if (error) {
      console.error('Sign up error:', error);
      return fail(500, {
        error: 'Gagal mendaftar. Silakan coba lagi.',
        name,
        email
      });
    }

    if (Object.keys(errors).length > 0) {
      return fail(400, {
        errors,
        name,
        ownerName,
        email
      });
    }

    // Insert MUA profile using Supabase
    let muaId = null;
    try {
      // Insert MUA profile (minimal fields, can be updated later)
      const { data: muaInsertData, error: muaError } = await supabase.from('muas').insert([
        {
          user_id: userData.user?.id,
          name,
          owner_name: ownerName,
          city: '',
          services: [],
          portfolio: []
        }
      ]).select('id').single();

      if (muaError) {
        return fail(500, {
          error: 'Gagal membuat profil MUA. Silakan coba lagi.',
          name,
          ownerName,
          email
        });
      }
      muaId = muaInsertData.id;

    } catch (e) {
      console.error('Error inserting MUA profile:', e);
      return fail(500, {
        error: 'Gagal mendaftar. Silakan coba lagi.',
        name,
        ownerName,
        email
      });
    }
    if (muaId) {
      return redirect(303, `/mua/my-profile/${muaId}`);
    }
  }
} satisfies Actions;
