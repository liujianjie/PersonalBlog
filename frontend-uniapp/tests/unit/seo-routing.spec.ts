import { describe, expect, it, vi } from 'vitest'
import {
  canonicalPostPath,
  consumeSeoPostId,
  prepareSeoPostRoute
} from '../../composables/seo-routing'

describe('canonicalPostPath()', () => {
  it('returns an encoded clean permalink', () => {
    expect(canonicalPostPath('中文 id')).toBe('/post/%E4%B8%AD%E6%96%87%20id/')
  })
})

describe('prepareSeoPostRoute()', () => {
  it('queues a clean static URL for uni-app navigation after launch', () => {
    const replaceState = vi.fn()
    const id = prepareSeoPostRoute(
      { pathname: '/post/article-1/' },
      { state: { key: 1 }, replaceState }
    )

    expect(id).toBe('article-1')
    expect(replaceState).not.toHaveBeenCalled()
    expect(consumeSeoPostId()).toBe('article-1')
    expect(consumeSeoPostId()).toBeNull()
  })

  it('leaves unrelated routes unchanged', () => {
    const replaceState = vi.fn()
    expect(prepareSeoPostRoute(
      { pathname: '/pages/about/about' },
      { state: null, replaceState }
    )).toBeNull()
    expect(replaceState).not.toHaveBeenCalled()
  })
})
