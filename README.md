# JKDS website

One-page product landing site for MONO Thermal 01.

- Content lives in `content/*.json` (one file per page section).
- `node build.js` builds the page into `dist/` (no dependencies).
- Hosted on Netlify (see `netlify.toml`). Editor at `/admin` (Decap CMS, config in `admin/config.yml`).
- Editing guide: [HOW-TO-EDIT.md](HOW-TO-EDIT.md)

Local editor test: run `npx decap-server` in this folder, serve `dist/`, open `/admin`.
