# dvb-cms

Throwaway test of Payload CMS for a dvbern.ch redesign. Not production.

- `content/` — crawled inventory of the current dvbern.ch. See `content/README.md` for the schema. Use it as the source for seeding Payload and for IA work.
- `tools/crawler/` — Playwright crawler that produces `content/`. Runs in GitHub Actions (`.github/workflows/crawl.yml`).

- `apps/cms/` — Payload 3 on Vercel (Neon Postgres, Vercel Blob). DE first, DeepL FR translation.
- `apps/web/` — the public site: native Web Components (Custom Elements, light DOM), prerendered to static HTML by a small Node build, on GitHub Pages. **No Angular or other framework** (decision 2026-12-16). See `apps/web/README.md`.
- `docs/art-direction/` — art direction v3 «Bernstein». `README.md` is the reference for tokens, type, layout and motion.
