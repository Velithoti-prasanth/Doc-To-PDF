/**
 * Root layout — composes every page section in order.
 *
 * The top scroll-progress bar uses framer-motion's useScroll hook to give
 * a quick visual signal of how far through the page the user has scrolled.
 */
import { Toaster } from 'react-hot-toast';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import Converter from './components/sections/Converter.jsx';
import Features from './components/sections/Features.jsx';
import Stats from './components/sections/Stats.jsx';
import Testimonials from './components/sections/Testimonials.jsx';
import FAQ from './components/sections/FAQ.jsx';
import Pricing from './components/sections/Pricing.jsx';
import About from './components/sections/About.jsx';
import { useTheme } from './contexts/ThemeContext.jsx';

export default function App() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.4 });

  return (
    <div id="top" className="relative min-h-screen flex flex-col">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-500 via-indigo-500 to-violet-500"
      />

      <Navbar />

      <main className="flex-1">
        <Hero />
        <Converter />
        <Features />
        <Stats />
        <Pricing />
        <About />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '12px',
            padding: '12px 14px',
            fontSize: '14px',
            background: theme === 'dark' ? '#0f172a' : '#ffffff',
            color: theme === 'dark' ? '#f8fafc' : '#0f172a',
            border:
              theme === 'dark'
                ? '1px solid rgba(255,255,255,0.1)'
                : '1px solid rgba(15,23,42,0.08)',
            boxShadow: '0 10px 30px -10px rgba(15,23,42,0.25)',
          },
        }}
      />
    </div>
  );
}
