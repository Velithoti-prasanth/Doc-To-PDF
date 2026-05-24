/**
 * PDF writer built on jsPDF.
 *
 * Exposes two helpers:
 *   - writeTextPdf({ title, paragraphs })  generic text -> PDF
 *   - writeMarkdownPdf({ title, tokens })  styled rendering for Design Docs
 */
import { jsPDF } from 'jspdf';

const PAGE = { width: 595.28, height: 841.89 }; // A4 in pt
const MARGIN = 56;

function newDoc(title) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  if (title) doc.setProperties({ title, creator: 'DocMorph' });
  return doc;
}

function ensureSpace(doc, y, needed = 16) {
  if (y + needed > PAGE.height - MARGIN) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

function drawTitle(doc, title) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39);
  doc.text(title || 'Converted Document', MARGIN, MARGIN);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text('Converted by DocMorph', MARGIN, MARGIN + 18);

  return MARGIN + 44;
}

function drawWrapped(doc, text, x, y, opts = {}) {
  const {
    maxWidth = PAGE.width - MARGIN * 2,
    lineHeight = 14,
    color = [17, 24, 39],
    font = 'helvetica',
    style = 'normal',
    size = 11,
  } = opts;
  doc.setFont(font, style);
  doc.setFontSize(size);
  doc.setTextColor(...color);
  const lines = doc.splitTextToSize(String(text || ''), maxWidth);
  for (const line of lines) {
    y = ensureSpace(doc, y, lineHeight);
    doc.text(line, x, y);
    y += lineHeight;
  }
  return y;
}

/**
 * Render an array of plain-text paragraphs to a PDF.
 */
export function writeTextPdf({ title, paragraphs }) {
  const doc = newDoc(title);
  let y = drawTitle(doc, title);
  y += 6;
  for (const p of paragraphs) {
    if (!p || !String(p).trim()) {
      y += 6;
      continue;
    }
    y = drawWrapped(doc, p, MARGIN, y, { size: 11, lineHeight: 15 });
    y += 6;
  }
  return doc.output('blob');
}

const HEADING_SIZE = { 1: 22, 2: 17, 3: 14, 4: 12 };

/**
 * Render a tokenized markdown stream to a PDF.
 */
export function writeMarkdownPdf({ title, tokens }) {
  const doc = newDoc(title);
  let y = drawTitle(doc, title);
  y += 6;

  for (const t of tokens) {
    switch (t.type) {
      case 'heading': {
        y += 8;
        const size = HEADING_SIZE[t.level] || 12;
        y = drawWrapped(doc, t.text, MARGIN, y, {
          font: 'helvetica',
          style: 'bold',
          size,
          color: [15, 23, 42],
          lineHeight: size + 4,
        });
        y += 4;
        break;
      }
      case 'paragraph':
        y = drawWrapped(doc, t.text, MARGIN, y, { size: 11, lineHeight: 15 });
        y += 6;
        break;
      case 'list':
        t.items.forEach((item, idx) => {
          const bullet = t.ordered ? `${idx + 1}.` : '•';
          y = drawWrapped(doc, `${bullet}  ${item}`, MARGIN + 12, y, {
            size: 11,
            lineHeight: 15,
          });
        });
        y += 6;
        break;
      case 'quote':
        y = drawWrapped(doc, t.text, MARGIN + 12, y, {
          style: 'italic',
          color: [71, 85, 105],
          size: 11,
          lineHeight: 15,
        });
        y += 6;
        break;
      case 'code': {
        const lines = String(t.text).split('\n');
        for (const line of lines) {
          y = drawWrapped(doc, line || ' ', MARGIN + 8, y, {
            font: 'courier',
            size: 10,
            color: [15, 23, 42],
            lineHeight: 13,
          });
        }
        y += 6;
        break;
      }
      case 'hr':
        y = ensureSpace(doc, y, 12);
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(1);
        doc.line(MARGIN, y, PAGE.width - MARGIN, y);
        y += 12;
        break;
      case 'blank':
      default:
        y += 4;
        break;
    }
  }
  return doc.output('blob');
}
