# DocMorph — Design Doc ↔ PDF ↔ DOC Converter

A modern, production-ready SaaS-style web app that converts between Design
Documents (Markdown/Text), PDF, and DOC/DOCX — **entirely in your browser**.
No backend required, no uploads, no server: your files never leave the device.

```
PDF  ↔  DOC / DOCX
Design Doc (.md / .txt)  →  PDF
Design Doc (.md / .txt)  →  DOC / DOCX
```

## Tech stack

- **Vite + React 18** — fast dev server, single-page app
- **Tailwind CSS** — utility-first styling, dark/light theme
- **Framer Motion** — smooth section animations, scroll progress
- **react-dropzone** — drag-and-drop file picking
- **react-hot-toast** — toast notifications
- **lucide-react** — icon set
- **pdfjs-dist** — PDF reading in the browser
- **mammoth** — DOC/DOCX reading in the browser
- **docx** — DOCX writing in the browser
- **jsPDF** — PDF writing in the browser
- **file-saver** — triggering downloads

## Getting started

```bash
# 1. Install (one-shot at the root, forwards to client/)
cd doc-converter
npm install --prefix client

# 2. Run the dev server
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build
npm run preview
```

> A `sample-design-doc.md` lives in `client/public/` if you want a quick
> file to drop into the converter and try it out.

## Project structure

```
doc-converter/
├── package.json              # root scripts that forward to client/
├── README.md                 # you are here
└── client/                   # the Vite + React app (the entire app)
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── public/
    │   ├── favicon.svg
    │   └── sample-design-doc.md
    └── src/
        ├── main.jsx
        ├── App.jsx           # composes every section in order
        ├── index.css         # Tailwind + global styles + utility classes
        ├── api/
        │   └── convert.js    # thin re-export of lib/converters.js
        ├── contexts/
        │   └── ThemeContext.jsx   # light/dark theme provider
        ├── hooks/
        │   ├── useCountUp.js      # animated number counters
        │   └── useScrollTo.js     # smooth-scroll helper
        ├── lib/                   # 🔧 in-browser conversion engine
        │   ├── converters.js      # orchestrator (4 conversion paths)
        │   ├── markdown.js        # markdown tokenizer
        │   ├── pdfReader.js       # pdfjs-dist wrapper
        │   ├── pdfWriter.js       # jsPDF wrapper (text + markdown)
        │   ├── docxReader.js      # mammoth wrapper
        │   └── docxWriter.js      # docx wrapper (text + markdown)
        └── components/
            ├── layout/
            │   ├── Navbar.jsx     # sticky, hamburger on mobile
            │   └── Footer.jsx
            ├── sections/
            │   ├── Hero.jsx        # headline + CTAs + animated illustration
            │   ├── Converter.jsx   # 🎯 the core upload/convert/download UI
            │   ├── Features.jsx    # six benefit cards
            │   ├── Stats.jsx       # animated counters
            │   ├── Pricing.jsx     # three-tier pricing
            │   ├── About.jsx
            │   ├── Testimonials.jsx
            │   └── FAQ.jsx         # accordion
            └── ui/
                ├── Logo.jsx
                ├── Section.jsx     # reusable section wrapper w/ fade-in
                ├── ThemeToggle.jsx
                └── Blobs.jsx       # decorative animated gradient blobs
```

## How the conversions work

All four conversions run client-side. Nothing is uploaded.

| Path                | Reader            | Writer  |
| ------------------- | ----------------- | ------- |
| PDF → DOC           | `pdfjs-dist`      | `docx`  |
| DOC → PDF           | `mammoth.browser` | `jsPDF` |
| Design Doc → PDF    | markdown tokenizer | `jsPDF` |
| Design Doc → DOC    | markdown tokenizer | `docx`  |

`src/lib/converters.js` is the entry point — it picks the right reader and
writer based on the conversion type, surfaces stage/progress callbacks for
the UI, and returns a `Blob` that the `Converter` section downloads via
`file-saver`.

## Responsiveness

The layout is mobile-first and uses Tailwind breakpoints:

- **Mobile** (default): single column, hamburger menu, touch-sized buttons,
  drop-zone keeps full width, conversion type tiles fall to a 2-column grid.
- **Tablet** (`sm:` / `md:`): two-column feature/testimonial grids, the
  conversion-type tiles become a 4-column row.
- **Desktop** (`lg:`): full 12-column hero, 4-column features/testimonials/footer,
  5-column converter layout.

Global rules in `src/index.css` set `overflow-x: hidden` on `body` and
`overflow-x: clip` on every `<main>`/`<section>` so the decorative blobs
can't trigger horizontal scrolling on small screens.

## Theming

A class-based dark-mode toggle (Tailwind's `darkMode: 'class'`) persists
the preference in `localStorage` and falls back to the system preference.
Trigger it via the sun/moon button in the navbar.

## Deploying to GitHub Pages

This repo ships with a GitHub Actions workflow at
`.github/workflows/deploy.yml` that builds the Vite app and publishes the
`client/dist/` output to GitHub Pages automatically on every push to
`main`.

**One-time setup:**

1. Push this repo to GitHub (if not already).
2. In your repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
   (Do *not* choose "Deploy from a branch" — that will serve the README
   instead of the built app.)
4. Push any commit (or open the **Actions** tab and click **Run workflow**
   on "Deploy to GitHub Pages").
5. Wait ~2 minutes. When the workflow finishes, your site is live at:
   `https://velithoti-prasanth.github.io/Doc-To-PDF/`

**Why this is needed:** Vite source code is not a static website on its
own. It must be built (`vite build`) into a `dist/` folder of plain
HTML/CSS/JS files. GitHub Pages can only serve static files, so if you
point it at the repo root it will see no `index.html` at that level and
fall back to rendering the README. The workflow takes care of building
and uploading the `dist/` folder for you.

**If you rename the repo:** update `--base=/NEW-REPO-NAME/` in
`.github/workflows/deploy.yml` (and the fallback default in
`client/vite.config.js`), then push.

## Notes

- The previous version of this project shipped an Express backend in a
  `server/` folder. It is no longer needed and is **safe to delete** —
  every conversion now runs in the browser. (You can also leave it; no
  script references it.)
- Maximum file size is 25 MB. Large PDFs may take a few seconds because
  `pdfjs-dist` runs in a Web Worker.

## License

MIT
