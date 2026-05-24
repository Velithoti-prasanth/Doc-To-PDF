/**
 * AuthModal — modal dialog with Sign In / Sign Up tabs.
 *
 * Controlled component: parent owns `open` and `initialMode`. Closes on
 * backdrop click, Esc key, or after a successful auth action.
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mail, Lock, User as UserIcon, Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext.jsx';

export default function AuthModal({ open, onClose, initialMode = 'signin' }) {
  const [mode, setMode] = useState(initialMode);

  // Reset to the requested mode whenever the modal is re-opened.
  useEffect(() => {
    if (open) setMode(initialMode);
  }, [open, initialMode]);

  // Close on Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-md glass-card p-6 sm:p-7 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 btn-ghost h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 id="auth-title" className="text-2xl font-bold tracking-tight">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {mode === 'signin'
                ? 'Sign in to keep a history of your conversions.'
                : 'It only takes a moment — no email verification needed.'}
            </p>

            {/* Tabs */}
            <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 dark:bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  mode === 'signin'
                    ? 'bg-white dark:bg-white/15 shadow-soft'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  mode === 'signup'
                    ? 'bg-white dark:bg-white/15 shadow-soft'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="mt-5">
              {mode === 'signin' ? (
                <SignInForm onClose={onClose} switchToSignUp={() => setMode('signup')} />
              ) : (
                <SignUpForm onClose={onClose} switchToSignIn={() => setMode('signin')} />
              )}
            </div>

            <p className="mt-5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Accounts are stored only in your browser's local storage on this device.
              DocMorph has no backend — your data never leaves this computer.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

// ---------------- Forms ----------------

function FieldShell({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      {children}
    </div>
  );
}

const inputClass =
  'w-full rounded-xl border border-slate-200/70 dark:border-white/15 bg-white/70 dark:bg-white/5 pl-9 pr-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 transition';

function PasswordField({ value, onChange, placeholder = 'Password', autoComplete = 'current-password' }) {
  const [shown, setShown] = useState(false);
  return (
    <FieldShell icon={Lock}>
      <input
        type={shown ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputClass} pr-10`}
      />
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        aria-label={shown ? 'Hide password' : 'Show password'}
        className="absolute right-2 top-1/2 -translate-y-1/2 btn-ghost h-7 w-7 p-0"
      >
        {shown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </FieldShell>
  );
}

function SignInForm({ onClose, switchToSignUp }) {
  const { signIn, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const session = await signIn({ email, password });
      toast.success(`Welcome back, ${session.name.split(' ')[0]}!`);
      onClose?.();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <FieldShell icon={Mail}>
        <input
          ref={firstFieldRef}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </FieldShell>

      <PasswordField value={password} onChange={setPassword} />

      {error && (
        <p className="text-sm text-red-600 dark:text-red-300 bg-red-50/70 dark:bg-red-500/10 border border-red-200/70 dark:border-red-500/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
          </>
        ) : (
          <>
            <LogIn className="h-4 w-4" /> Sign In
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-600 dark:text-slate-300">
        New here?{' '}
        <button
          type="button"
          onClick={switchToSignUp}
          className="font-semibold text-brand-600 dark:text-brand-300 hover:underline"
        >
          Create an account
        </button>
      </p>
    </form>
  );
}

function SignUpForm({ onClose, switchToSignIn }) {
  const { signUp, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const session = await signUp({ name, email, password });
      toast.success(`Welcome, ${session.name.split(' ')[0]}!`);
      onClose?.();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <FieldShell icon={UserIcon}>
        <input
          ref={firstFieldRef}
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={inputClass}
        />
      </FieldShell>

      <FieldShell icon={Mail}>
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </FieldShell>

      <PasswordField
        value={password}
        onChange={setPassword}
        placeholder="At least 6 characters"
        autoComplete="new-password"
      />

      {error && (
        <p className="text-sm text-red-600 dark:text-red-300 bg-red-50/70 dark:bg-red-500/10 border border-red-200/70 dark:border-red-500/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Creating account…
          </>
        ) : (
          <>
            <UserPlus className="h-4 w-4" /> Create Account
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-600 dark:text-slate-300">
        Already have an account?{' '}
        <button
          type="button"
          onClick={switchToSignIn}
          className="font-semibold text-brand-600 dark:text-brand-300 hover:underline"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
