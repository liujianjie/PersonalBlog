import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { getAllTags, getTopTags } from '../../composables/tags'

// --------------- Pattern B: pure-function tests ---------------

describe('getTopTags(n)', () => {
  it('returns at most n entries', () => {
    const top5 = getTopTags(5)
    expect(top5.length).toBeLessThanOrEqual(5)
  })

  it('returns entries sorted by count desc', () => {
    const top10 = getTopTags(10)
    for (let i = 1; i < top10.length; i++) {
      expect(top10[i - 1].count).toBeGreaterThanOrEqual(top10[i].count)
    }
  })

  it('is a subset of getAllTags()', () => {
    const all = getAllTags()
    const top = getTopTags(5)
    for (const t of top) {
      expect(all.find((a) => a.name === t.name)).toBeTruthy()
    }
  })

  it('returns empty array when n=0', () => {
    expect(getTopTags(0)).toEqual([])
  })

  it('returns all tags when n >= total', () => {
    const all = getAllTags()
    const top = getTopTags(9999)
    expect(top.length).toBe(all.length)
  })
})

// --------------- Pattern A: source-string structure tests ---------------

const sidebarPath = path.resolve(__dirname, '..', '..', 'components', 'tag-sidebar.vue')
const sidebarSrc = readFileSync(sidebarPath, 'utf8')

describe('tag-sidebar.vue structure', () => {
  it('imports getTopTags from composables/tags', () => {
    expect(sidebarSrc).toMatch(/import\s*\{[^}]*getTopTags[^}]*\}\s*from\s*['"]@\/composables\/tags['"]/)
  })

  it('calls getTopTags(30)', () => {
    expect(sidebarSrc).toMatch(/getTopTags\s*\(\s*30\s*\)/)
  })

  it('renders tag chips with #tagName', () => {
    expect(sidebarSrc).toMatch(/#\{\{\s*t\.name\s*\}\}/)
  })

  it('renders tag count', () => {
    expect(sidebarSrc).toMatch(/\{\{\s*t\.count\s*\}\}/)
  })

  it('navigates to /pages/tag/tag on chip click', () => {
    expect(sidebarSrc).toMatch(/\/pages\/tag\/tag\?name=/)
  })

  it('uses encodeURIComponent for tag name', () => {
    expect(sidebarSrc).toMatch(/encodeURIComponent\s*\(/)
  })

  it('binds @click on each tag chip', () => {
    expect(sidebarSrc).toMatch(/@click=["']openTag\(t\.name\)["']/)
  })
})

// --------------- index.vue integration checks ---------------

const indexPath = path.resolve(__dirname, '..', '..', 'pages', 'index', 'index.vue')
const indexSrc = readFileSync(indexPath, 'utf8')

describe('index.vue sidebar integration', () => {
  it('imports TagSidebar component', () => {
    expect(indexSrc).toMatch(/import\s+TagSidebar\s+from\s+['"]@\/components\/tag-sidebar\.vue['"]/)
  })

  it('uses <TagSidebar /> in template', () => {
    expect(indexSrc).toMatch(/<TagSidebar\s*\/>/)
  })

  it('has desktop sidebar-rail with sticky positioning', () => {
    expect(indexSrc).toMatch(/\.sidebar-rail[\s\S]{0,300}position:\s*sticky/)
  })

  it('has mobile collapsible tags toggle', () => {
    expect(indexSrc).toMatch(/mobile-tags-toggle/)
  })

  it('uses sidebarExpanded ref to control mobile expand/collapse', () => {
    expect(indexSrc).toMatch(/sidebarExpanded/)
  })

  it('hides desktop sidebar below 1024px', () => {
    expect(indexSrc).toMatch(/max-width:\s*1023px[\s\S]{0,300}\.sidebar-rail[\s\S]{0,100}display:\s*none/)
  })

  it('uses CSS Grid two-column layout', () => {
    expect(indexSrc).toMatch(/grid-template-columns:\s*200px\s+1fr/)
  })
})
