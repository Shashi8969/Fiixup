import { lazy, Suspense } from "react";
import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import NotFoundPage from "./pages/NotFoundPage";
const CityPage = lazy(() => import("./pages/CityPage"));


export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'services', Component: ServicesPage },
      { path: 'blog', Component: BlogPage },
      { path: 'blog/:id', Component: BlogPostPage },
      { path: 'contact', Component: ContactPage },
      { path: 'city/:cityName', Component: () => (
        <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
          <CityPage />
        </Suspense>
      ) },
      { path: ":cityName", Component: () => (
        <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
          <CityPage />
        </Suspense>
      ) }, // Handle /bangalore, /mumbai, etc. as city pages
      { path: '*', Component: NotFoundPage }, // Fallback to NotFoundPage for unknown routes
    ],
  },
]);
