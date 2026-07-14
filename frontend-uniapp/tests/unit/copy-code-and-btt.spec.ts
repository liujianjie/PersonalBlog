import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { renderMarkdown } from '../../composables/markdown'

// --------------- copy-code button: rendered output ---------------

describe('copy-code button in rendered markdown', () => {
  it('renders a copy button inside code blocks', () => {
    const html = renderMarkdown('```js\nconsole.log("hi")\n```')
    expect(html).toContain('copy-code-btn')
    expect(html).toContain('复制')
  })

  it('stores raw code text in data-code attribute', () => {
    const html = renderMarkdown('```\nhello world\n```')
    expect(html).toContain('data-code="hello world"')
  })

  it('escapes HTML special chars in data-code', () => {
    const html = renderMarkdown('```\n<div class="x">&</div>\n```')
    expect(html).toContain('data-code=')
    expect(html).not.toContain('data-code="<div')
  })

  it('adds code-block-wrapper class to pre', () => {
    const html = renderMarkdown('```py\nprint(1)\n```')
    expect(html).toContain('code-block-wrapper')
  })
})

// --------------- copy-code: post.vue wiring ---------------

const postPath = path.resolve(__dirname, '..', '..', 'pages', 'post', 'post.vue')
const postSrc = readFileSync(postPath, 'utf8')

describe('post.vue copy-code wiring', () => {
  it('registers delegated click handler for .copy-code-btn', () => {
    expect(postSrc).toMatch(/\.copy-code-btn/)
  })

  it('uses navigator.clipboard.writeText', () => {
    expect(postSrc).toMatch(/navigator\.clipboard\.writeText/)
  })

  it('has CSS for copy-code-btn with opacity transition', () => {
    expect(postSrc).toMatch(/\.copy-code-btn[\s\S]{0,500}opacity:\s*0/)
  })

  it('shows button on pre hover', () => {
    expect(postSrc).toMatch(/pre:hover\s+\.copy-code-btn[\s\S]{0,100}opacity:\s*1/)
  })
})

// --------------- back-to-top component ---------------

const bttPath = path.resolve(__dirname, '..', '..', 'components', 'back-to-top.vue')
const bttSrc = readFileSync(bttPath, 'utf8')

describe('back-to-top.vue structure', () => {
  it('uses window.scrollY to determine visibility', () => {
    expect(bttSrc).toMatch(/window\.scrollY/)
  })

  it('calls window.scrollTo with smooth behavior', () => {
    expect(bttSrc).toMatch(/window\.scrollTo\(\{[^}]*behavior:\s*['"]smooth['"]/)
  })

  it('has a scroll threshold constant', () => {
    expect(bttSrc).toMatch(/THRESHOLD/)
  })

  it('adds scroll listener on mount', () => {
    expect(bttSrc).toMatch(/addEventListener\s*\(\s*['"]scroll['"]/)
  })

  it('removes scroll listener on unmount', () => {
    expect(bttSrc).toMatch(/removeEventListener\s*\(\s*['"]scroll['"]/)
  })

  it('is position fixed at bottom-right', () => {
    expect(bttSrc).toMatch(/position:\s*fixed/)
    expect(bttSrc).toMatch(/bottom:/)
    expect(bttSrc).toMatch(/right:/)
  })

  it('conditionally renders with v-if="visible"', () => {
    expect(bttSrc).toMatch(/v-if=["']visible["']/)
  })
})

describe('post.vue back-to-top integration', () => {
  it('imports BackToTop component', () => {
    expect(postSrc).toMatch(/import\s+BackToTop\s+from\s+['"]@\/components\/back-to-top\.vue['"]/)
  })

  it('uses <BackToTop /> in template', () => {
    expect(postSrc).toMatch(/<BackToTop\s*\/>/)
  })
})
