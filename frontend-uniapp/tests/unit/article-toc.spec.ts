// F10-C: article-toc component + post.vue integration contract.
// Source-string regex locks for component shape and integration; the
// extraction logic is already covered by toc.spec.ts.

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const tocComponentPath = path.resolve(__dirname, '..', '..', 'components', 'article-toc.vue')
const postPath = path.resolve(__dirname, '..', '..', 'pages', 'post', 'post.vue')

describe('components/article-toc.vue (F10-C)', () => {
  const src = readFileSync(tocComponentPath, 'utf8')

  it('declares a typed items prop using TocItem', () => {
    expect(src).toMatch(/defineProps[\s\S]{0,200}items:\s*TocItem\[\]/)
  })

  it('renders one nav anchor per toc item with href="#<anchor>"', () => {
    // The href binding pulls anchor off each toc item.
    expect(src).toMatch(/v-for=["']item in items["']/)
    expect(src).toMatch(/:href=["']`#\$\{item\.anchor\}`["']/)
  })

  it('distinguishes h2 vs h3 entries via level-based class binding', () => {
    expect(src).toMatch(/`level-\$\{item\.level\}`/)
  })

  it('uses position: sticky in component scoped style', () => {
    expect(src).toMatch(/position:\s*sticky/)
  })
})

describe('pages/post/post.vue toc integration (F10-C)', () => {
  const src = readFileSync(postPath, 'utf8')

  it('imports extractToc from composables/toc', () => {
    expect(src).toMatch(/from ['"]@\/composables\/toc['"]/)
  })

  it('imports article-toc component', () => {
    expect(src).toMatch(/from ['"]@\/components\/article-toc\.vue['"]/)
  })

  it('uses extractToc on the rendered html so headings get ids', () => {
    expect(src).toMatch(/extractToc\(/)
  })

  it('only shows TOC when there are at least 3 h2 entries', () => {
    // Threshold logic is inline (computed/ref) — assert presence of
    // the 3-h2 floor so a future tweak doesn't quietly drop the rule.
    expect(src).toMatch(/level\s*===\s*2[\s\S]{0,80}length\s*>=\s*3|>=\s*3[\s\S]{0,40}level\s*===\s*2/)
  })

  it('renders <ArticleToc> in the template guarded by showToc', () => {
    expect(src).toMatch(/<ArticleToc[\s\S]{0,80}v-if=["']showToc["']/)
  })
})
