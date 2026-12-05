import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * Asks GitHub Actions to rebuild the static site (repository_dispatch).
 * Bursts of saves are fine: the deploy workflow cancels runs that are superseded.
 */
export const requestRebuild = async (reason: string): Promise<void> => {
  const token = process.env.GITHUB_DISPATCH_TOKEN
  const repo = process.env.GITHUB_REPO
  if (!token || !repo) return

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({ event_type: 'cms-publish', client_payload: { reason } }),
    })
    if (!res.ok) console.error(`Rebuild request failed: ${res.status} ${await res.text()}`)
  } catch (error) {
    console.error('Rebuild request failed', error)
  }
}

/** Rebuilds when a document is published (or saved, for collections without drafts). */
export const rebuildOnPublish: CollectionAfterChangeHook = async ({ doc, previousDoc, collection, context }) => {
  if (context.skipRebuild) return doc
  const usesDrafts = Boolean(collection.versions && typeof collection.versions === 'object' && collection.versions.drafts)
  const isLive = !usesDrafts || doc._status === 'published'
  const wasLive = usesDrafts && previousDoc?._status === 'published'
  if (isLive || wasLive) await requestRebuild(`${collection.slug}:${doc.id}`)
  return doc
}

export const rebuildOnDelete: CollectionAfterDeleteHook = async ({ doc, collection }) => {
  await requestRebuild(`${collection.slug}:${doc.id}:deleted`)
  return doc
}

export const rebuildOnGlobalChange: GlobalAfterChangeHook = async ({ doc, global }) => {
  await requestRebuild(`global:${global.slug}`)
  return doc
}
