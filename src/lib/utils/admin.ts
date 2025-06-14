import type { Session } from '@supabase/supabase-js';

const ADMIN_OWNER_IDS = [
    '4f5f1da0-b31a-415a-bdb9-254e20059180'
];

/**
 * Check if the current session user is an admin owner.
 * @param session - The current user session
 * @returns true if user is admin owner, false otherwise
 */
export function isAdminOwner(session: Session | null | undefined): boolean {
    console.log('SESSION',session)
    if (!session?.user?.id) return false;
    return ADMIN_OWNER_IDS.includes(session.user.id);
}
