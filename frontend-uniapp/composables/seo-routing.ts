export interface LocationLike {
  pathname: string
}

export interface HistoryLike {
  state: unknown
  replaceState(state: unknown, unused: string, url?: string | URL | null): void
}

declare global {
  interface Window {
    __SEO_POST_ID__?: string
  }
}

let preparedPostId: string | null = null

export function canonicalPostPath(postId: string): string {
  return `/post/${encodeURIComponent(postId)}/`
}

/**
 * Capture a static SEO permalink before the application mounts. App.vue
 * consumes the id during launch and lets uni-app perform its own navigation.
 */
export function prepareSeoPostRoute(
  locationLike?: LocationLike,
  _historyLike?: HistoryLike
): string | null {
  if (!locationLike) {
    if (typeof window === 'undefined') return null
    locationLike = window.location
  }

  const match = /^\/post\/([^/]+)\/?$/.exec(locationLike.pathname)
  if (!match) return null

  let postId: string
  try {
    postId = decodeURIComponent(match[1])
  } catch {
    return null
  }
  if (!postId) return null

  preparedPostId = postId
  return postId
}

/** Consume the launch target once so later app lifecycle events do not repeat it. */
export function consumeSeoPostId(): string | null {
  const inlinePostId = typeof window === 'undefined'
    ? null
    : window.__SEO_POST_ID__ ?? null
  const postId = preparedPostId ?? inlinePostId
  preparedPostId = null
  if (typeof window !== 'undefined') delete window.__SEO_POST_ID__
  return postId
}

/** Keep the clean permalink visible after uni-app has resolved the route. */
export function restoreSeoPostRoute(postId: string): void {
  if (typeof window === 'undefined') return
  window.history.replaceState(
    window.history.state,
    '',
    canonicalPostPath(postId)
  )
}
