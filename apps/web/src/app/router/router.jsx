import { createBrowserRouter } from 'react-router';
import { ROLES } from '@ufit/shared/constants';
import { FullPageSpinner } from '@/components/feedback';
import { ROUTES } from '@/config/routes';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { GuestRoute, ProtectedRoute } from './guards';
import { NotFoundPage, RouteErrorPage } from './RouteErrorPage';

/** Each page is its own chunk, downloaded the first time it is visited. */
const page = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorPage />,
    hydrateFallbackElement: <FullPageSpinner />,
    children: [
      {
        element: <GuestRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { path: ROUTES.LOGIN, lazy: page(() => import('@/features/auth/pages/LoginPage')) },
              {
                path: ROUTES.REGISTER,
                lazy: page(() => import('@/features/auth/pages/RegisterPage')),
              },
            ],
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                index: true,
                lazy: page(() => import('@/features/dashboard/pages/DashboardPage')),
              },
              {
                element: <ProtectedRoute roles={[ROLES.COACH]} />,
                children: [
                  {
                    path: ROUTES.EXERCISES,
                    lazy: page(() => import('@/features/exercises/pages/ExercisesPage')),
                  },
                ],
              },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
