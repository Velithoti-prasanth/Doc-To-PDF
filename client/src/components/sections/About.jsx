/**
 * Short about / call-out block.
 */
import { Heart } from 'lucide-react';
import Section from '../ui/Section.jsx';

export default function About() {
  return (
    <Section id="about" className="!py-12 sm:!py-16">
      <div className="glass-card p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <span className="chip text-brand-700 dark:text-brand-200">
            <Heart className="h-3.5 w-3.5 text-pink-500" /> About DocMorph
          </span>
          <h2 className="section-title mt-3">Built for fast, modern teams.</h2>
          <p className="section-subtitle">
            DocMorph started as an internal tool to convert design docs into polished
            handoffs. Today it powers thousands of conversions a day — from product
            briefs to engineering specs.
          </p>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
          {[
            { v: '2023', l: 'Founded' },
            { v: '12+', l: 'Formats' },
            { v: '99%', l: 'Uptime' },
            { v: '4.9/5', l: 'Average rating' },
          ].map((s) => (
            <div key={s.l} className="glass-card p-4 text-center">
              <p className="text-2xl font-extrabold">{s.v}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
