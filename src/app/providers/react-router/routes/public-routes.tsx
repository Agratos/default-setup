import { routes } from "@/shared/config/routes";

import LoginPage from "@/pages/login";

import PublicRoute from "../public-route";

const routeElements = {
  login: (
    <PublicRoute>
      <LoginPage />
    </PublicRoute>
  ),
  notAllowed: <>not-allowed</>,
  notFound: <>not-found</>,
} as const;

const publicRoutes = (
  Object.keys(routeElements) as (keyof typeof routeElements)[]
).map((key) => ({
  path: routes[key].path,
  element: routeElements[key],
}));

export default publicRoutes;
