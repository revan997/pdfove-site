# PDFove — ilovepdf.cmd.page (static, client-side only)

All-in-one PDF converter. **No backend**: every conversion runs in the visitor's
browser via CDN libraries (pdf-lib, pdf.js, jsPDF + autotable, mammoth, SheetJS,
JSZip, docx). Files never leave the device — this is stated honestly on the site.

## Structure
- `index.html` — homepage (hero dropzone routes by file type, popular tools,
  searchable/categorized directory incl. clearly-labeled "Coming soon" tools,
  how-it-works, why-us, FAQ)
- 10 tool pages: `jpg-to-pdf`, `merge-pdf`, `split-pdf`, `compress-pdf`,
  `pdf-to-jpg`, `pdf-to-txt`, `rotate-pdf`, `word-to-pdf`, `excel-to-pdf`,
  `pdf-to-word` (each: unique SEO title/meta, canonical, OG, JSON-LD
  WebApplication + FAQPage + BreadcrumbList, upload/settings/progress/download,
  instructions, FAQ, related tools)
- Info pages: `about`, `contact`, `privacy`, `terms`, `cookie-policy`, `faq`,
  `pricing` (illustrative, Premium marked Coming Soon)
- `assets/style.css`, `assets/app.js` (shared dropzone/list/progress/download helpers)
- `robots.txt`, `sitemap.xml` (canonical base https://ilovepdf.cmd.page)
- Analytics: placeholder comment in `<head>` — insert a NEW property ID for this
  domain (do not reuse devanoe.com.cfd's G-TTVKSVS3K0)
- Ad slots: labelled `.ad-slot` placeholders, no ad code yet
- Regenerate after edits: `python3 gen.py` (definitions in `tools_def.py`)

## Genuinely working tools (batch 1)
JPG/PNG/WebP/GIF/BMP→PDF (reorder, A4/Letter/fit, orientation, margins, fit/fill),
Merge PDF (reorder), Split PDF (ranges or every-page ZIP), Compress PDF
(low/med/high re-render — text becomes image, stated on page), PDF→JPG
(resolution/quality, ZIP), PDF→TXT (text layer), Rotate PDF (all/selected pages),
Word .docx→PDF (mammoth→jsPDF, layout approximate, stated), Excel/CSV→PDF
(SheetJS→autotable, per sheet), PDF→Word .docx (text extraction, formatting
limits stated).

## Not implemented (labeled Coming soon, never faked)
PowerPoint↔PDF, PDF→Excel, Protect/Unlock PDF, OCR, Edit, Sign, Watermark,
Page Numbers, HEIC input, legacy .doc input.

## Known limitations
- Word→PDF: headings/paragraphs/lists only; no exact fonts/columns/images.
- PDF→Word/TXT: needs a text layer; scanned PDFs yield an honest error.
- Compress: rasterizes pages; already-optimized text PDFs may not shrink.
- Large files limited by device memory (no server).
- Canvas rendering paths (compress, PDF→JPG) verified by API + syntax checks,
  not in a real browser yet — smoke-test after deploy.

## Deploy (not done by builder)
GitHub Pages repo + Yunamo DNS for ilovepdf.cmd.page, then GA4 property,
Search Console, ad networks (same path as devanoe), blog batch, OCR batch
(Tesseract.js), protect/unlock investigation.
