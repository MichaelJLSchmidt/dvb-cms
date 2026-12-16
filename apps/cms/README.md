# DV Bern CMS (Payload test)

Payload 3 + Postgres. Serves only the admin and the REST API; the public site in `apps/web` (native Web Components, no framework) is prerendered from it and hosted on GitHub Pages.

## Content model

| Collection | Who edits | Notes |
|---|---|---|
| Stellen (`jobs`) | HR, Marketing | Drafts. Optional Word upload fills title, workload and sections. «Online bis» hides expired jobs on the nightly rebuild. |
| Team (`team-members`) | HR, Marketing | No drafts: saving goes live. Photo optional (placeholder otherwise). |
| Seiten (`pages`) | Marketing | 24 blocks in 6 groups (see below), one per web component. New pages start from a template (Leer, Standardseite, Leistung, Kampagne / Landingpage, Übersicht Beiträge, Rechtliches) and get their address from the title and «Übergeordnete Seite». Parent pages show their sub-pages as a sub-menu and breadcrumb. Menu: «Im Menü», «Position», «Als Button hervorheben» (Support), «Im Footer» (legal links). «Vorschau» opens the live page. Every block has an optional anchor for deep links. Headlines are written in two beats, «Thema. Aussage.» (art direction v3). |
| Beiträge (`posts`) | Marketing | Insights: news, references, product and expert articles. Own page at `/<lang>/insights/<slug>`; listed by the «Beiträge» block (filter by category). |
| Dateien (`files`) | Marketing | PDF / Office / ZIP downloads for the «Downloads» block. |
| Formulare (`forms`) | Marketing | Form builder plugin. Fields, confirmation text. Entries land in «Formular-Einsendungen» (no e-mail yet). |
| Bilder (`media`) | HR, Marketing | Localized alt text. |
| Bereiche (`branches`) | Marketing | Digital Consulting, Software, IT-Services, HR & Finance. |
| Globals | | `site` (contact, benefits), `glossary` (terms DeepL keeps). |

### Blocks (picker groups)

1. Einstieg: Hero
2. Text & Bild: Text, Text mit Bild, Bild, Bildergalerie, Video, Zitat
3. Inhalte gliedern: Karten, Feature, Nummerierte Schritte, Zahlen, FAQ, Story
4. Vertrauen & Beiträge: Logos, Referenz, Beiträge
5. Karriere & Team: Stellenliste, Stellen-Teaser, Team
6. Kontakt & Abschluss: Kontakt, Ansprechstellen, Formular, Downloads, Call to Action

Preview pictures in the picker: `public/blocks/<slug>.jpg`, made from the real web components with `npm run previews` in `apps/web` (sample props in `apps/web/build/block-samples.js`).

Roles: `admin`, `marketing`, `hr`. The first account created becomes admin.

## Automations

- **Word → job**: `collections/Documents.ts` converts .docx to HTML with mammoth; `lib/jobDocument.ts` splits it by headings (Aufgaben / Profil / Wir bieten). Sample: `docs/samples/Stelleninserat-Beispiel.docx`.
- **German → French**: tick «Beim Speichern auf Französisch übersetzen». `hooks/translateToFrench.ts` sends every localized text to DeepL; glossary terms are wrapped in `<keep>` and left untouched.
- **Publish → rebuild**: `hooks/triggerRebuild.ts` sends a `repository_dispatch` (`cms-publish`) to GitHub; the Pages workflow rebuilds the site.

## Local development

```bash
cp .env.example .env          # DATABASE_URL to a local Postgres, DEEPL_API_KEY=fake
npm install
npx payload migrate
npm run seed                  # jobs + dummy team from /content, only if the DB is empty
npm run dev                   # http://localhost:3000/admin
```

Schema changes: edit the config, then `npx payload migrate:create <name>` and commit the migration. Production runs `npm run ci` (migrate → seed → build).
