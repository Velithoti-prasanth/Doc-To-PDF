/**
 * Client-side conversion orchestrator.
 *
 * Each conversion is implemented entirely in the browser:
 *
 *   pdf-to-doc       PDF  → DOCX   (pdfjs-dist + docx)
 *   doc-to-pdf       DOCX → PDF    (mammoth + jsPDF)
 *   designdoc-to-pdf MD   → PDF    (markdown tokenizer + jsPDF)
 *   designdoc-to-doc MD   → DOCX   (markdown tokenizer + docx)
 *
 * All converters return `{ blob, filename }`. The UI then triggers a
 * download via file-saver.
 */
import { saveAs } from 'file-saver';
import { tokenizeMarkdown } from './markdown.js';
import { readPdfText } from './pdfReader.js';
import { readDocxText } from './docxReader.js';
import { writeTextPdf, writeMarkdownPdf } from './pdfWriter.js';
import { writeTextDocx, writeMarkdownDocx } from './docxWriter.js';

export const CONVERSION_TYPES = {
  'pdf-to-doc': {
    label: 'PDF → DOC',
    inExts: ['.pdf'],
    outExt: '.docx',
    accept: { 'application/pdf': ['.pdf'] },
  },
  'doc-to-pdf': {
    label: 'DOC → PDF',
    inExts: ['.doc', '.docx'],
    outExt: '.pdf',
    accept: {
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
  },
  'designdoc-to-pdf': {
    label: 'Design Doc → PDF',
    inExts: ['.md', '.markdown', '.txt'],
    outExt: '.pdf',
    accept: {
      'text/markdown': ['.md', '.markdown'],
      'text/plain': ['.txt'],
    },
  },
  'designdoc-to-doc': {
    label: 'Design Doc → DOC',
    inExts: ['.md', '.markdown', '.txt'],
    outExt: '.docx',
    accept: {
      'text/markdown': ['.md', '.markdown'],
      'text/plain': ['.txt'],
    },
  },
};

// ------------------------------------------------------------------ utils ---

const sanitizeName = (name) =>
  String(name || 'document')
    .replace(/\.[^.]+$/, '') // strip extension
    .replace(/[^a-zA-Z0-9-_]+/g, '_')
    .slice(0, 64) || 'document';

const splitParagraphs = (text) =>
  String(text || '')
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean);

// ------------------------------------------------------------- individual ---

async function pdfToDoc(file, onProgress) {
  onProgress?.('Reading PDF…', 10);
  const { text, pageCount } = await readPdfText(file);
  onProgress?.('Building DOCX…', 60);
  const paragraphs = splitParagraphs(text);
  const blob = await writeTextDocx({
    title: file.name,
    paragraphs: paragraphs.length
      ? paragraphs
      : [`(No extractable text was found in this PDF — ${pageCount} page(s).)`],
  });
  return { blob, filename: `${sanitizeName(file.name)}.docx` };
}

async function docToPdf(file, onProgress) {
  onProgress?.('Reading document…', 10);
  const text = await readDocxText(file);
  onProgress?.('Rendering PDF…', 60);
  const paragraphs = splitParagraphs(text);
  const blob = writeTextPdf({
    title: file.name,
    paragraphs: paragraphs.length
      ? paragraphs
      : ['(The source document contained no extractable text.)'],
  });
  return { blob, filename: `${sanitizeName(file.name)}.pdf` };
}

async function readTextFile(file) {
  return await file.text();
}

async function designDocToPdf(file, onProgress) {
  onProgress?.('Parsing design doc…', 10);
  const md = await readTextFile(file);
  const tokens = tokenizeMarkdown(md);
  onProgress?.('Rendering PDF…', 60);
  const blob = writeMarkdownPdf({ title: file.name, tokens });
  return { blob, filename: `${sanitizeName(file.name)}.pdf` };
}

async function designDocToDoc(file, onProgress) {
  onProgress?.('Parsing design doc…', 10);
  const md = await readTextFile(file);
  const tokens = tokenizeMarkdown(md);
  onProgress?.('Building DOCX…', 60);
  const blob = await writeMarkdownDocx({ title: file.name, tokens });
  return { blob, filename: `${sanitizeName(file.name)}.docx` };
}

const HANDLERS = {
  'pdf-to-doc': pdfToDoc,
  'doc-to-pdf': docToPdf,
  'designdoc-to-pdf': designDocToPdf,
  'designdoc-to-doc': designDocToDoc,
};

// ----------------------------------------------------------------- public ---

/**
 * Convert a file using the chosen pipeline.
 *
 * @param {string} type   key of CONVERSION_TYPES
 * @param {File}   file
 * @param {(stage:string, pct:number)=>void} onProgress
 * @returns {Promise<{ blob: Blob, filename: string, size: number, originalName: string }>}
 */
export async function convertFile(type, file, onProgress) {
  const handler = HANDLERS[type];
  if (!handler) throw new Error(`Unknown conversion type: ${type}`);

  const ext = (file.name.match(/\.[^.]+$/)?.[0] || '').toLowerCase();
  const allowed = CONVERSION_TYPES[type].inExts;
  if (!allowed.includes(ext)) {
    throw new Error(
      `Unsupported file format "${ext || 'unknown'}". Expected: ${allowed.join(', ')}`
    );
  }

  onProgress?.('Preparing…', 5);
  const { blob, filename } = await handler(file, onProgress);
  onProgress?.('Done', 100);

  return {
    blob,
    filename,
    size: blob.size,
    originalName: file.name,
  };
}

/** Trigger a browser download for a converted blob. */
export function downloadBlob(blob, filename) {
  saveAs(blob, filename);
}
