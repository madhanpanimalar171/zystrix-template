import { Suspense, lazy } from 'react';
import Header from '../components/layout/Header';
import LoadingScreen from '../components/layout/LoadingScreen';
import Hero from '../components/sections/Hero';
import CookieBanner from '../components/layout/CookieBanner';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

// Below-the-fold sections: split into their own chunks so the initial
// bundle only has to ship what's needed for the first paint (Hero + chrome).
const About = lazy(() => import('../components/sections/About'));
const Services = lazy(() => import('../components/sections/Services'));
const ProductsSuite = lazy(() => import('../components/sections/ProductsSuite'));
const Features = lazy(() => import('../components/sections/Features'));
const ProcessSection = lazy(() => import('../components/sections/ProcessSection'));
const Portfolio = lazy(() => import('../components/sections/Portfolio'));
const Team = lazy(() => import('../components/sections/Team'));
const Statistics = lazy(() => import('../components/sections/Statistics'));
const Testimonials = lazy(() => import('../components/sections/Testimonials'));
const Pricing = lazy(() => import('../components/sections/Pricing'));
const FAQ = lazy(() => import('../components/sections/FAQ'));
const Blog = lazy(() => import('../components/sections/Blog'));
const Newsletter = lazy(() => import('../components/sections/Newsletter'));
const Contact = lazy(() => import('../components/sections/Contact'));
const Footer = lazy(() => import('../components/layout/Footer'));

export default function HomePage() {
  // Initialize Lenis smooth scroll
  useSmoothScroll();

  return (
    <div className="relative bg-bg-primary text-text-primary overflow-hidden min-h-screen">
      <LoadingScreen />
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<div className="bg-bg-primary" style={{ minHeight: '50vh' }} />}>
          <About />
          <Services />
          <ProductsSuite />
          <Features />
          <ProcessSection />
          <Portfolio />
          <Team />
          <Statistics />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Blog />
          <Newsletter />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={<div className="bg-bg-primary" style={{ minHeight: '20vh' }} />}>
        <Footer />
      </Suspense>
      <CookieBanner />
      <WhatsAppButton />
    </div>
  );
}
