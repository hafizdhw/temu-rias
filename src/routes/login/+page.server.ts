import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions = {
  default: async ({ request, locals: { supabase } }) => {
    const data = await request.formData();
    const email = (data.get('email') ?? '').toString().trim().toLowerCase();
    const password = (data.get('password') ?? '').toString();

    const errors: Record<string, string> = {};

    // Validation
    if (!email) {
      errors.email = 'Email wajib diisi';
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      errors.email = 'Format email tidak valid';
    }
    if (!password) {
      errors.password = 'Password wajib diisi';
    }

    if (Object.keys(errors).length > 0) {
      return fail(400, {
        errors,
        email
      });
    }

    // Attempt login with Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (authError || !authData?.session) {
      return fail(400, {
        error: 'Email atau password salah',
        email
      });
    }

    // Set session cookie (if needed, depending on your Supabase setup)
    // Example: cookies.set('sb-access-token', authData.session.access_token, { path: '/', httpOnly: true });

    // Optionally, fetch user info if needed
    // const { data: userData } = await supabase.from('users').select('*').eq('email', email).maybeSingle();

    // Redirect to dashboard or home after successful login
    redirect(303, '/');
  }
} satisfies Actions;
