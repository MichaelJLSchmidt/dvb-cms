// Crawls dvbern.ch into a structured content inventory under /content.
// Respects robots.txt (team pages are disallowed there and are NOT crawled).
// Run: node crawl.mjs [--out ../../content] [--max 400] [--delay 500]
//
// Output (see content/README.md for the schema):
//   content/inventory.json            one entry per page (machine index)
//   content/inventory.csv             same, for spreadsheets
//   content/pages/<lang>/<slug>.md    page text as Markdown with YAML front matter
//   content/raw/<lang>/<slug>.html    main-content HTML (for re-parsing)
//   content/jobs/jobs.json + content/jobs/<lang>/<slug>.md

import { chromium } from 'playwright';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import { createHash } from 'node:crypto';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith('--')) acc.push([cur.slice(2), arr[i + 1]]);
    return acc;
  }, []),
);

const ORIGIN = 'https://www.dvbern.ch';
const OUT = path.resolve(args.out ?? '../../content');
const MAX_PAGES = Number(args.max ?? 400);
const DELAY_MS = Number(args.delay ?? 500);
const USER_AGENT = 'dvb-cms-content-inventory/1.0 (+https://github.com/MichaelJLSchmidt/dvb-cms)';
const SEEDS = ['/de', '/fr', '/de/karriere/jobs'];
const ASSET_EXT = /\.(pdf|jpe?g|png|gif|svg|webp|zip|docx?|xlsx?|pptx?|mp4|mp3|ics)$/i;

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
turndown.use(gfm);
turndown.remove(['script', 'style', 'noscript', 'iframe']);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha1 = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);

let disallowed = [];

/** Loads Disallow rules for User-agent: * from robots.txt. */
async function loadRobots(context) {
  const res = await context.request.get(`${ORIGIN}/robots.txt`, { timeout: 30000 });
  const lines = (await res.text()).split(/\r?\n/);
  let applies = false;
  const rules = [];
  let sitemap = null;
  for (const line of lines) {
    const [k, ...rest] = line.split(':');
    const key = k.trim().toLowerCase();
    const val = rest.join(':').trim();
    if (key === 'user-agent') applies = val === '*';
    else if (key === 'disallow' && applies && val) rules.push(val.replace(/\/$/, ''));
    else if (key === 'sitemap') sitemap = val;
  }
  return { rules: [...new Set(rules)], sitemap };
}

const isDisallowed = (p) => disallowed.some((rule) => p === rule || p.startsWith(rule + '/'));

/** Normalises a URL to the canonical form used as the inventory key, or null if out of scope. */
function normalise(href, base = ORIGIN) {
  let u;
  try {
    u = new URL(href, base);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol)) return null;
  if (u.hostname.replace(/^www\./, '') !== 'dvbern.ch') return null;
  u.protocol = 'https:';
  u.hostname = 'www.dvbern.ch';
  u.hash = '';
  // Keep the query only where it selects content (legacy insight detail URLs).
  const action = u.searchParams.get('action');
  const id = u.searchParams.get('id');
  u.search = action === 'details' && id ? `?action=details&id=${id}` : '';
  const p = decodeURI(u.pathname).replace(/\/+$/, '') || '/';
  if (isDisallowed(p) || ASSET_EXT.test(p)) return null;
  u.pathname = p;
  return u.toString();
}

function slugFor(url) {
  const u = new URL(url);
  const segs = u.pathname.split('/').filter(Boolean);
  const lang = ['de', 'fr', 'en', 'it'].includes(segs[0]) ? segs.shift() : 'xx';
  let slug = segs.join('__') || 'index';
  if (u.searchParams.get('id')) slug += `__id-${u.searchParams.get('id')}`;
  return { lang, slug: slug.replace(/[^a-z0-9_\-äöüéèàç]/gi, '-').toLowerCase() };
}

function classify(pathname) {
  const p = pathname.toLowerCase();
  const rules = [
    [/^\/(de|fr)?\/?$/, 'home'],
    [/\/karriere\/jobs\/.+|\/carriere\/(postes|emplois|jobs)\/.+/, 'job'],
    [/\/karriere\/jobs$|\/carriere\/(postes|emplois|jobs)$/, 'job-listing'],
    [/\/karriere|\/carriere/, 'career'],
    [/\/uber-uns|\/a-propos/, 'about'],
    [/\/insights\/.+|action=details/, 'insight'],
    [/\/insights$/, 'insight-listing'],
    [/\/(impressum|datenschutz|agb|mentions|protection|cg)/, 'legal'],
    [/\/support/, 'support'],
    [/\/kontakt|\/contact/, 'contact'],
    [/umleitung|redirect/, 'redirect'],
  ];
  return rules.find(([re]) => re.test(p))?.[1] ?? 'service';
}

/** Runs in the browser: extracts structured data from the rendered page. */
function extractInPage() {
  const abs = (h) => {
    try {
      return new URL(h, location.href).toString();
    } catch {
      return null;
    }
  };
  const meta = (sel) => document.querySelector(sel)?.getAttribute('content')?.trim() || null;
  const clean = (s) => (s ?? '').trim().replace(/\s+/g, ' ');

  const allLinks = [...document.querySelectorAll('a[href]')].map((a) => ({
    href: abs(a.getAttribute('href')),
    text: clean(a.innerText || a.getAttribute('aria-label') || a.querySelector('img')?.alt),
  }));
  const langSwitch = allLinks.filter((l) => /[?&]lang=(de|fr)/.test(l.href ?? ''));
  const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => ({
    lang: l.hreflang,
    href: abs(l.getAttribute('href')),
  }));
  const breadcrumb = [...document.querySelectorAll('[class*="breadcrumb"] a, nav[aria-label*="readcrumb"] a')]
    .map((a) => clean(a.innerText))
    .filter(Boolean);

  // Main content = body minus site chrome.
  const root = (document.querySelector('main') || document.body).cloneNode(true);
  root
    .querySelectorAll(
      'header, nav, footer, script, style, noscript, svg, [role="navigation"], [class*="cookie"], [id*="cookie"], [class*="breadcrumb"]',
    )
    .forEach((el) => el.remove());
  root.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', abs(a.getAttribute('href')) ?? ''));
  root.querySelectorAll('img[src]').forEach((i) => i.setAttribute('src', abs(i.getAttribute('src')) ?? ''));

  const headings = [...root.querySelectorAll('h1,h2,h3,h4')]
    .map((h) => ({ level: Number(h.tagName[1]), text: clean(h.innerText) }))
    .filter((h) => h.text);
  const images = [...root.querySelectorAll('img')]
    .map((i) => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt') ?? '' }))
    .filter((i) => i.src && !i.src.startsWith('data:'));
  const contentLinks = [...root.querySelectorAll('a[href]')].map((a) => ({
    href: a.getAttribute('href'),
    text: clean(a.innerText || a.querySelector('img')?.alt),
  }));
  const text = root.innerText.trim();

  return {
    htmlLang: document.documentElement.lang || null,
    title: document.title.trim(),
    description: meta('meta[name="description"]'),
    ogImage: meta('meta[property="og:image"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    h1: document.querySelector('h1') ? clean(document.querySelector('h1').innerText) : null,
    breadcrumb,
    headings,
    images,
    contentLinks,
    allLinks,
    langSwitch,
    alternates,
    mainHtml: root.innerHTML,
    wordCount: text ? text.split(/\s+/).length : 0,
  };
}

/** Job listing: walks h2 (department) > h3 (title) > p (teaser) > link ("mehr erfahren") in document order. */
function extractJobListInPage() {
  const jobs = [];
  let department = null;
  let current = null;
  const nodes = document.querySelectorAll('h2, h3, p, a[href]');
  for (const el of nodes) {
    if (el.closest('header, nav, footer')) continue;
    const text = el.innerText?.trim().replace(/\s+/g, ' ') ?? '';
    if (el.tagName === 'H2') {
      department = text;
      current = null;
    } else if (el.tagName === 'H3') {
      current = { title: text, department, teaser: '' };
    } else if (el.tagName === 'P' && current && !el.querySelector('a') && !current.teaser) {
      current.teaser = text;
    } else if (el.tagName === 'A' && current && /mehr erfahren|en savoir plus/i.test(text) && /jobportal\.abaservices\.ch\/job-advertisement|\/karriere\/jobs\/.+/.test(el.href)) {
      jobs.push({
        ...current,
        workload: current.title.match(/\d{2,3}\s*[-–]\s*\d{2,3}\s*%|\d{2,3}\s*%/)?.[0]?.replace(/\s+/g, '') ?? null,
        url: el.href,
        external: !el.href.includes('dvbern.ch'),
      });
      current = null;
    }
  }
  return jobs;
}

function yaml(obj) {
  const esc = (v) => JSON.stringify(v ?? null);
  return Object.entries(obj)
    .map(([k, v]) =>
      Array.isArray(v) ? `${k}:${v.length ? '\n' + v.map((x) => `  - ${esc(x)}`).join('\n') : ' []'}` : `${k}: ${esc(v)}`,
    )
    .join('\n');
}

async function write(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
}

async function sitemapUrls(context, url) {
  try {
    const xml = await (await context.request.get(url, { timeout: 30000 })).text();
    return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  } catch (e) {
    console.warn('sitemap failed:', e.message);
    return [];
  }
}

const mdFromHtml = (html) => turndown.turndown(html).replace(/\n{3,}/g, '\n\n').trim();

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ userAgent: USER_AGENT, locale: 'de-CH' });
  const page = await context.newPage();

  const robots = await loadRobots(context);
  disallowed = robots.rules;
  console.log('robots disallow:', disallowed);

  for (const dir of ['pages', 'raw', 'jobs']) await rm(path.join(OUT, dir), { recursive: true, force: true });

  const fromSitemap = robots.sitemap ? await sitemapUrls(context, robots.sitemap) : [];
  console.log(`sitemap: ${fromSitemap.length} urls`);
  const queue = [...new Set([...SEEDS.map((s) => ORIGIN + s), ...fromSitemap].map((u) => normalise(u)).filter(Boolean))];
  const seen = new Set(queue);
  const inventory = [];
  const redirects = [];
  const externalLinks = new Map();
  const jobList = [];

  while (queue.length && inventory.length < MAX_PAGES) {
    const url = queue.shift();
    let res;
    try {
      res = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    } catch (e) {
      const msg = e.message.split('\n')[0];
      if (/Download is starting/.test(msg)) {
        inventory.push({ url, status: 'download', type: 'document' });
        continue;
      }
      inventory.push({ url, status: 'error', type: 'error', error: msg });
      console.warn('ERR', url, e.message.split('\n')[0]);
      continue;
    }
    const status = res?.status() ?? 0;
    const finalUrl = normalise(page.url());
    if (!finalUrl) continue; // redirected out of scope
    if (finalUrl !== url) {
      redirects.push({ from: url, to: finalUrl, status });
      if (seen.has(finalUrl)) continue;
      seen.add(finalUrl);
    }
    if (status >= 400) {
      inventory.push({ url: finalUrl, status, type: 'error' });
      continue;
    }

    const d = await page.evaluate(extractInPage);
    const { lang, slug } = slugFor(finalUrl);
    const u = new URL(finalUrl);
    const type = classify(u.pathname + u.search);
    const markdown = mdFromHtml(d.mainHtml);
    const pageFile = `pages/${lang}/${slug}.md`;
    const rawFile = `raw/${lang}/${slug}.html`;
    const otherLang = d.alternates.find((a) => a.lang !== lang)?.href ?? d.langSwitch.find((l) => !l.href.includes(`lang=${lang}`))?.href;

    const entry = {
      id: `${lang}:${slug}`,
      url: finalUrl,
      path: u.pathname + u.search,
      lang: d.htmlLang?.slice(0, 2) || lang,
      type,
      status,
      title: d.title,
      h1: d.h1,
      description: d.description,
      ogImage: d.ogImage,
      canonical: d.canonical,
      breadcrumb: d.breadcrumb,
      headings: d.headings,
      wordCount: d.wordCount,
      imageCount: d.images.length,
      images: d.images,
      internalLinks: [...new Set(d.contentLinks.map((l) => normalise(l.href)).filter(Boolean))],
      externalLinks: [...new Set(d.contentLinks.map((l) => l.href).filter((h) => h && /^https?:/.test(h) && !h.includes('dvbern.ch')))],
      alternateLangUrl: otherLang ?? null,
      contentHash: sha1(markdown),
      file: pageFile,
      rawFile,
    };
    inventory.push(entry);
    entry.externalLinks.forEach((h) => externalLinks.set(h, (externalLinks.get(h) ?? 0) + 1));

    const fm = yaml({
      id: entry.id,
      url: entry.url,
      lang: entry.lang,
      type,
      title: d.title,
      h1: d.h1,
      description: d.description,
      breadcrumb: d.breadcrumb,
      wordCount: d.wordCount,
      contentHash: entry.contentHash,
      crawledAt: new Date().toISOString(),
    });
    await write(path.join(OUT, pageFile), `---\n${fm}\n---\n\n${markdown}\n`);
    await write(path.join(OUT, rawFile), d.mainHtml);

    if (type === 'job-listing') {
      jobList.push(...(await page.evaluate(extractJobListInPage)).map((j) => ({ ...j, lang, sourceUrl: finalUrl })));
    }

    for (const l of d.allLinks) {
      const n = normalise(l.href);
      if (n && !seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
    }
    console.log(`[${inventory.length}] ${status} ${type.padEnd(15)} ${finalUrl}`);
    await sleep(DELAY_MS);
  }

  // Job details: internal job pages are already in pages/; external portal ads are rendered here.
  const jobs = [];
  for (const j of jobList) {
    const jobSlug = j.external
      ? (j.title ?? 'job').toLowerCase().replace(/[^a-z0-9äöü]+/g, '-').replace(/^-|-$/g, '')
      : slugFor(j.url).slug;
    let detail = null;
    if (j.external) {
      try {
        await page.goto(j.url, { waitUntil: 'networkidle', timeout: 60000 });
        await page.waitForSelector('h1, h2', { timeout: 15000 }).catch(() => {});
        await sleep(1500);
        const html = await page.evaluate(() => {
          const r = (document.querySelector('main') || document.body).cloneNode(true);
          r.querySelectorAll('header, nav, footer, script, style, noscript, svg, [class*="cookie"]').forEach((e) => e.remove());
          return r.innerHTML;
        });
        detail = mdFromHtml(html);
      } catch (e) {
        console.warn('job detail failed', j.url, e.message.split('\n')[0]);
      }
      await sleep(DELAY_MS);
    }
    const file = detail ? `jobs/${j.lang}/${jobSlug}.md` : j.external ? null : `pages/${j.lang}/${jobSlug}.md`;
    const job = { id: `${j.lang}:${jobSlug}`, ...j, file };
    jobs.push(job);
    if (detail) {
      const fm = yaml({ id: job.id, title: j.title, department: j.department, workload: j.workload, url: j.url, lang: j.lang });
      await write(path.join(OUT, file), `---\n${fm}\n---\n\n${detail}\n`);
    }
  }

  const pages = inventory.filter((p) => p.status === 200);
  const count = (key) => pages.reduce((a, p) => ({ ...a, [p[key]]: (a[p[key]] ?? 0) + 1 }), {});
  const summary = {
    generatedAt: new Date().toISOString(),
    origin: ORIGIN,
    robotsDisallow: disallowed,
    pageCount: pages.length,
    documentCount: inventory.filter((p) => p.status === 'download').length,
    errorCount: inventory.filter((p) => p.status !== 200 && p.status !== 'download').length,
    byType: count('type'),
    byLang: count('lang'),
    jobCount: jobs.length,
    truncated: queue.length > 0,
  };

  await write(path.join(OUT, 'inventory.json'), JSON.stringify({ summary, pages: inventory, redirects }, null, 2));
  await write(path.join(OUT, 'jobs/jobs.json'), JSON.stringify(jobs, null, 2));
  await write(
    path.join(OUT, 'external-links.json'),
    JSON.stringify([...externalLinks].sort((a, b) => b[1] - a[1]).map(([url, n]) => ({ url, count: n })), null, 2),
  );
  const cols = ['id', 'url', 'lang', 'type', 'status', 'title', 'h1', 'description', 'wordCount', 'imageCount', 'alternateLangUrl', 'file'];
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  await write(
    path.join(OUT, 'inventory.csv'),
    [cols.join(','), ...inventory.map((p) => cols.map((c) => csvEsc(p[c])).join(','))].join('\n') + '\n',
  );

  console.log(JSON.stringify(summary, null, 2));
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
