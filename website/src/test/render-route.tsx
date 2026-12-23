import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { render } from "vitest-browser-react";
import { blogSearchSchema } from "#/lib/search";

export async function renderWithRouter(ui: ReactNode, location = "/") {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        {ui}
        <Outlet />
      </>
    ),
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => null,
  });
  const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: () => null,
  });
  const blogRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/blog",
    validateSearch: blogSearchSchema,
    component: () => null,
  });
  const postRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/blog/$slug",
    component: () => null,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, aboutRoute, blogRoute, postRoute]),
    history: createMemoryHistory({ initialEntries: [location] }),
  });

  await router.load();
  return render(<RouterProvider router={router} />);
}
