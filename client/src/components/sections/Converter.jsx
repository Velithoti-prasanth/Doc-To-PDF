/**
 * Converter — the core interactive section.
 *
 * All conversion happens client-side in the browser; the file never leaves
 * the user's device. Flow:
 *
 *   1. User picks a conversion type (PDF→DOC, DOC→PDF, …).
 *   2. User drops/browses a file matching that type's accepted extensions.
 *   3. We run the matching converter from `src/lib/converters.js`,
 *      animate a progress bar, and offer a download button on success.
 */
import { useMemo, useState, useCallback, useRef, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Upload, FileText, FileType2, FileCode2, ArrowRight, CheckCircle2,
  AlertTriangle, Loader2, Download, X, FileUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { convertFile, downloadBlob, CONVERSION_TYPES } from '../../lib/converters.js';

// UI metadata to dress up the conversion types defined in the lib.
const META = {
  'pdf-to-doc': { from: 'PDF', to: 'DOCX', icon: FileText, color: 'from-rose-400 to-orange-400' },
  'doc-to-pdf': { from: 'DOC / DOCX', to: 'PDF', icon: FileType2, color: 'from-sky-400 to-indigo-500' },
  'designdoc-to-pdf': { from: 'Markdown / Text', to: 'PDF', icon: FileCode2, color: 'from-emerald-400 to-teal-500' },
  'designdoc-to-doc': { from: 'Markdown / Text', to: 'DOCX', icon: FileCode2, color: 'from-fuchsia-400 to-violet-500' },
};

const CONVERSIONS = Object.entries(CONVERSION_TYPES).map(([id, def]) => ({
  id,
  label: def.label,
  accept: def.accept,
  extList: def.inExts,
  ...META[id],
}));

const MAX_BYTES = 25 * 1024 * 1024; // 25 MB ceiling for the in-browser flow

const humanSize = (b) => {
  if (b < 1024) return `${b} B`;
  if (b < 1024 ** 2) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1024 ** 2).toFixed(2)} MB`;
};

export default function Converter() {
  const [active, setActive] = useState(CONVERSIONS[0]);
  const [file, setFile] = useState(null);
  const [state, setState] = useState('idle'); // idle | working | success | error
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const aborted = useRef(false);

  const accept = useMemo(() => active.accept, [active]);

  // Revoke any object URLs we may have created when the component unmounts.
  useEffect(() => () => {
    if (result?.url) URL.revokeObjectURL(result.url);
  }, [result]);

  const onDrop = useCallback((accepted, rejections) => {
    if (rejections?.length) {
      const msg = rejections[0]?.errors?.[0]?.message || 'File rejected';
      toast.error(msg);
      return;
    }
    const f = accepted?.[0];
    if (!f) return;
    if (f.size > MAX_BYTES) {
      toast.error(`File too large (${humanSize(f.size)}). Max is 25 MB.`);
      return;
    }
    setFile(f);
    setResult(null);
    setError(null);
    setStage('');
    setProgress(0);
    setState('idle');
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject, open } = useDropzone({
    onDrop,
    accept,
    multiple: false,
    maxSize: MAX_BYTES,
    noClick: true,
    noKeyboard: true,
  });

  const resetAll = () => {
    if (result?.url) URL.revokeObjectURL(result.url);
    setFile(null);
    setResult(null);
    setError(null);
    setProgress(0);
    setStage('');
    setState('idle');
  };

  const handleConvert = async () => {
    if (!file) {
      toast.error('Please choose a file first.');
      return;
    }
    aborted.current = false;
    setState('working');
    setProgress(0);
    setStage('Preparing…');
    setError(null);
    setResult(null);

    try {
      const data = await convertFile(active.id, file, (s, p) => {
        setStage(s);
        setProgress(p);
      });
      if (aborted.current) return;
      const url = URL.createObjectURL(data.blob);
      setResult({ ...data, url });
      setProgress(100);
      setState('success');
      toast.success('Conversion complete!');
    } catch (err) {
      if (aborted.current) return;
      const msg = err?.message || 'Something went wrong during conversion.';
      setError(msg);
      setState('error');
      toast.error(msg);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    downloadBlob(result.blob, result.filename);
  };

  const handleSwitchType = (c) => {
    setActive(c);
    resetAll();
  };

  const busy = state === 'working';

  return (
    <section id="converter" className="relative py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12 max-w-2xl"
        >
          <span className="chip text-brand-700 dark:text-brand-200">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Converter
          </span>
          <h2 className="section-title mt-4">Convert your files in seconds</h2>
          <p className="section-subtitle">
            Drop in a file, pick a target format, and we'll do the rest. Everything
            runs locally in your browser — your file never leaves your device.
          </p>
        </motion.div>

        {/* Conversion type selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
          {CONVERSIONS.map((c) => {
            const Icon = c.icon;
            const isActive = c.id === active.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSwitchType(c)}
                className={`group relative overflow-hidden rounded-2xl border p-3 sm:p-4 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-brand-500 bg-white dark:bg-white/10 shadow-soft'
                    : 'border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <div
                  className={`mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-white`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-sm font-semibold">{c.label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {c.from} → {c.to}
                </div>
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-2xl ring-2 ring-brand-500/40"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Drop area + result panel */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <div
              {...getRootProps({
                className: `glass-card p-6 sm:p-8 transition-colors min-h-[280px] flex flex-col items-center justify-center text-center cursor-pointer border-2 border-dashed ${
                  isDragReject
                    ? 'border-red-400 bg-red-50/60 dark:bg-red-500/10'
                    : isDragActive
                    ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-500/10'
                    : 'border-slate-300/70 dark:border-white/15'
                }`,
                onClick: open,
              })}
            >
              <input {...getInputProps()} />
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-soft">
                <Upload className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg sm:text-xl font-semibold">
                {isDragActive ? 'Drop your file here' : 'Drag & drop your file'}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                or click to browse from your device
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {active.extList.map((e) => (
                  <span key={e} className="chip">{e}</span>
                ))}
                <span className="text-xs text-slate-400">· Max 25&nbsp;MB</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  open();
                }}
                className="btn-secondary mt-5 text-sm"
              >
                <FileUp className="h-4 w-4" />
                Browse files
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <FilePreview file={file} onClear={resetAll} active={active} />

            <ProgressPanel state={state} progress={progress} stage={stage} error={error} />

            <ResultPanel result={result} onDownload={handleDownload} onReset={resetAll} />

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleConvert}
                disabled={!file || busy}
                className="btn-primary w-full"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Converting…
                  </>
                ) : (
                  <>
                    Convert <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetAll}
                disabled={busy || (!file && !result && !error)}
                className="btn-secondary w-full"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sub components ---------------- */

function FilePreview({ file, onClear, active }) {
  if (!file) {
    return (
      <div className="glass-card p-4">
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
          <div className="h-10 w-10 rounded-xl skeleton" />
          <div className="flex-1">
            <div className="h-3 w-32 skeleton" />
            <div className="mt-2 h-3 w-20 skeleton" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          No file selected yet — choose a {active.from} file to begin.
        </p>
      </div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4"
    >
      <div className="flex items-center gap-3">
        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${active.color} text-white`}>
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{file.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {humanSize(file.size)} · ready for {active.label}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="Remove file"
          className="btn-ghost h-8 w-8 p-0"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

function ProgressPanel({ state, progress, stage, error }) {
  if (state === 'idle') return null;
  if (state === 'error') {
    return (
      <div className="rounded-2xl border border-red-300/60 bg-red-50/70 dark:bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-200">
        <div className="flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" /> Conversion failed
        </div>
        <p className="mt-1 break-words">{error}</p>
      </div>
    );
  }
  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{stage || 'Working…'}</span>
        <span className="tabular-nums text-slate-500 dark:text-slate-400">{progress}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          animate={{ width: `${Math.max(5, progress)}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
        />
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Conversion runs entirely in your browser — your file stays on your device.
      </p>
    </div>
  );
}

function ResultPanel({ result, onDownload, onReset }) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          className="rounded-2xl border border-emerald-300/60 bg-emerald-50/70 dark:bg-emerald-500/10 p-4"
        >
          <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4" /> Conversion successful
          </div>
          <p className="mt-1 text-sm text-emerald-800/90 dark:text-emerald-100/90 break-words">
            {result.originalName} → <span className="font-mono">{result.filename}</span> ({humanSize(result.size)})
          </p>
          <div className="mt-3 flex flex-col sm:flex-row gap-2">
            <button onClick={onDownload} className="btn-primary text-sm">
              <Download className="h-4 w-4" /> Download
            </button>
            <button onClick={onReset} className="btn-secondary text-sm">
              Convert another
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
