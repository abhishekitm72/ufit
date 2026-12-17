import { Navigate, Outlet, useLocation } from 'react-router';
import { FullPageSpinner } from '@/components/feedback';
import { ROUTES } from '@/config/routes';
import { AUTH_STATUS, useAuthStore } from '@/features/auth';

/**
 * Signed-in users only; with `roles`, only those roles.
 * Remembers where the user was heading so sign-in can return them there.
 */
export function ProtectedRoute({ roles }) {
  const status = useAuthStore((state) => state.status);
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  if (status === AUTH_STATUS.CHECKING) return <FullPageSpinner />;
  if (status !== AUTH_STATUS.AUTHENTICATED) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }
  if (roles && !roles.includes(user.role)) return <Navigate to={ROUTES.DASHBOARD} replace />;
  return <Outlet />;
}

/** Signed-out users only (sign-in, sign-up). */
export function GuestRoute() {
  const status = useAuthStore((state) => state.status);
  const location = useLocation();

  if (status === AUTH_STATUS.CHECKING) return <FullPageSpinner />;
  if (status === AUTH_STATUS.AUTHENTICATED) {
    const from = location.state?.from;
    return <Navigate to={from ? `${from.pathname}${from.search}` : ROUTES.DASHBOARD} replace />;
  }
  return <Outlet />;
}
