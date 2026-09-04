import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')

describe('collection cards under category filters', () => {
  it('collapses series when the home technical category is selected', () => {
    const source = readFileSync(resolve(root, 'pages/index/index.vue'), 'utf8')

    expect(source).toContain('collapseSeriesFeed(scopedPosts)')
  })

  it('renders collection and standalone sections on the category page', () => {
    const source = readFileSync(resolve(root, 'pages/category/category.vue'), 'utf8')

    expect(source).toContain('const seriesItems = computed')
    expect(source).toContain('技术合集')
    expect(source).toContain('单篇文章')
    expect(source).toContain("it.kind === 'series'")
  })

  it('groups the collection index into readable topic sections', () => {
    const source = readFileSync(resolve(root, 'pages/series/series.vue'), 'utf8')

    expect(source).toContain('const seriesGroups = computed')
    expect(source).toContain('group.postCount')
    expect(source).toContain('group.series')
  })
})
