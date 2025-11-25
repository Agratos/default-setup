import appRoutes from "./app-routes";
import publicRoutes from "./public-routes";

const routes = [...publicRoutes, ...appRoutes];

export default routes;
