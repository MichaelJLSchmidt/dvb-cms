# dvb-cms

Throwaway test of Payload CMS for a dvbern.ch redesign. Not production.

- `content/` — crawled inventory of the current dvbern.ch. See `content/README.md` for the schema. Use it as the source for seeding Payload and for IA work.
- `tools/crawler/` — Playwright crawler that produces `content/`. Runs in GitHub Actions (`.github/workflows/crawl.yml`).

Planned: Payload 3 on Vercel (Neon Postgres, Vercel Blob), Angular static frontend built from Web Components (Angular Elements) on GitHub Pages, DE first with DeepL FR translation.
