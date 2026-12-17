import { isRouteErrorResponse, useRouteError } from 'react-router';
import { StatusPage } from '@/components/feedback';
import { ROUTES } from '@/config/routes';

/** Catches anything a page throws while rendering or loading. */
export function RouteErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage />;
  }

  console.error(error);
  return (
    <StatusPage
      title="Something went wrong"
      description="This page hit an unexpected error. Reload the page or head back to the dashboard."
      homeHref={ROUTES.DASHBOARD}
    />
  );
}

export function NotFoundPage() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="The page you're looking for doesn't exist or has moved."
      homeHref={ROUTES.DASHBOARD}
    />
  );
}
