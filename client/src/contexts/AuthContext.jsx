/**
 * AuthContext — frontend-only authentication.
 *
 * Since DocMorph has no backend, accounts live entirely in the browser's
 * localStorage. Passwords are stored as a SHA-256 hash + per-account salt
 * so they aren't kept in plaintext. This is *not* a substitute for real
 * server-side auth — it's a friendly local-only demo flow that lets the
 * UI show a personalized state.
 *
 * Exposes:
 *   user                 currently signed-in user, or null
 *   signUp({name,email,password})
 *   signIn({email,password})
 *   signOut()
 *   isAuthenticated      boolean shortcut
 */
import {
  createContext, useContext, useEffect, useMemo, useState, useCallback,
} from 'react';

const USERS_KEY = 'doc-converter:users';
const SESSION_KEY = 'doc-converter:session';

// ---------- crypto helpers (browser SubtleCrypto) ----------

const enc = new TextEncoder();

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function randomSalt(bytes = 16) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const hashPassword = (password, salt) => sha256Hex(`${salt}:${password}`);

// ---------- storage helpers ----------

const safeRead = (key) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const safeWrite = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
};

const safeRemove = (key) => {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
};

const loadUsers = () => safeRead(USERS_KEY) || {};
const saveUsers = (users) => safeWrite(USERS_KEY, users);

// ---------- validation ----------

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const validatePassword = (password) =>
  String(password || '').length >= 6;

// ---------- context ----------

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => safeRead(SESSION_KEY));
  const [loading, setLoading] = useState(false);

  // Keep session in storage if it changes
  useEffect(() => {
    if (user) safeWrite(SESSION_KEY, user);
    else safeRemove(SESSION_KEY);
  }, [user]);

  const signUp = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    try {
      const trimmedName = String(name || '').trim();
      const trimmedEmail = String(email || '').trim().toLowerCase();
      if (trimmedName.length < 2) throw new Error('Please enter your name.');
      if (!validateEmail(trimmedEmail)) throw new Error('Please enter a valid email address.');
      if (!validatePassword(password)) throw new Error('Password must be at least 6 characters.');

      const users = loadUsers();
      if (users[trimmedEmail]) {
        throw new Error('An account with this email already exists. Try signing in instead.');
      }
      const salt = randomSalt();
      const passwordHash = await hashPassword(password, salt);
      const record = {
        name: trimmedName,
        email: trimmedEmail,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      };
      users[trimmedEmail] = record;
      saveUsers(users);

      const session = { name: record.name, email: record.email, createdAt: record.createdAt };
      setUser(session);
      return session;
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    setLoading(true);
    try {
      const trimmedEmail = String(email || '').trim().toLowerCase();
      if (!validateEmail(trimmedEmail)) throw new Error('Please enter a valid email address.');
      if (!password) throw new Error('Please enter your password.');

      const users = loadUsers();
      const record = users[trimmedEmail];
      if (!record) throw new Error('No account found for that email. Try signing up first.');

      const candidate = await hashPassword(password, record.salt);
      if (candidate !== record.passwordHash) throw new Error('Incorrect password.');

      const session = { name: record.name, email: record.email, createdAt: record.createdAt };
      setUser(session);
      return session;
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      loading,
      signIn,
      signUp,
      signOut,
    }),
    [user, loading, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
