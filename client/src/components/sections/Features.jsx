/**
 * Features grid — six benefit cards with icons and hover animations.
 */
import { motion } from 'framer-motion';
import {
  Zap, ShieldCheck, BrainCircuit, Target, FileBox, Smartphone,
} from 'lucide-react';
import Section from '../ui/Section.jsx';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast Conversion',
    desc: 'Optimized pipelines process most documents in under a few seconds.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Upload',
    desc: 'Files are processed on-the-fly and never persisted longer than needed.',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: BrainCircuit,
    title: 'AI Enhanced',
    desc: 'Smart text reflow and structure detection for clean, readable output.',
    color: 'from-fuchsia-400 to-violet-500',
  },
  {
    icon: Target,
    title: 'High Accuracy',
    desc: 'Headings, lists, and paragraphs are preserved across formats.',
    color: 'from-sky-400 to-indigo-500',
  },
  {
    icon: FileBox,
    title: 'Multi-format',
    desc: 'PDF, DOC, DOCX, Markdown and plain text — all in one place.',
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'Works Everywhere',
    desc: 'A polished experience on desktop, tablet and mobile.',
    color: 'from-cyan-400 to-blue-500',
  },
];

export default function Features() {
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Everything you'd want from a converter"
      subtitle="A modern, dependable toolkit for the formats your team actually uses."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card p-5 sm:p-6 group"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-soft transition-transform group-hover:scale-105`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
