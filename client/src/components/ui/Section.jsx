/**
 * Reusable section wrapper that provides consistent vertical spacing and
 * a fade-in animation when scrolled into view.
 */
import { motion } from 'framer-motion';

export default function Section({ id, eyebrow, title, subtitle, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-20 lg:py-28 ${className}`}
    >
      <div className="container-page">
        {(eyebrow || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-10 sm:mb-14 max-w-2xl"
          >
            {eyebrow && (
              <span className="chip text-brand-700 dark:text-brand-200">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                {eyebrow}
              </span>
            )}
            {title && <h2 className="section-title mt-4">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
