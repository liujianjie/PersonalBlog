// F10-D: article-toc IntersectionObserver active-link highlighting.
// We don't simulate a full browser; assert the wiring stays in place.

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const tocPath = path.resolve(__dirname, '..', '..', 'components', 'article-toc.vue')
const src = readFileSync(tocPath, 'utf8')

describe('article-toc.vue intersection-observer wiring (F10-D)', () => {
  it('uses onMounted + onBeforeUnmount lifecycle hooks', () => {
    expect(src).toMatch(/onMounted/)
    expect(src).toMatch(/onBeforeUnmount/)
  })

  it('feature-detects window/IntersectionObserver before constructing one', () => {
    // Don't crash in SSR / non-browser test envs.
    expect(src).toMatch(/typeof window\s*===\s*['"]undefined['"]/)
    expect(src).toMatch(/typeof IntersectionObserver\s*===\s*['"]undefined['"]/)
  })

  it('tracks an activeAnchor ref and binds an active class on links', () => {
    expect(src).toMatch(/activeAnchor\s*=\s*ref/)
    expect(src).toMatch(/active:\s*item\.anchor\s*===\s*activeAnchor/)
  })

  it('disconnects the observer on unmount', () => {
    expect(src).toMatch(/observer[\s\S]{0,200}disconnect\(\)/)
  })
})
