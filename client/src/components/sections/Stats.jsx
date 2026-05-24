/**
 * Animated counters section.
 */
import Section from '../ui/Section.jsx';
import { useCountUp } from '../../hooks/useCountUp.js';

const STATS = [
  { label: 'Total conversions', target: 184230, suffix: '+' },
  { label: 'Active users', target: 24500, suffix: '+' },
  { label: 'Files processed', target: 312000, suffix: '+' },
  { label: 'Success rate', target: 99, suffix: '%' },
];

function StatCard({ stat }) {
  const { value, ref } = useCountUp(stat.target);
  return (
    <div ref={ref} className="glass-card p-6 text-center">
      <p className="text-3xl sm:text-4xl font-extrabold tabular-nums bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">
        {value.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <Section
      id="stats"
      eyebrow="By the numbers"
      title="Trusted by teams shipping every day"
      subtitle="Real metrics from the conversions our users run."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>
    </Section>
  );
}
