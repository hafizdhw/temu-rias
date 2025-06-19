import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import { isAdminOwner } from '$lib/utils/admin';

export async function load({ locals, url }: RequestEvent) {
  const { supabase, session, role } = locals;

  if (!session) {
    throw redirect(303, '/login');
  }

  let mua;

  if (role === 'admin') {
    // If admin owner, get any 1 MUA (the first one found)
    const { data, error } = await supabase.from('muas').select('id').limit(1).single();

    if (error || !data) {
      throw redirect(303, '/mua/register');
    }
    mua = data;
  } else {
    // Fetch MUA profile for current user
    const { data, error } = await supabase
      .from('muas')
      .select('id')
      .eq('user_id', session.user.id)
      .single();

    if (error || !data) {
      throw redirect(303, '/mua/register');
    }
    mua = data;
  }

  // Redirect to the MUA profile page with the found muaId
  throw redirect(303, `/mua/my-profile/${mua.id}`);
}
