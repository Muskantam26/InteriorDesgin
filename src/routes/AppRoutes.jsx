import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

const Home = lazy(() => import('../pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('../pages/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('../pages/Services').then((m) => ({ default: m.Services })));
const ServiceDetails = lazy(() => import('../pages/ServiceDetails').then((m) => ({ default: m.ServiceDetails })));
const Team = lazy(() => import('../pages/Team').then((m) => ({ default: m.Team })));
const Blog = lazy(() => import('../pages/Blog').then((m) => ({ default: m.Blog })));
const BlogDetails = lazy(() => import('../pages/BlogDetails').then((m) => ({ default: m.BlogDetails })));
const Pricing = lazy(() => import('../pages/Pricing').then((m) => ({ default: m.Pricing })));
const FAQ = lazy(() => import('../pages/FAQ').then((m) => ({ default: m.FAQ })));
const Contact = lazy(() => import('../pages/Contact').then((m) => ({ default: m.Contact })));
const Error404 = lazy(() => import('../pages/Error404').then((m) => ({ default: m.Error404 })));

const PageLoaderFallback = () => (
  <div className="min-h-screen bg-[#241812] flex items-center justify-center">
    <div className="w-12 h-12 border-2 border-[#805231] border-t-transparent rounded-full animate-spin" />
  </div>
);

export const AppRoutes = () => {
  const location = useLocation();

  return (
    <Suspense fallback={<PageLoaderFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetails />} />
          <Route path="/team" element={<Team />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};
