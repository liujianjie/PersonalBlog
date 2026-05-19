// Table of contents extraction for article pages (F10-B).
//
// Given the rendered Markdown HTML, extract h2 / h3 entries in document
// order while injecting stable id attributes on each heading so the TOC
// can scroll to them. Single-pass to keep injection and the returned
// toc list in sync.
//
// `demoteH1ToH2` is a shim for legacy markdown that uses `#` as a
// section marker (Hazel CSDN imports do this) — the article page already
// renders the post title in its own <h1>, so any in-body <h1> conflicts
// visually and falls outside our TOC contract. Demoting them to <h2>
// keeps the TOC useful without rewriting hundreds of imported posts.

export interface TocItem {
  level: 2 | 3
  text: string
  anchor: string
}

export interface ExtractTocResult {
  html: string
  toc: TocItem[]
}

const HEADING_RE = /<(h[23])(\s[^>]*)?>([\s\S]*?)<\/\1>/gi
const H1_RE = /<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi

export function demoteH1ToH2(html: string): string {
  return html.replace(H1_RE, (_m, attrs: string | undefined, inner: string) => {
    return `<h2${attrs || ''}>${inner}</h2>`
  })
}

export function extractToc(html: string): ExtractTocResult {
  const toc: TocItem[] = []
  const used = new Map<string, number>()

  const out = html.replace(HEADING_RE, (_match, tag: string, attrs: string | undefined, inner: string) => {
    const level = tag.toLowerCase() === 'h2' ? 2 : 3
    const text = stripInlineTags(inner).trim()
    const baseAnchor = slugify(text)
    const anchor = uniqueAnchor(baseAnchor, used)
    toc.push({ level: level as 2 | 3, text, anchor })

    const attrsStr = attrs || ''
    if (/\sid=/i.test(attrsStr)) {
      // Heading already has an id — leave it alone.
      return `<${tag}${attrsStr}>${inner}</${tag}>`
    }
    return `<${tag}${attrsStr} id="${anchor}">${inner}</${tag}>`
  })

  return { html: out, toc }
}

export function slugify(text: string): string {
  const trimmed = (text || '').trim()
  if (!trimmed) return fallbackHash('')

  // Lowercase ASCII slug: keep [a-z0-9], collapse other runs to '-'.
  const ascii = trimmed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  if (ascii) return ascii
  // Non-ASCII (e.g. CJK) — fall back to a stable short hash so anchor
  // is URL-safe and deterministic across renders.
  return fallbackHash(trimmed)
}

function stripInlineTags(s: string): string {
  return s.replace(/<[^>]+>/g, '')
}

function uniqueAnchor(base: string, used: Map<string, number>): string {
  const n = used.get(base) ?? 0
  used.set(base, n + 1)
  return n === 0 ? base : `${base}-${n + 1}`
}

function fallbackHash(s: string): string {
  // Deterministic 32-bit DJB2 hash, base36-encoded. Stable across
  // renders for the same input. Good enough for anchor disambiguation.
  let h = 5381
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) | 0
  }
  return `h-${(h >>> 0).toString(36)}`
}
