import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(__dirname, '..', '..')
const read = (...parts: string[]) => readFileSync(path.join(root, ...parts), 'utf8')

describe('H5 navigation shell', () => {
  const pages = JSON.parse(read('pages.json'))
  const header = read('components', 'site-header.vue')

  it('uses the custom site header instead of rendering a duplicate native bar', () => {
    expect(pages.globalStyle.navigationStyle).toBe('custom')
  })

  it('links the header to the series index', () => {
    expect(header).toMatch(/function\s+goSeries/)
    expect(header).toMatch(/\/pages\/series\/series/)
    expect(header).toMatch(/>合集</)
  })

  it('wraps the mobile header and lets search shrink without horizontal overflow', () => {
    expect(header).toMatch(/@media\s*\(max-width:\s*640px\)[\s\S]*flex-wrap:\s*wrap/)
    expect(header).toMatch(/@media\s*\(max-width:\s*640px\)[\s\S]*\.actions[\s\S]*width:\s*100%/)
    expect(header).toMatch(/:deep\(\.search-box\)[\s\S]*min-width:\s*0/)
  })
})

describe('keyboard and screen-reader access', () => {
  const interactiveFiles = [
    read('components', 'site-header.vue'),
    read('components', 'search-box.vue'),
    read('components', 'post-card.vue'),
    read('components', 'tag-sidebar.vue'),
    read('pages', 'index', 'index.vue'),
    read('pages', 'series', 'series.vue'),
    read('pages', 'tag', 'tag.vue'),
    read('pages', 'post', 'post.vue'),
    read('pages', 'search', 'search.vue'),
    read('pages', 'category', 'category.vue'),
    read('pages', 'about', 'about.vue'),
    read('components', 'back-to-top.vue')
  ]

  it('gives custom click targets button semantics and keyboard activation', () => {
    for (const src of interactiveFiles) {
      expect(src).toMatch(/role="button"/)
      expect(src).toMatch(/tabindex="0"/)
      expect(src).toMatch(/@keydown\.(enter|space)/)
    }
  })

  it('labels the search input and uses the search input type', () => {
    const search = read('components', 'search-box.vue')
    expect(search).toMatch(/type="search"/)
    expect(search).toMatch(/aria-label="搜索文章"/)
  })

  it('allows browser zoom and provides visible keyboard focus styles', () => {
    const html = read('index.html')
    const layout = read('styles', 'layout.css')
    expect(html).not.toMatch(/user-scalable=no/)
    expect(layout).toMatch(/:focus-visible/)
  })
})
