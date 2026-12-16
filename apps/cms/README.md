# DV Bern CMS (Payload test)

Payload 3 + Postgres. Serves only the admin and the REST API; the public site in `apps/web` (native Web Components, no framework) is prerendered from it and hosted on GitHub Pages.

## Content model

| Collection | Who edits | Notes |
|---|---|---|
| Stellen (`jobs`) | HR, Marketing | Drafts. Optional Word upload fills title, workload and sections. «Online bis» hides expired jobs on the nightly rebuild. |
| Team (`team-members`) | HR, Marketing | No drafts: saving goes live. Photo optional (placeholder otherwise). |
| Seiten (`pages`) | Marketing | 17 blocks, one per web component (`dv-hero`, `dv-story`, `dv-contacts`, …). Menu: «Im Hauptmenü», «Position», «Als Button hervorheben» (Support). «Vorschau» opens the live page. Every block has an optional anchor for deep links. Headlines are written in two beats, «Thema. Aussage.» (art direction v3). |
| Bilder (`media`) | HR, Marketing | Localized alt text. |
| Bereiche (`branches`) | Marketing | Digital Consulting, Software, IT-Services, HR & Finance. |
| Globals | | `site` (contact, benefits), `glossary` (terms DeepL keeps). |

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
