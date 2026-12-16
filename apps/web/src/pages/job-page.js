// @ts-check
import { renderElement } from '../components/dv-element.js'
import { DvGlow } from '../components/dv-glow.js'
import { plainText, workload } from '../lib/format.js'
import { html, raw } from '../lib/html.js'
import { JOB_BASE, t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { href } from '../lib/url.js'
import { document } from './document.js'

/** @typedef {import('../lib/types.js').Job} Job */

/**
 * Google for Jobs.
 * @param {Job} job @param {string} url @param {string} siteUrl
 */
const jobPosting = (job, url, siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: [job.introHtml, job.tasksHtml, job.profileHtml, job.offerHtml].join(''),
  datePosted: job.publishedAt.slice(0, 10),
  ...(job.expiresAt ? { validThrough: job.expiresAt } : {}),
  employmentType:
    job.employmentType === 'praktikum'
      ? 'INTERN'
      : job.workloadMax && job.workloadMax < 100
        ? 'PART_TIME'
        : 'FULL_TIME',
  hiringOrganization: {
    '@type': 'Organization',
    name: 'DV Bern AG',
    sameAs: 'https://www.dvbern.ch',
    logo: `${siteUrl}/favicon.svg`,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nussbaumstrasse 21',
      postalCode: '3006',
      addressLocality: job.location,
      addressCountry: 'CH',
    },
  },
  directApply: false,
  url,
})

/**
 * Job detail: the landing page for links from job portals. Above the fold it answers
 * «what, how much, where»; «Jetzt bewerben» goes to the Abacus form.
 * @param {import('./document.js').PageContext} ctx @param {Job} job
 */
export const jobPage = (ctx, job) => {
  const { locale, content } = ctx
  const s = t(locale)
  const path = content.jobUrl(locale, job)
  const wl = workload(job)
  const benefits = content.locale(locale).site.benefits
  const apply = (/** @type {string} */ style) =>
    html`<a class="btn ${style}" href="${job.applyUrl}" target="_blank" rel="noopener"
      >${roll(s.apply)} <span class="ar" aria-hidden="true">→</span></a
    >`
  const sections = [
    { id: 'aufgaben', title: s.tasks, body: job.tasksHtml },
    { id: 'profil', title: s.profile, body: job.profileHtml },
    { id: 'angebot', title: s.offer, body: job.offerHtml },
  ].filter((section) => section.body)

  return document(ctx, {
    seo: {
      title: job.title,
      description: job.teaser || plainText(job.introHtml),
      path,
      image: job.shareImage?.wide,
      alternates: content.alternates(locale, { job }),
      jsonLd: jobPosting(job, content.siteUrl + path, content.siteUrl),
    },
    body: html`<header class="job-top">
        ${renderElement(DvGlow, {}, ctx)}
        <div class="in">
          <a class="back ln" href="${href(`/${locale}/${JOB_BASE[locale]}`)}">← ${s.allJobs}</a>
          <h1>${job.title}</h1>
          <dl class="facts">
            ${
              wl &&
              html`<div>
                <dt>${s.workload}</dt>
                <dd>${wl}</dd>
              </div>`
            }
            <div>
              <dt>${s.location}</dt>
              <dd>${job.location}</dd>
            </div>
            <div>
              <dt>${s.start}</dt>
              <dd>${job.start || s.byArrangement}</dd>
            </div>
            ${
              job.branch &&
              html`<div>
                <dt>${s.branch}</dt>
                <dd>${job.branch.title}</dd>
              </div>`
            }
          </dl>
          ${apply('')}
        </div>
      </header>
      <div class="job-body">
        <article>
          ${job.introHtml && html`<div class="prose intro" data-reveal>${raw(job.introHtml)}</div>`}
          ${sections.map(
            (section) =>
              html`<section id="${section.id}" data-reveal>
                <h2>${section.title}</h2>
                <div class="prose">${raw(section.body)}</div>
              </section>`,
          )}
          ${
            benefits.length > 0 &&
            html`<section id="benefits" data-reveal>
              <h2>${s.benefits}</h2>
              <ul class="benefits">
                ${benefits.map((b) => html`<li>${b}</li>`)}
              </ul>
            </section>`
          }
        </article>
        <aside>
          <div class="card">
            <p class="note">${s.applyNote}</p>
            ${apply('')}
            ${
              job.contact &&
              html`<div class="contact">
                <p class="label">${s.contact}</p>
                <b>${job.contact.name}</b>
                <span>${job.contact.function}</span>
                ${job.contact.email && html`<a class="ln" href="mailto:${job.contact.email}">${job.contact.email}</a>`}
              </div>`
            }
          </div>
        </aside>
      </div>
      ${apply('mobile-apply')}`,
  })
}
