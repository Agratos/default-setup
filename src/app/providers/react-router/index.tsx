import { RouterProvider } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";

import routes from "./routes";

const router = createBrowserRouter(routes);

export default function RouterProviderWrapper() {
  return <RouterProvider router={router} />;
}
