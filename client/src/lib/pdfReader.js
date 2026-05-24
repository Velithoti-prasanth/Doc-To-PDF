/**
 * PDF reader using pdfjs-dist.
 *
 * Loads the worker from the same package via Vite's `?url` import so it
 * works in dev and production builds without manual copying.
 *
 * Exposes:
 *   readPdfText(file) -> { text: string, pageCount: number }
 */
import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
// The worker URL is resolved by Vite at build time.
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

/**
 * @param {File} file
 * @returns {Promise<{text: string, pageCount: number}>}
 */
export async function readPdfText(file) {
  const buf = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: buf });
  const pdf = await loadingTask.promise;

  const out = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();

    // pdfjs gives us positioned text items. Group them into lines using
    // their `transform[5]` (Y position) — items on the same Y belong to
    // the same line. Sort by X for natural reading order.
    const rows = new Map();
    for (const item of content.items) {
      if (typeof item.str !== 'string') continue;
      const y = Math.round(item.transform[5]);
      const x = item.transform[4];
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push({ x, str: item.str });
    }
    const sortedYs = Array.from(rows.keys()).sort((a, b) => b - a);
    const lines = sortedYs.map((y) =>
      rows
        .get(y)
        .sort((a, b) => a.x - b.x)
        .map((c) => c.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
    out.push(lines.join('\n'));
  }

  return { text: out.join('\n\n'), pageCount: pdf.numPages };
}
