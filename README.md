# Panzhong Lu's Homepage (`nlpz.cn`)

Personal academic & engineering homepage of **Panzhong Lu (卢攀忠)** — Ph.D. student in the joint program of Zhejiang University and Westlake University (WestlakeNLP).

## Architecture

Zero-build, data-driven static architecture designed for direct GitHub Pages deployment:

```text
homepage/
├── index.html                   # English entry shell (SEO, Open Graph, JSON-LD)
├── zh.html                      # Chinese entry shell (SEO, hreflang alternates)
├── assets/
│   ├── css/main.css             # Responsive design system (Light & Dark themes)
│   └── js/
│       ├── data.js              # Single source of truth for all EN/ZH content
│       ├── app.js               # Renderer, filters, BibTeX copy, video modal, scrollspy
│       └── canvas-bg.js         # Interactive mouse-following particle network background
├── images/                      # Personal photo & project screenshots
├── meta/                        # CV PDF, demo videos, dynamic scholar.json
├── scripts/fetch_scholar.py     # Scheduled Google Scholar stats fetcher
├── .github/workflows/scholar.yml# Daily GitHub Actions job updating meta/scholar.json
└── CNAME                        # Custom domain (nlpz.cn)
```

## Updating Content

All bilingual content (news, publications + BibTeX, projects, education, patents, awards, academic service, and skills) lives in a single file: **`assets/js/data.js`**. Edit that file once and both English (`index.html`) and Chinese (`zh.html`) update automatically.

## Local Preview

Open `index.html` directly in your browser, or start a local HTTP server (recommended so `meta/scholar.json` loads via `fetch`):

```bash
python3 -m http.server 8000
# Visit http://localhost:8000 and http://localhost:8000/zh.html
```
