import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession, role }, cookies }) => {
  const { session } = await safeGetSession();
  return {
    session,
    role,
    cookies: cookies.getAll()
  };
};
