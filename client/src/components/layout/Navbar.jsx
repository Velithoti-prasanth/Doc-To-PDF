/**
 * Sticky navigation bar with mobile hamburger menu and auth controls.
 *
 * When the user is signed out, shows Sign In + Get Started buttons.
 * When signed in, swaps them for a UserMenu (avatar dropdown).
 */
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, LogIn } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from '../ui/Logo.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import AuthModal from '../auth/AuthModal.jsx';
import UserMenu from '../auth/UserMenu.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setOpen(false); // also close mobile menu if open
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl bg-white/70 dark:bg-slate-950/60 border-b border-slate-200/60 dark:border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container-page flex h-16 sm:h-20 items-center justify-between">
          <Logo />

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="btn-ghost text-sm text-slate-700 dark:text-slate-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuth('signin')}
                  className="hidden sm:inline-flex btn-ghost text-sm text-slate-700 dark:text-slate-200"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => openAuth('signup')}
                  className="hidden sm:inline-flex btn-primary text-sm px-4 py-2.5"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
            <ThemeToggle />

            {/* Hamburger */}
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 dark:border-white/15 bg-white/70 dark:bg-white/10 backdrop-blur-md"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-slate-200/60 dark:border-white/10 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl"
            >
              <div className="container-page py-4 flex flex-col gap-1">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-3 py-3 rounded-xl text-base font-medium hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                ))}
                {!isAuthenticated && (
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => openAuth('signin')}
                      className="btn-secondary w-full sm:flex-1"
                    >
                      <LogIn className="h-4 w-4" />
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup')}
                      className="btn-primary w-full sm:flex-1"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
      />
    </>
  );
}
