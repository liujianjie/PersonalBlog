import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const postPagePath = path.resolve(__dirname, '..', '..', 'pages', 'post', 'post.vue')
const src = readFileSync(postPagePath, 'utf8')

describe('post markdown request URL', () => {
  it('encodes reserved characters such as # before fetching mdFile', () => {
    expect(src).toMatch(/import\s+\{\s*urlEncodePath\s*\}/)
    expect(src).toMatch(/fetch\(urlEncodePath\(p\.mdFile\)\)/)
  })
})
