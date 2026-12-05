/** Prepares dist/web/browser for GitHub Pages: 404 page, Web Components demo, no Jekyll. */
import { cpSync, copyFileSync, existsSync, writeFileSync } from 'node:fs'

const site = new URL('../dist/web/browser/', import.meta.url)
const elements = new URL('../dist/elements/browser/', import.meta.url)

copyFileSync(new URL('404/index.html', site), new URL('404.html', site))
writeFileSync(new URL('.nojekyll', site), '')
if (existsSync(elements)) {
  cpSync(elements, new URL('elements/', site), { recursive: true })
  copyFileSync(new URL('./elements-demo.html', import.meta.url), new URL('elements/index.html', site))
}
console.log('Pages output ready: dist/web/browser')
