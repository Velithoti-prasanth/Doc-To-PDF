/**
 * Frequently asked questions — animated accordion.
 */
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../ui/Section.jsx';

const FAQ_ITEMS = [
  {
    q: 'Which file formats are supported?',
    a: 'PDF, DOC, DOCX, and design documents authored as Markdown (.md / .markdown) or plain text (.txt). The four conversion paths are PDF→DOC, DOC→PDF, Design Doc→PDF and Design Doc→DOC.',
  },
  {
    q: 'How long does a conversion take?',
    a: "Most files convert in under a few seconds. Very large documents take a little longer — the progress bar shows real upload progress and a converting state while the server does its work.",
  },
  {
    q: 'Is my file private and secure?',
    a: 'Uploads are processed on the server and the source file is deleted as soon as the conversion finishes. Converted files are served from a non-indexed download URL.',
  },
  {
    q: 'Are there any file size limits?',
    a: 'The default cap is 25 MB per file, configurable via the MAX_FILE_SIZE_MB environment variable on the server.',
  },
  {
    q: 'Do I need to sign up to use it?',
    a: 'No — the converter works without signup. A free account just lets you keep a history of your conversions for later.',
  },
];

function Item({ item, isOpen, onToggle }) {
  return (
    <div className="glass-card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 p-5 text-left"
      >
        <span className="font-semibold text-slate-900 dark:text-white">{item.q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="px-5"
          >
            <p className="pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions"
      subtitle="Got more questions? We're a quick email away."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {FAQ_ITEMS.map((item, idx) => (
          <Item
            key={item.q}
            item={item}
            isOpen={openIdx === idx}
            onToggle={() => setOpenIdx(openIdx === idx ? -1 : idx)}
          />
        ))}
      </div>
    </Section>
  );
}
