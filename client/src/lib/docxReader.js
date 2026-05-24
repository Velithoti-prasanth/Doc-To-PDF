/**
 * DOCX reader using mammoth's browser bundle.
 *
 * Returns the raw text of the document as a single string with line breaks
 * between paragraphs.
 */
import mammoth from 'mammoth/mammoth.browser.js';

/**
 * @param {File} file
 * @returns {Promise<string>}
 */
export async function readDocxText(file) {
  const buf = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buf });
  return result.value || '';
}
