import { createRoot } from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { App } from "./App";
import { HomePage } from "./Pages/HomePage";
import { DetailPage } from "./Pages/DetailPage";
import { StrictMode } from "react";

const rootRoute = createRootRoute({
  component: App,
});

const HomeRoute = createRoute({
  path: "/",
  component: HomePage,
  getParentRoute: () => rootRoute,
});

const DetailRoute = createRoute({
  path: "/detail",
  component: DetailPage,
  getParentRoute: () => rootRoute,
});

const routeTree = rootRoute.addChildren([HomeRoute, DetailRoute]);

const router = createRouter({ routeTree });

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
