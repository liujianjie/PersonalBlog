import { posts } from '@/data/posts'
import type { Post } from '@/types'

export interface SeriesEntry {
  /** Series name, e.g. 'Addressable'. */
  name: string
  /** Number of posts in the series. */
  count: number
  /** Latest date among the series posts (for sorting series cards). */
  latestDate: string
}

export interface SeriesGroup {
  key: string
  label: string
  series: SeriesEntry[]
  postCount: number
}

const SERIES_GROUP_DEFINITIONS = [
  { key: 'cpp-engine', label: 'C++ 与游戏引擎', names: ['Hazel', 'C++ Primer 第5版'] },
  { key: 'graphics', label: '图形与渲染', names: ['LearnOpenGL'] },
  { key: 'unity', label: 'Unity 开发', names: ['Addressable', 'Unity 与 C# 笔记'] },
  {
    key: 'languages-platforms',
    label: '编程语言与平台',
    names: ['数据结构与算法', 'Python 学习笔记', '微信小程序开发', 'Android 开发']
  },
  { key: 'projects', label: '项目实践', names: ['课程设计作品'] }
] as const

/** All series with at least one post, sorted by latestDate desc then name. */
export function getAllSeries(): SeriesEntry[] {
  const map = new Map<string, { count: number; latestDate: string }>()
  for (const p of posts) {
    if (!p.series) continue
    const cur = map.get(p.series)
    if (!cur) {
      map.set(p.series, { count: 1, latestDate: p.date })
    } else {
      cur.count += 1
      if (p.date > cur.latestDate) cur.latestDate = p.date
    }
  }
  return [...map.entries()]
    .map(([name, { count, latestDate }]) => ({ name, count, latestDate }))
    .sort(
      (a, b) =>
        (a.latestDate < b.latestDate ? 1 : a.latestDate > b.latestDate ? -1 : 0) ||
        a.name.localeCompare(b.name)
    )
}

/** Posts in the given series, sorted by seriesOrder asc.
 *  Posts without seriesOrder fall back to date desc. */
export function postsBySeries(name: string): Post[] {
  return posts
    .filter((p) => p.series === name)
    .sort((a, b) => {
      const ao = a.seriesOrder ?? Number.MAX_SAFE_INTEGER
      const bo = b.seriesOrder ?? Number.MAX_SAFE_INTEGER
      if (ao !== bo) return ao - bo
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0
    })
}

/** Collections grouped into a small set of navigable technical directions. */
export function getSeriesGroups(): SeriesGroup[] {
  const allSeries = getAllSeries()
  const byName = new Map(allSeries.map((entry) => [entry.name, entry]))
  const assigned = new Set<string>()

  const groups: SeriesGroup[] = SERIES_GROUP_DEFINITIONS.map((definition) => {
    const series = definition.names
      .map((name) => byName.get(name))
      .filter((entry): entry is SeriesEntry => Boolean(entry))

    series.forEach((entry) => assigned.add(entry.name))
    return {
      key: definition.key,
      label: definition.label,
      series,
      postCount: series.reduce((sum, entry) => sum + entry.count, 0)
    }
  }).filter((group) => group.series.length > 0)

  const uncategorized = allSeries.filter((entry) => !assigned.has(entry.name))
  if (uncategorized.length > 0) {
    groups.push({
      key: 'other',
      label: '其他合集',
      series: uncategorized,
      postCount: uncategorized.reduce((sum, entry) => sum + entry.count, 0)
    })
  }

  return groups
}

export interface SeriesContext {
  name: string
  position: number
  count: number
  previous: Post | null
  next: Post | null
}

/** Navigation context for a post inside an ordered series. */
export function seriesContextForPost(post: Post): SeriesContext | null {
  if (!post.series) return null

  const seriesPosts = postsBySeries(post.series)
  const index = seriesPosts.findIndex((candidate) => candidate.id === post.id)
  if (index < 0) return null

  return {
    name: post.series,
    position: index + 1,
    count: seriesPosts.length,
    previous: seriesPosts[index - 1] ?? null,
    next: seriesPosts[index + 1] ?? null
  }
}

/** "Collapse" feed: posts in a series fold to a single representative
 *  (the latest one), so the home grid shows a series card instead of
 *  N near-duplicate cards. Posts without a series pass through unchanged.
 *
 *  Returns either the raw Post or a SeriesGroup placeholder. */
export type FeedItem =
  | { kind: 'post'; post: Post }
  | { kind: 'series'; name: string; representative: Post; count: number }

export function collapseSeriesFeed(sourcePosts: Post[] = posts): FeedItem[] {
  // Group by series; pick the latest post per series as the representative.
  const seenSeries = new Set<string>()
  const items: FeedItem[] = []
  // Posts already sorted later -> first by date here:
  const sorted = [...sourcePosts].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  )
  for (const p of sorted) {
    if (!p.series) {
      items.push({ kind: 'post', post: p })
      continue
    }
    if (seenSeries.has(p.series)) continue
    seenSeries.add(p.series)
    const seriesPosts = sourcePosts.filter((q) => q.series === p.series)
    items.push({
      kind: 'series',
      name: p.series,
      representative: p,
      count: seriesPosts.length
    })
  }
  return items
}
