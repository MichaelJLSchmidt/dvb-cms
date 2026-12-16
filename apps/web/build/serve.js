// @ts-check
/**
 * Local preview: serves dist/ on http://localhost:4200 and rebuilds when src/ changes.
 * `npm run dev`. No dependencies.
 */
import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const port = Number(process.env['PORT'] ?? 4200)
/** @type {Record<string, string>} */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.json': 'application/json',
}

const rebuild = () => spawn(process.execPath, [join(root, 'build/build.js')], { stdio: 'inherit' })

/** @type {ReturnType<typeof setTimeout> | undefined} */
let pending
watch(join(root, 'src'), { recursive: true }, () => {
  clearTimeout(pending)
  pending = setTimeout(rebuild, 120)
})

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(
    /^(\.\.[/\\])+/,
    '',
  )
  const candidates = extname(path) ? [path] : [join(path, 'index.html'), `${path}.html`]
  for (const candidate of candidates) {
    try {
      const body = await readFile(join(dist, candidate))
      res.writeHead(200, { 'content-type': TYPES[extname(candidate)] ?? 'application/octet-stream' })
      return res.end(body)
    } catch {}
  }
  res.writeHead(404, { 'content-type': TYPES['.html'] })
  res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'))
}).listen(port, () => console.log(`Preview on http://localhost:${port}/de (rebuilds on change)`))

rebuild()
