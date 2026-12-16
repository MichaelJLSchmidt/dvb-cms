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
