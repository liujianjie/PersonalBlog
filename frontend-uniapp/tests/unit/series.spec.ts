// Tests for F4 (SPEC §13.7 DoD #17): series field + composable +
// home-page collapse behavior.

import { describe, it, expect } from 'vitest'
import {
  getAllSeries,
  postsBySeries,
  collapseSeriesFeed,
  seriesContextForPost
} from '../../composables/series'
import { posts } from '../../data/posts'

describe('posts.ts series migration', () => {
  it('Addressable series has 15 posts', () => {
    const adr = posts.filter((p) => p.series === 'Addressable')
    expect(adr.length).toBe(15)
  })

  it('every Addressable post has a 1-based seriesOrder in [1, 15]', () => {
    const adr = posts.filter((p) => p.series === 'Addressable')
    for (const p of adr) {
      expect(p.seriesOrder).toBeGreaterThanOrEqual(1)
      expect(p.seriesOrder).toBeLessThanOrEqual(15)
    }
  })

  it('Addressable seriesOrder values are unique (no duplicates)', () => {
    const orders = posts
      .filter((p) => p.series === 'Addressable')
      .map((p) => p.seriesOrder)
    const set = new Set(orders)
    expect(set.size).toBe(orders.length)
  })

  it('all 27 LearnOpenGL posts belong to the LearnOpenGL series', () => {
    const learnOpenGL = posts.filter((p) => p.title.startsWith('LearnOpenGL-'))
    expect(learnOpenGL).toHaveLength(27)
    expect(learnOpenGL.every((p) => p.series === 'LearnOpenGL')).toBe(true)
  })

  it('LearnOpenGL has a unique continuous seriesOrder from 1 to 27', () => {
    const orders = posts
      .filter((p) => p.series === 'LearnOpenGL')
      .map((p) => p.seriesOrder)
      .sort((a, b) => (a ?? 0) - (b ?? 0))
    expect(orders).toEqual(Array.from({ length: 27 }, (_, i) => i + 1))
  })

  it('non-series posts keep series undefined', () => {
    const nonSeries = posts.filter((p) => !p.series)
    expect(nonSeries.length).toBeGreaterThan(0)
  })
})

describe('getAllSeries', () => {
  it('returns at least the Addressable series', () => {
    const all = getAllSeries()
    expect(all.some((s) => s.name === 'Addressable')).toBe(true)
  })

  it('Addressable entry reports count = 15', () => {
    const adr = getAllSeries().find((s) => s.name === 'Addressable')
    expect(adr?.count).toBe(15)
  })

  it('every entry has a non-empty latestDate', () => {
    for (const s of getAllSeries()) {
      expect(s.latestDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})

describe('postsBySeries', () => {
  it('Addressable returns 15 posts in seriesOrder asc', () => {
    const list = postsBySeries('Addressable')
    expect(list.length).toBe(15)
    for (let i = 1; i < list.length; i++) {
      const prev = list[i - 1].seriesOrder ?? 0
      const cur = list[i].seriesOrder ?? 0
      expect(cur).toBeGreaterThanOrEqual(prev)
    }
  })

  it('seriesOrder 1 is first, seriesOrder 15 is last', () => {
    const list = postsBySeries('Addressable')
    expect(list[0].seriesOrder).toBe(1)
    expect(list[list.length - 1].seriesOrder).toBe(15)
  })

  it('LearnOpenGL follows tutorial order from 1.4 through 5.1', () => {
    const list = postsBySeries('LearnOpenGL')
    expect(list).toHaveLength(27)
    expect(list[0].title).toBe('LearnOpenGL-1.4.三角形')
    expect(list[list.length - 1].title).toBe('LearnOpenGL-5.1Blinn-Phong')
  })

  it('unknown series returns empty array', () => {
    expect(postsBySeries('nonexistent-series')).toEqual([])
  })
})

describe('seriesContextForPost', () => {
  it('returns previous and next posts for a middle tutorial', () => {
    const current = posts.find((p) => p.series === 'LearnOpenGL' && p.seriesOrder === 2)!
    const context = seriesContextForPost(current)

    expect(context?.name).toBe('LearnOpenGL')
    expect(context?.position).toBe(2)
    expect(context?.count).toBe(27)
    expect(context?.previous?.seriesOrder).toBe(1)
    expect(context?.next?.seriesOrder).toBe(3)
  })

  it('does not wrap at either end of a series', () => {
    const first = posts.find((p) => p.series === 'Addressable' && p.seriesOrder === 1)!
    const last = posts.find((p) => p.series === 'Addressable' && p.seriesOrder === 15)!

    expect(seriesContextForPost(first)?.previous).toBeNull()
    expect(seriesContextForPost(last)?.next).toBeNull()
  })

  it('returns null for a standalone post', () => {
    const standalone = posts.find((p) => !p.series)!
    expect(seriesContextForPost(standalone)).toBeNull()
  })
})

describe('collapseSeriesFeed', () => {
  it('Addressable contributes exactly one feed item, kind=series', () => {
    const feed = collapseSeriesFeed()
    const adr = feed.filter(
      (it) => it.kind === 'series' && it.name === 'Addressable'
    )
    expect(adr.length).toBe(1)
  })

  it('Addressable series item reports count = 15', () => {
    const feed = collapseSeriesFeed()
    const adr = feed.find(
      (it) => it.kind === 'series' && it.name === 'Addressable'
    )
    expect(adr?.kind === 'series' && adr.count).toBe(15)
  })

  it('LearnOpenGL contributes one series card with 27 posts', () => {
    const feed = collapseSeriesFeed()
    const learnOpenGL = feed.filter(
      (it) => it.kind === 'series' && it.name === 'LearnOpenGL'
    )
    expect(learnOpenGL).toHaveLength(1)
    expect(learnOpenGL[0].kind === 'series' && learnOpenGL[0].count).toBe(27)
  })

  it('total feed items = (non-series posts) + (number of series)', () => {
    const feed = collapseSeriesFeed()
    const nonSeriesPostCount = posts.filter((p) => !p.series).length
    const seriesNameCount = new Set(
      posts.filter((p) => p.series).map((p) => p.series!)
    ).size
    expect(feed.length).toBe(nonSeriesPostCount + seriesNameCount)
  })

  it('collapsed feed length is strictly less than total post count', () => {
    // Otherwise the collapse provides no benefit.
    const feed = collapseSeriesFeed()
    expect(feed.length).toBeLessThan(posts.length)
  })

  it('representative for Addressable is the latest-date post in the series', () => {
    const feed = collapseSeriesFeed()
    const adr = feed.find(
      (it) => it.kind === 'series' && it.name === 'Addressable'
    )
    expect(adr?.kind).toBe('series')
    if (adr?.kind === 'series') {
      const adrPosts = posts.filter((p) => p.series === 'Addressable')
      const maxDate = adrPosts.reduce(
        (m, p) => (p.date > m ? p.date : m),
        adrPosts[0].date
      )
      expect(adr.representative.date).toBe(maxDate)
    }
  })
})
