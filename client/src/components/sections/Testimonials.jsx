/**
 * Testimonials. Static cards with profile, name, review and star rating.
 */
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from '../ui/Section.jsx';

const ITEMS = [
  {
    name: 'Aarav Sharma',
    role: 'Product Designer · Lumino',
    review:
      'DocMorph turned our markdown design docs into polished PDFs in seconds. Our handoffs to engineering have never been smoother.',
    rating: 5,
    color: '#6366f1',
  },
  {
    name: 'Priya Menon',
    role: 'Engineering Manager · Northwind',
    review:
      'The PDF → DOC conversion is shockingly clean. Headings, lists, paragraphs — all preserved.',
    rating: 5,
    color: '#ec4899',
  },
  {
    name: 'Daniel Okafor',
    role: 'Tech Lead · Helix',
    review:
      "Beautiful UI, real backend, no fluff. It's now the default tool in our docs workflow.",
    rating: 4,
    color: '#10b981',
  },
  {
    name: 'Sofia Romero',
    role: 'Product Manager · Forge',
    review:
      'I love that I can drag a Word file in and ship a PDF without leaving my browser.',
    rating: 5,
    color: '#f59e0b',
  },
];

function Avatar({ name, color }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <div
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white font-semibold shadow-soft"
      style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}
    >
      {initials}
    </div>
  );
}

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Loved by users"
      title="What people are saying"
      subtitle="Real teams use DocMorph to ship docs faster."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {ITEMS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="glass-card p-5 sm:p-6"
          >
            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-4 w-4 ${idx < t.rating ? 'fill-amber-400' : 'opacity-30'}`}
                />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              "{t.review}"
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Avatar name={t.name} color={t.color} />
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
