import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { CONTACT_SOURCE_KEY, contactSource } from "./lib/contact";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  router.subscribe("onBeforeNavigate", ({ fromLocation, toLocation }) => {
    if (typeof window !== "undefined" && toLocation.pathname === "/contacto" && fromLocation?.pathname !== "/contacto") {
      try { sessionStorage.setItem(CONTACT_SOURCE_KEY, contactSource(fromLocation?.pathname)); } catch { /* Storage is optional. */ }
    }
  });
  return router;
};
