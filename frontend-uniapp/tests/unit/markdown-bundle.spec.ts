import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const source = readFileSync(resolve(process.cwd(), 'composables/markdown.ts'), 'utf8')

describe('markdown syntax highlighter bundle', () => {
  it('uses the Highlight.js core build instead of bundling every language', () => {
    expect(source).toContain("from 'highlight.js/lib/core'")
    expect(source).not.toMatch(/from ['"]highlight\.js['"]/)
  })

  it.each(['cpp', 'csharp', 'glsl', 'javascript'])(
    'registers the %s grammar used by this blog',
    (language) => {
      expect(source).toContain(`highlight.js/lib/languages/${language}`)
      expect(source).toContain(`registerLanguage('${language}'`)
    }
  )
})
