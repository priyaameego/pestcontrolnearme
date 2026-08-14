import React from 'react';
import { createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from '@tanstack/react-router';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Locations from './pages/Locations';
import LocationDetail from './pages/LocationDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// Layout components
import Header from './components/Header';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';

// 1. Create a root route (Layout)
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Header />
      <Breadcrumbs />
      <Outlet />
      <Footer />
    </>
  ),
});

// 2. Create individual routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: Services,
});

const serviceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services/$id',
  component: ServiceDetail,
});

const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/locations',
  component: Locations,
});

const locationDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pest-control-in/$city',
  component: LocationDetail,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: About,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
});

// 3. Build the route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRoute,
  serviceDetailRoute,
  locationsRoute,
  locationDetailRoute,
  aboutRoute,
  contactRoute,
]);

// 4. Create the router
const router = createRouter({ routeTree });

export function App() {
  return <RouterProvider router={router} />;
}

export default App;
