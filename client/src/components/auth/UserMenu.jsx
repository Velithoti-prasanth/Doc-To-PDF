/**
 * UserMenu — replaces the Sign In / Get Started buttons when a user is
 * logged in. Shows their avatar with a dropdown for Sign Out.
 */
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext.jsx';

const initialsOf = (name) =>
  String(name || '')
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?';

export default function UserMenu() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  if (!user) return null;

  const firstName = user.name?.split(' ')[0] || 'You';

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/15 bg-white/70 dark:bg-white/10 backdrop-blur-md pl-1.5 pr-2 py-1.5 hover:bg-white dark:hover:bg-white/15 transition-colors"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 text-white text-xs font-bold">
          {initialsOf(user.name)}
        </span>
        <span className="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-100 max-w-[120px] truncate">
          {firstName}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            role="menu"
            className="absolute right-0 mt-2 w-60 glass-card p-2 z-50"
          >
            <div className="px-3 py-2 border-b border-slate-200/60 dark:border-white/10">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
            </div>
            <a
              href="#converter"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/10"
              role="menuitem"
            >
              <FileText className="h-4 w-4" /> Go to converter
            </a>
            <button
              type="button"
              onClick={() => {
                signOut();
                setOpen(false);
                toast.success('Signed out.');
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/10"
              role="menuitem"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
