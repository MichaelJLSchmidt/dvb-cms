/**
 * Preview pictures for the CMS block picker («Block hinzufügen»): renders every block with sample
 * content (build/block-samples.js) and photographs it into apps/cms/public/blocks/<slug>.jpg (3:2).
 * Run after changing how a block looks: `npm run previews` (needs Playwright installed globally).
 */
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

// Playwright is not a dependency of the site: use the one installed on the machine
const { chromium } = createRequire(import.meta.url)('playwright')

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const out = join(root, '../cms/public/blocks')
mkdirSync(out, { recursive: true })

const build = spawnSync(process.execPath, ['build/build.js'], { cwd: root, env: { ...process.env, PREVIEWS: '1', BASE_PATH: '/' }, stdio: 'inherit' })
if (build.status) process.exit(build.status)
const { blockSamples } = await import('../build/block-samples.js')
const { Content } = await import('../src/lib/content.js')
const slugs = Object.keys(blockSamples(new Content(JSON.parse(readFileSync(join(root, 'src/content/content.json'), 'utf8')))))

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const server = createServer((req, res) => {
  let file = join(dist, decodeURIComponent((req.url ?? '/').split('?')[0]))
  try {
    if (statSync(file).isDirectory()) file = join(file, 'index.html')
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  } catch {
    res.writeHead(404).end()
  }
}).listen(0)
const base = `http://localhost:${server.address().port}`

const WIDTH = 1280
const HEIGHT = (WIDTH * 2) / 3
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: WIDTH, height: 1000 }, deviceScaleFactor: 0.5 })
// a still picture: no entrance motion, everything revealed, header out of the way
await page.addInitScript(() => sessionStorage.setItem('dv', '1'))
for (const slug of slugs) {
  await page.goto(`${base}/_blocks/${slug}/`, { waitUntil: 'load' })
  await page.addStyleTag({
    content: `dv-site-header, dv-site-footer { display: none !important }
      *, *::before, *::after { animation-delay: -10s !important; animation-play-state: paused !important; transition: none !important }
      [data-reveal] { opacity: 1 !important; transform: none !important }
      dv-hero .card { min-height: ${HEIGHT - 40}px !important }
      main { padding: ${HEIGHT}px 0 !important }`,
  })
  await page.waitForTimeout(700)
  const el = page.locator('main > *').first()
  const box = await el.boundingBox()
  if (!box) continue
  // short blocks sit in the middle of the frame, tall ones show their top
  const top = Math.round(box.height < HEIGHT ? box.y - (HEIGHT - box.height) / 2 : box.y)
  await page.setViewportSize({ width: WIDTH, height: Math.ceil(Math.max(top + HEIGHT, 1000)) })
  await page.screenshot({ path: join(out, `${slug}.jpg`), type: 'jpeg', quality: 82, clip: { x: 0, y: top, width: WIDTH, height: HEIGHT } })
  await page.setViewportSize({ width: WIDTH, height: 1000 })
  console.log(`blocks/${slug}.jpg`)
}
await browser.close()
server.close()
