import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { ContactPage } from './pages/ContactPage';
import { LUXURY_EASE } from './components/MotionPrimitives';

const PAGE_METADATA: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Pizza Vibes — Reload Feelings | Johar Town, Lahore',
    description:
      'Taste The Vibes. Love Every Slice. Freshly prepared pizzas, delicious burgers, crispy fries, and mouthwatering flavors at 300-A, R-Block, Johar Town, Lahore.',
  },
  '/about': {
    title: 'About Us | Pizza Vibes — Reload Feelings',
    description:
      'Learn about Pizza Vibes in Johar Town, Lahore — serving delicious pizzas, juicy burgers, crispy fries, and quality fast food.',
  },
  '/menu': {
    title: 'Our Official Menu | Pizza Vibes — Johar Town, Lahore',
    description:
      'Explore the complete Pizza Vibes menu: Pizzas in 4 sizes, Burgers, Wraps, Crisp Corner, Fries, and Sauces with official prices.',
  },
  '/contact': {
    title: 'Contact Us | Pizza Vibes — Johar Town, Lahore',
    description:
      'Visit Pizza Vibes at 300-A, R-Block, Johar Town, Lahore or call 0306-0680808, 0333-1663666, or 042-32311440.',
  },
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = PAGE_METADATA[pathname] ?? PAGE_METADATA['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: LUXURY_EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteEffects />
        <div className="flex min-h-screen flex-col bg-[#080817] text-white">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
