import { describe, expect, it } from 'vitest'
import {
  buildRobotsTxt,
  buildRss,
  buildSitemap,
  renderHomeDocument,
  renderPostDocument
  // @ts-expect-error - .mjs without typings; runtime shape is tested here.
} from '../../scripts/gen-seo-pages.mjs'

const shell = `<!doctype html>
<html lang="zh-CN"><head>
  <script type="module" src="/assets/app.js"></script>
  <title>Personal Blog</title>
  <meta name="description" content="default">
  <link rel="canonical" href="https://blog.multilab.cc/">
  <meta property="og:title" content="Personal Blog">
</head><body><div id="app"></div></body></html>`

const posts = [{
  id: 'article-1',
  title: 'A & B <指南>',
  excerpt: '摘要 & 介绍',
  date: '2024-02-03',
  tags: ['Unity', 'OpenGL'],
  author: '刘建杰',
  readTime: 5,
  category: 'tech',
  content: '# 正文\n\n安全内容。\n\n<script>alert("x")</script>'
}]

describe('SEO discovery files', () => {
  it('uses clean canonical post URLs in sitemap and RSS', () => {
    const sitemap = buildSitemap(posts)
    const rss = buildRss(posts)

    expect(sitemap).toContain('https://blog.multilab.cc/post/article-1/')
    expect(rss).toContain('https://blog.multilab.cc/post/article-1/')
    expect(sitemap).not.toContain('/pages/post/post?id=')
    expect(rss).not.toContain('/pages/post/post?id=')
  })

  it('advertises the root sitemap from robots.txt', () => {
    expect(buildRobotsTxt()).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://blog.multilab.cc/sitemap.xml\n'
    )
  })
})

describe('static HTML rendering', () => {
  it('renders crawlable home links to canonical post URLs', () => {
    const html = renderHomeDocument(shell, posts)

    expect(html).toContain('href="/post/article-1/"')
    expect(html).toContain('A &amp; B &lt;指南&gt;')
    expect(html).toContain('application/ld+json')
  })

  it('renders complete article metadata, JSON-LD and visible body fallback', () => {
    const html = renderPostDocument(shell, posts[0], posts[0].content)

    expect(html).toContain('<title>A &amp; B &lt;指南&gt; — Personal Blog</title>')
    expect(html).toContain('href="https://blog.multilab.cc/post/article-1/"')
    expect(html).toContain('property="og:type" content="article"')
    expect(html).toContain('"@type":"BlogPosting"')
    expect(html).toContain('<h1>A &amp; B &lt;指南&gt;</h1>')
    expect(html).toContain('<h2>正文</h2>')
    expect(html).not.toContain('<script>alert("x")</script>')
  })

  it('keeps the app mount and hashed application entry intact', () => {
    const html = renderPostDocument(shell, posts[0], posts[0].content)

    expect(html).toContain('<div id="app"></div>')
    expect(html).toContain('src="/assets/app.js"')
  })

  it('bridges the clean permalink before the application entry executes', () => {
    const html = renderPostDocument(shell, posts[0], posts[0].content)
    const bridgeIndex = html.indexOf('__SEO_POST_ID__')
    const appIndex = html.indexOf('src="/assets/app.js"')

    expect(bridgeIndex).toBeGreaterThan(-1)
    expect(bridgeIndex).toBeLessThan(appIndex)
  })
})
