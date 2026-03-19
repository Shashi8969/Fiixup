import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesPage } from "./pages/ServicesPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ContactPage } from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import FAQPage from "./pages/FAQPage";

// Lazy loaded pages
const CityPage          = lazy(() => import("./pages/CityPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));

// Shared loading fallback
const Loader = () => (
  <div className="min-h-screen flex items-center justify-center text-gray-400">
    Loading...
  </div>
);

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [

      // ── Static pages ──────────────────────────────
      { index: true,          Component: HomePage    },
      { path: "about",        Component: AboutPage   },
      { path: "blog",         Component: BlogPage    },
      { path: "blog/:id",     Component: BlogPostPage },
      { path: "contact",      Component: ContactPage },
      { path: "faq",          Component: FAQPage     },

      // ── Services index + individual service pages ──
      { path: "services",     Component: ServicesPage },
      {
        path: "services/:serviceSlug",
        Component: () => (
          <Suspense fallback={<Loader />}>
            <ServiceDetailPage />
          </Suspense>
        ),
      },

      // ── City pages: /city/bengaluru ────────────────
      {
        path: "city/:cityName",
        Component: () => (
          <Suspense fallback={<Loader />}>
            <CityPage />
          </Suspense>
        ),
      },

      // ── City shorthand: /bengaluru /chennai etc. ───
      // MUST be last before * so it doesn't swallow named routes
      {
        path: ":cityName",
        Component: () => (
          <Suspense fallback={<Loader />}>
            <CityPage />
          </Suspense>
        ),
      },

      // ── 404 — always last ──────────────────────────
      { path: "*", Component: NotFoundPage },
      { path:"not-found", Component: NotFoundPage }
    
    ],
  },
]);
