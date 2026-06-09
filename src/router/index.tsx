import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import PageLayout from '@/components/templates/PageLayout';

const HomePage = lazy(() => import('@/pages/Home'));
const BikesPage = lazy(() => import('@/pages/Bikes'));
const BikeDetailPage = lazy(() => import('@/pages/BikeDetail'));
const ComparePage = lazy(() => import('@/pages/Compare'));
const PricingPage = lazy(() => import('@/pages/Pricing'));
const ReviewsPage = lazy(() => import('@/pages/Reviews'));
const ChargingStationsPage = lazy(() => import('@/pages/ChargingStations'));
const AboutPage = lazy(() => import('@/pages/About'));
const ContactPage = lazy(() => import('@/pages/Contact'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-neutral-400 text-sm">Loading…</p>
      </div>
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      { index: true, element: withSuspense(HomePage) },
      { path: 'bikes', element: withSuspense(BikesPage) },
      { path: 'bikes/:slug', element: withSuspense(BikeDetailPage) },
      { path: 'compare', element: withSuspense(ComparePage) },
      { path: 'pricing', element: withSuspense(PricingPage) },
      { path: 'reviews', element: withSuspense(ReviewsPage) },
      { path: 'charging-stations', element: withSuspense(ChargingStationsPage) },
      { path: 'about', element: withSuspense(AboutPage) },
      { path: 'contact', element: withSuspense(ContactPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);
