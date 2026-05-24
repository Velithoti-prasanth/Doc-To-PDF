/**
 * Site footer with quick links, contact and social icons.
 */
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import Logo from '../ui/Logo.jsx';

const COL_PRODUCT = [
  { href: '#converter', label: 'Converter' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];
const COL_COMPANY = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
  { href: '#', label: 'Privacy' },
  { href: '#', label: 'Terms' },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-16 border-t border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl">
      <div className="container-page py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xs">
              Convert between Design Docs, PDF and DOC formats — fast, secure, and
              looking great on every device.
            </p>
            <div className="flex items-center gap-2">
              <a aria-label="GitHub" href="#" className="btn-ghost h-9 w-9 p-0">
                <Github className="h-4 w-4" />
              </a>
              <a aria-label="Twitter" href="#" className="btn-ghost h-9 w-9 p-0">
                <Twitter className="h-4 w-4" />
              </a>
              <a aria-label="LinkedIn" href="#" className="btn-ghost h-9 w-9 p-0">
                <Linkedin className="h-4 w-4" />
              </a>
              <a aria-label="Email" href="mailto:hello@docmorph.app" className="btn-ghost h-9 w-9 p-0">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {COL_PRODUCT.map((l) => (
                <li key={l.label}>
                  <a className="hover:text-slate-900 dark:hover:text-white" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {COL_COMPANY.map((l) => (
                <li key={l.label}>
                  <a className="hover:text-slate-900 dark:hover:text-white" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Stay in touch</h4>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Send us a note — we usually reply within a day.
            </p>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const email = new FormData(e.currentTarget).get('email');
                if (email) {
                  window.location.href = `mailto:hello@docmorph.app?subject=Hi&body=From%20${encodeURIComponent(email)}`;
                }
              }}
            >
              <input
                type="email"
                name="email"
                required
                placeholder="you@email.com"
                className="flex-1 min-w-0 rounded-xl border border-slate-200/70 dark:border-white/15 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm outline-none focus:border-brand-500"
              />
              <button type="submit" className="btn-primary px-3 py-2 text-sm">
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200/60 dark:border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} DocMorph. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Crafted with care · v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
