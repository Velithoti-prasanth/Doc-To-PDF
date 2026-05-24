/**
 * DOCX writer built on the `docx` library. Produces a Blob ready for download.
 *
 *   writeTextDocx({ title, paragraphs })          plain text → DOCX
 *   writeMarkdownDocx({ title, tokens })          tokenized Markdown → DOCX
 */
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from 'docx';

const HEADING_MAP = {
  1: HeadingLevel.HEADING_1,
  2: HeadingLevel.HEADING_2,
  3: HeadingLevel.HEADING_3,
  4: HeadingLevel.HEADING_4,
};

const titleBlock = (title) => [
  new Paragraph({
    heading: HeadingLevel.TITLE,
    alignment: AlignmentType.LEFT,
    children: [new TextRun({ text: title || 'Converted Document', bold: true })],
  }),
  new Paragraph({
    children: [
      new TextRun({ text: 'Converted by DocMorph', italics: true, color: '6B7280' }),
    ],
  }),
  new Paragraph({ children: [new TextRun('')] }),
];

async function packToBlob(children, title) {
  const doc = new Document({
    creator: 'DocMorph',
    title: title || 'Converted Document',
    sections: [{ properties: {}, children }],
  });
  // Use toBlob in the browser
  return Packer.toBlob(doc);
}

export async function writeTextDocx({ title, paragraphs }) {
  const children = [...titleBlock(title)];
  for (const p of paragraphs) {
    const text = String(p || '').trim();
    if (!text) {
      children.push(new Paragraph({ children: [new TextRun('')] }));
      continue;
    }
    children.push(new Paragraph({ children: [new TextRun({ text })] }));
  }
  return packToBlob(children, title);
}

export async function writeMarkdownDocx({ title, tokens }) {
  const children = [...titleBlock(title)];

  for (const t of tokens) {
    switch (t.type) {
      case 'heading':
        children.push(
          new Paragraph({
            heading: HEADING_MAP[t.level] || HeadingLevel.HEADING_4,
            children: [new TextRun({ text: t.text, bold: true })],
          })
        );
        break;
      case 'paragraph':
        children.push(new Paragraph({ children: [new TextRun({ text: t.text })] }));
        break;
      case 'list':
        t.items.forEach((item, idx) => {
          const prefix = t.ordered ? `${idx + 1}. ` : '• ';
          children.push(
            new Paragraph({
              children: [new TextRun({ text: `${prefix}${item}` })],
              indent: { left: 360 },
            })
          );
        });
        children.push(new Paragraph({ children: [new TextRun('')] }));
        break;
      case 'quote':
        children.push(
          new Paragraph({
            children: [new TextRun({ text: t.text, italics: true, color: '475569' })],
            indent: { left: 360 },
          })
        );
        break;
      case 'code':
        for (const line of String(t.text).split('\n')) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: line || ' ', font: 'Consolas' })],
              indent: { left: 360 },
            })
          );
        }
        children.push(new Paragraph({ children: [new TextRun('')] }));
        break;
      case 'hr':
        children.push(
          new Paragraph({
            children: [new TextRun({ text: '────────────────────────────', color: 'CBD5E1' })],
          })
        );
        break;
      case 'blank':
      default:
        children.push(new Paragraph({ children: [new TextRun('')] }));
        break;
    }
  }

  return packToBlob(children, title);
}
