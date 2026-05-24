/**
 * Lightweight pricing section — three tiers.
 */
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from '../ui/Section.jsx';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    cadence: 'forever',
    features: ['25 MB per file', '10 conversions / day', 'All four conversion paths'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9',
    cadence: '/month',
    features: ['100 MB per file', 'Unlimited conversions', 'Priority processing', 'Email support'],
    cta: 'Go Pro',
    highlight: true,
  },
  {
    name: 'Team',
    price: '$29',
    cadence: '/month',
    features: ['5 seats included', 'Shared history & links', 'SSO (coming soon)', 'Dedicated support'],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Simple, predictable pricing"
      subtitle="Start free. Upgrade only when you need more."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {PLANS.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className={`relative glass-card p-6 sm:p-7 ${
              p.highlight
                ? 'ring-2 ring-brand-500/60 shadow-glass'
                : ''
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-6 chip bg-brand-500 text-white border-brand-500">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">{p.cadence}</span>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#converter"
              className={p.highlight ? 'btn-primary mt-6 w-full text-sm' : 'btn-secondary mt-6 w-full text-sm'}
            >
              {p.cta}
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
