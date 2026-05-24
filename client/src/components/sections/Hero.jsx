/**
 * Hero section. Headline, subtitle, CTAs, and an animated illustration.
 */
import { motion } from 'framer-motion';
import { ArrowRight, FileText, FileType2, FileCode2, Sparkles } from 'lucide-react';
import Blobs from '../ui/Blobs.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="home" className="relative pt-12 sm:pt-20 lg:pt-28 pb-10 sm:pb-16 lg:pb-24">
      <Blobs />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-light dark:bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{ backgroundSize: '40px 40px' }}
      />
      <div className="container-page relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="chip text-brand-700 dark:text-brand-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI-enhanced conversions
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.05 }}
              className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]"
            >
              Convert{' '}
              <span className="bg-gradient-to-r from-brand-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                Design Docs, PDFs & DOCs
              </span>{' '}
              in a click.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.15 }}
              className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300"
            >
              Drag, drop, done. A premium conversion experience with real backend
              processing, end-to-end encryption in transit, and a polished UI built
              for every device.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.25 }}
              className="mt-7 flex flex-col sm:flex-row gap-3"
            >
              <a href="#converter" className="btn-primary text-base">
                Convert Now
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#features" className="btn-secondary text-base">
                Learn More
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
            >
              <span className="chip"><FileText className="h-3.5 w-3.5" /> PDF</span>
              <span className="chip"><FileType2 className="h-3.5 w-3.5" /> DOC / DOCX</span>
              <span className="chip"><FileCode2 className="h-3.5 w-3.5" /> Design Doc (.md)</span>
              <span className="text-slate-400">· Files stay private · Up to 25&nbsp;MB</span>
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <HeroArt />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand-400/30 via-violet-400/30 to-pink-400/30 blur-2xl" />
      <div className="relative glass-card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">docmorph.app</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'PDF', from: 'from-rose-400', to: 'to-orange-400' },
            { label: 'DOC', from: 'from-sky-400', to: 'to-indigo-500' },
            { label: 'MD', from: 'from-emerald-400', to: 'to-teal-500' },
          ].map((f, i) => (
            <motion.div
              key={f.label}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
              className={`relative rounded-2xl bg-gradient-to-br ${f.from} ${f.to} aspect-[3/4] shadow-soft flex items-end p-3 text-white font-semibold`}
            >
              <span className="absolute top-3 right-3 text-[10px] opacity-80">file</span>
              {f.label}
            </motion.div>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Converting…</span>
            <span className="font-medium">82%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
