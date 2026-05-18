// F10-A: post detail page (pages/post/post.vue) footer tag chips must be
// clickable and navigate to the tag listing. Mirrors the F2 contract on
// post-card.vue. Source-string regex tests so we don't have to mount the
// uni-app SFC against a fake runtime.

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const postPath = path.resolve(__dirname, '..', '..', 'pages', 'post', 'post.vue')
const src = readFileSync(postPath, 'utf8')

describe('pages/post/post.vue tag chip click behavior (F10-A)', () => {
  it('defines an openTag handler that stops event propagation', () => {
    expect(src).toMatch(/function\s+openTag[\s\S]{0,200}stopPropagation/)
  })

  it('openTag navigates to /pages/tag/tag with encoded tag name', () => {
    expect(src).toMatch(/\/pages\/tag\/tag\?name=\$\{encodeURIComponent\(tag\)\}/)
  })

  it('each footer tag chip binds @click to openTag', () => {
    expect(src).toMatch(/@click=["']openTag\(tag,\s*\$event\)["']/)
  })

  it('footer tag chips render as <view> not <text> so click reliably fires', () => {
    // <text> in uni-app H5 maps to <span> which can have flaky click
    // semantics inside flex containers; we want <view> for chip semantics
    // consistent with post-card.vue.
    expect(src).toMatch(/<view\s+v-for=["']tag in tagList["'][^>]*class=["']tag["']/)
  })
})
