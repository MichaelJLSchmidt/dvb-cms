// @ts-check

/** «80–100 %», «100 %» or null. @param {{ workloadMin: number | null, workloadMax: number | null }} job */
export const workload = ({ workloadMin: min, workloadMax: max }) => {
  if (!min && !max) return null
  return !min || !max || min === max ? `${min || max} %` : `${min}–${max} %`
}

/** Initials for a portrait placeholder. @param {string} name */
export const initials = (name) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

/** Plain text from CMS HTML, e.g. for meta descriptions. @param {string} htmlText @param {number} [max] */
export const plainText = (htmlText, max = 160) =>
  htmlText
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

/** «1. Dezember 2026» / «1 décembre 2026». @param {string} iso @param {string} locale */
export const longDate = (iso, locale) =>
  new Intl.DateTimeFormat(locale === 'fr' ? 'fr-CH' : 'de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Zurich' }).format(new Date(iso))

/** «1,2 MB». @param {number | null | undefined} bytes */
export const fileSize = (bytes) => {
  if (!bytes) return ''
  const mb = bytes / 1024 / 1024
  return mb >= 1 ? `${mb.toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}
