// F10-B: composables/toc.ts contract — slugify + extractToc.
// extractToc takes rendered markdown HTML, injects stable id attrs on
// h2/h3, and returns the TOC list. Single-pass so injection and toc
// stay in sync.

import { describe, it, expect } from 'vitest'
import { slugify, extractToc, demoteH1ToH2 } from '../../composables/toc'

describe('slugify (F10-B)', () => {
  it('lowercases and connects ASCII words with dashes', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('strips punctuation', () => {
    expect(slugify('Foo, Bar! Baz?')).toBe('foo-bar-baz')
  })

  it('falls back to a hash prefix when text is non-ASCII (e.g. CJK)', () => {
    const out = slugify('合集功能介绍')
    // We don't pin the exact hash; assert the shape.
    expect(out).toMatch(/^h-[a-z0-9]+$/)
  })

  it('returns a non-empty stable string for the same input', () => {
    expect(slugify('合集功能介绍')).toBe(slugify('合集功能介绍'))
  })

  it('handles empty / whitespace input by returning a fallback', () => {
    expect(slugify('')).toMatch(/^h-/)
    expect(slugify('   ')).toMatch(/^h-/)
  })
})

describe('extractToc (F10-B)', () => {
  it('returns empty toc and untouched html when no h2/h3 present', () => {
    const html = '<p>just paragraph</p><h1>title</h1><h4>deep</h4>'
    const { html: out, toc } = extractToc(html)
    expect(toc).toEqual([])
    expect(out).toBe(html)
  })

  it('injects id attr and collects level + text + anchor for h2', () => {
    const html = '<h2>Hello World</h2><p>body</p>'
    const { html: out, toc } = extractToc(html)
    expect(toc).toEqual([
      { level: 2, text: 'Hello World', anchor: 'hello-world' }
    ])
    expect(out).toContain('<h2 id="hello-world">Hello World</h2>')
  })

  it('handles mixed h2/h3 in document order', () => {
    const html = '<h2>A</h2><h3>A.1</h3><h3>A.2</h3><h2>B</h2>'
    const { toc } = extractToc(html)
    expect(toc.map(t => `${t.level}:${t.text}`)).toEqual([
      '2:A', '3:A.1', '3:A.2', '2:B'
    ])
  })

  it('disambiguates duplicate headings with -2, -3 suffix', () => {
    const html = '<h2>Setup</h2><h2>Setup</h2><h2>Setup</h2>'
    const { toc, html: out } = extractToc(html)
    expect(toc.map(t => t.anchor)).toEqual(['setup', 'setup-2', 'setup-3'])
    expect(out).toContain('id="setup"')
    expect(out).toContain('id="setup-2"')
    expect(out).toContain('id="setup-3"')
  })

  it('strips inline tags from heading text but keeps anchor stable', () => {
    const html = '<h2>Foo <code>bar</code> baz</h2>'
    const { toc } = extractToc(html)
    expect(toc[0].text).toBe('Foo bar baz')
    expect(toc[0].anchor).toBe('foo-bar-baz')
  })

  it('works with CJK headings via hash fallback', () => {
    const html = '<h2>合集功能</h2><h3>使用方法</h3>'
    const { toc, html: out } = extractToc(html)
    expect(toc).toHaveLength(2)
    expect(toc[0].anchor).toMatch(/^h-/)
    expect(out).toContain(`id="${toc[0].anchor}"`)
    expect(out).toContain(`id="${toc[1].anchor}"`)
  })

  it('preserves existing attributes on the heading tag', () => {
    const html = '<h2 class="custom">Topic</h2>'
    const { html: out } = extractToc(html)
    expect(out).toContain('class="custom"')
    expect(out).toContain('id="topic"')
  })
})

describe('demoteH1ToH2 (F10-B fix)', () => {
  it('rewrites <h1>...</h1> to <h2>...</h2>', () => {
    expect(demoteH1ToH2('<h1>Foo</h1>')).toBe('<h2>Foo</h2>')
  })

  it('preserves attributes when demoting', () => {
    expect(demoteH1ToH2('<h1 class="x">Foo</h1>')).toBe('<h2 class="x">Foo</h2>')
  })

  it('leaves h2 / h3 alone', () => {
    const html = '<h2>A</h2><h3>B</h3>'
    expect(demoteH1ToH2(html)).toBe(html)
  })

  it('handles multiple h1 in one document', () => {
    const html = '<h1>A</h1><p>x</p><h1>B</h1>'
    expect(demoteH1ToH2(html)).toBe('<h2>A</h2><p>x</p><h2>B</h2>')
  })

  it('compose with extractToc: legacy h1-as-section markdown gets a TOC', () => {
    const html = '<h1>前言</h1><h1>实现</h1><h2>关键代码</h2><h1>效果</h1>'
    const { toc } = extractToc(demoteH1ToH2(html))
    expect(toc.map(t => `${t.level}:${t.text}`)).toEqual([
      '2:前言', '2:实现', '2:关键代码', '2:效果'
    ])
  })
})
