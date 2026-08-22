import { Marked } from 'marked'
import hljs from 'highlight.js/lib/core'
import cpp from 'highlight.js/lib/languages/cpp'
import csharp from 'highlight.js/lib/languages/csharp'
import glsl from 'highlight.js/lib/languages/glsl'
import javascript from 'highlight.js/lib/languages/javascript'
import markedKatex from 'marked-katex-extension'
import { urlEncodePath } from './url-encode'

hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('csharp', csharp)
hljs.registerLanguage('glsl', glsl)
hljs.registerLanguage('javascript', javascript)

const marked = new Marked({
  gfm: true,
  breaks: false
})

// KaTeX (F8): inline `$...$` and block `$$...$$`. throwOnError keeps a
// bad expression from blowing up the whole page; katex emits a red
// error span instead.
marked.use(markedKatex({ throwOnError: false }))

marked.use({
  renderer: {
    image({ href, title, text }) {
      // urlEncodePath is a path-segment encoder. Applying it to an absolute
      // URL would encode `:` to `%3A`, breaking the scheme (`https:` -> `https%3A`)
      // and turning the URL into a relative path. Skip encoding for any
      // absolute / protocol-relative / data URL.
      const isAbsolute = !!href && /^(https?:|data:|\/\/)/i.test(href)
      const safeHref = !href ? '' : isAbsolute ? href : urlEncodePath(href)
      const safeText = (text || '').replace(/"/g, '&quot;')
      const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : ''
      return `<img src="${safeHref}" alt="${safeText}"${titleAttr} loading="lazy" />`
    },
    code({ text, lang }) {
      const requested = (lang || '').trim().split(/\s+/)[0]
      const language = requested && hljs.getLanguage(requested) ? requested : 'plaintext'
      let highlighted: string
      try {
        highlighted = language === 'plaintext'
          ? escapeHtml(text)
          : hljs.highlight(text, { language, ignoreIllegals: true }).value
      } catch {
        highlighted = escapeHtml(text)
      }
      return `<pre class="hljs code-block-wrapper"><button class="copy-code-btn" type="button" data-code="${escapeAttr(text)}">复制</button><code class="hljs language-${language}">${highlighted}</code></pre>\n`
    }
  }
})

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function renderMarkdown(md: string): string {
  if (!md) return ''
  return marked.parse(md) as string
}
