/**
 * Thin re-export so older imports keep working.
 *
 * The real conversion logic lives in `src/lib/converters.js` and now runs
 * entirely in the browser — no backend required.
 */
export {
  convertFile,
  downloadBlob,
  CONVERSION_TYPES,
} from '../lib/converters.js';
