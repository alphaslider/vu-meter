# VU Meter

Zero-dependency browser audio VU meter built with HTML5 Canvas and the Web Audio API.

## Layout

- `index.html` — entry markup and controls
- `css/vu-meter.css` — styling for the meter and controls
- `js/vu-meter.js` — audio loading, RMS calculation, and canvas rendering
- `assets/meter-config.json` — default column and smoothing settings
- `scripts/serve.sh` — local static server helper
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow
- `.github/ISSUE_TEMPLATE/bug_report.md` — bug report template
- `.github/PULL_REQUEST_TEMPLATE.md` — pull request checklist
- `.editorconfig` — formatting rules
- `.gitignore` — ignored local files
- `LICENSE` — MIT license
- `CHANGELOG.md` — release notes

## Local Run

```bash
./scripts/serve.sh
```
