// Build-time static rendering for search engines and no-JavaScript readers.
// Uses the already-built uni-app shell, then adds equivalent crawlable content
// next to #app. JavaScript users still get the existing interactive app.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { Marked } from 'marked'
import { parsePostsTs } from './gen-search-index.mjs'

export const SITE = {
  baseUrl: 'https://blog.multilab.cc',
  name: 'Personal Blog',
  description: '技术笔记 · Unity / OpenGL / 计算机基础',
  image: 'https://blog.multilab.cc/static/images/og-default.png',
  author: '刘建杰'
}

const marked = new Marked({ gfm: true, breaks: false })

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(value) {
  return escapeHtml(value)
}

function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function postPath(postId) {
  return `/post/${encodeURIComponent(String(postId))}/`
}

function postUrl(postId) {
  return `${SITE.baseUrl}${postPath(postId)}`
}

function absoluteUrl(input) {
  if (!input) return SITE.image
  if (/^https?:\/\//i.test(input)) return input
  const pathname = input.startsWith('/') ? input : `/${input}`
  return `${SITE.baseUrl}${pathname.split('/').map(encodeURIComponent).join('/')}`
}

function postStructuredData(post) {
  const url = postUrl(post.id)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.coverImage)],
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    keywords: post.tags,
    inLanguage: 'zh-CN',
    mainEntityOfPage: url,
    url
  }
}

function stripSeoHead(shell) {
  return shell
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\b(?=[^>]*(?:name|property)=["'](?:description|robots|og:[^"']+|twitter:[^"']+|article:[^"']+)["'])[^>]*>\s*/gi, '')
    .replace(/<link\b(?=[^>]*rel=["'](?:canonical|alternate)["'])[^>]*>\s*/gi, '')
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi, '')
}

const earlyBootstrap = `    <script id="seo-route-bootstrap">(function(){
      document.documentElement.classList.add('js')
      var match=location.pathname.match(/^\\/post\\/([^/]+)\\/?$/)
      if(!match)return
      try{
        var postId=decodeURIComponent(match[1])
        window.__SEO_POST_ID__=postId
      }catch(error){}
    })()</script>`

function injectHead(shell, head) {
  return stripSeoHead(shell)
    .replace(/<head(\b[^>]*)>/i, `<head$1>\n${earlyBootstrap}`)
    .replace('</head>', `${head}\n  </head>`)
}

function injectStaticContent(shell, content) {
  const mount = '<div id="app"></div>'
  if (!shell.includes(mount)) {
    throw new Error('Built index.html does not contain the expected #app mount')
  }
  return shell.replace(mount, `${content}\n    ${mount}`)
}

function commonHead(title, description, canonical, extra = '') {
  return `    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="alternate" type="application/rss+xml" title="${SITE.name} RSS" href="${SITE.baseUrl}/feed.xml" />
${extra}
    <style id="seo-prerender-style">
      .js #seo-prerender{display:none}
      #seo-prerender{max-width:960px;margin:0 auto;padding:32px 24px;color:#172033;font:16px/1.75 system-ui,sans-serif}
      #seo-prerender a{color:#2563eb}#seo-prerender article{margin-bottom:28px}
      #seo-prerender img{max-width:100%;height:auto}#seo-prerender pre{overflow:auto}
    </style>`
}

export function renderHomeDocument(shell, posts) {
  const sorted = [...posts].sort((a, b) => String(b.date).localeCompare(String(a.date)))
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.baseUrl}/`,
    description: SITE.description,
    inLanguage: 'zh-CN',
    publisher: { '@type': 'Person', name: SITE.author }
  }
  const extra = `    <meta property="og:type" content="website" />
    <meta property="og:title" content="${SITE.name}" />
    <meta property="og:description" content="${escapeHtml(SITE.description)}" />
    <meta property="og:url" content="${SITE.baseUrl}/" />
    <meta property="og:image" content="${SITE.image}" />
    <meta property="og:site_name" content="${SITE.name}" />
    <meta property="og:locale" content="zh_CN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${SITE.name}" />
    <meta name="twitter:description" content="${escapeHtml(SITE.description)}" />
    <meta name="twitter:image" content="${SITE.image}" />
    <script type="application/ld+json">${safeJson(website)}</script>`
  const list = sorted.map((post) => `      <article>
        <h2><a href="${postPath(post.id)}">${escapeHtml(post.title)}</a></h2>
        <p>${escapeHtml(post.excerpt)}</p>
        <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
      </article>`).join('\n')
  const fallback = `    <main id="seo-prerender">
      <h1>${SITE.name}</h1>
      <p>${escapeHtml(SITE.description)}</p>
${list}
    </main>`
  return injectStaticContent(
    injectHead(shell, commonHead(SITE.name, SITE.description, `${SITE.baseUrl}/`, extra)),
    fallback
  )
}

function sanitizeArticleHtml(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<(?:iframe|object|embed)\b[\s\S]*?<\/(?:iframe|object|embed)>/gi, '')
    .replace(/\s(?:on\w+|srcdoc)\s*=\s*(["']).*?\1/gi, '')
    .replace(/\s(href|src)\s*=\s*(["'])\s*(?:javascript|data:text\/html):.*?\2/gi, ' $1="#"')
    .replace(/<h1(\b[^>]*)>/gi, '<h2$1>')
    .replace(/<\/h1>/gi, '</h2>')
}

export function renderPostDocument(shell, post, markdown) {
  const url = postUrl(post.id)
  const image = absoluteUrl(post.coverImage)
  const structuredData = postStructuredData(post)
  const tags = Array.isArray(post.tags) ? post.tags : []
  const extra = `    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(post.title)}" />
    <meta property="og:description" content="${escapeHtml(post.excerpt)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta property="og:site_name" content="${SITE.name}" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="article:published_time" content="${escapeHtml(post.date)}" />
    <meta property="article:author" content="${escapeHtml(post.author)}" />
${tags.map((tag) => `    <meta property="article:tag" content="${escapeHtml(tag)}" />`).join('\n')}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(post.title)}" />
    <meta name="twitter:description" content="${escapeHtml(post.excerpt)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <script type="application/ld+json">${safeJson(structuredData)}</script>`
  const articleBody = sanitizeArticleHtml(marked.parse(String(markdown ?? '')))
  const fallback = `    <main id="seo-prerender">
      <article>
        <header>
          <p><a href="/">${SITE.name}</a></p>
          <h1>${escapeHtml(post.title)}</h1>
          <p>${escapeHtml(post.excerpt)}</p>
          <p><span>${escapeHtml(post.author)}</span> · <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time></p>
        </header>
        <div class="seo-article-body">${articleBody}</div>
      </article>
    </main>`
  return injectStaticContent(
    injectHead(shell, commonHead(`${post.title} — ${SITE.name}`, post.excerpt, url, extra)),
    fallback
  )
}

export function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE.baseUrl}/sitemap.xml\n`
}

export function buildSitemap(posts) {
  const urls = [
    `  <url>\n    <loc>${SITE.baseUrl}/</loc>\n  </url>`,
    ...posts.map((post) => `  <url>\n    <loc>${postUrl(post.id)}</loc>\n    <lastmod>${escapeXml(post.date)}</lastmod>\n  </url>`)
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

function rssDate(date) {
  const parsed = new Date(`${date}T00:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? new Date(0).toUTCString() : parsed.toUTCString()
}

export function buildRss(posts) {
  const items = [...posts]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl(post.id)}</link>
      <guid isPermaLink="true">${postUrl(post.id)}</guid>
      <pubDate>${rssDate(post.date)}</pubDate>
      <dc:creator>${escapeXml(post.author)}</dc:creator>
${(post.tags ?? []).map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n')}
      <description>${escapeXml(post.excerpt)}</description>
    </item>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE.baseUrl}/</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>zh-cn</language>
    <atom:link href="${SITE.baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}

async function loadPostMarkdown(frontendRoot, post) {
  if (post.content) return post.content
  if (!post.mdFile) return ''
  const relativePath = post.mdFile.replace(/^\/+/, '')
  return readFile(path.join(frontendRoot, relativePath), 'utf8')
}

export async function generateSeoPages(frontendRoot, buildDir) {
  const postsSource = await readFile(path.join(frontendRoot, 'data', 'posts.ts'), 'utf8')
  const posts = parsePostsTs(postsSource)
  const shellPath = path.join(buildDir, 'index.html')
  const shell = await readFile(shellPath, 'utf8')

  await writeFile(shellPath, renderHomeDocument(shell, posts), 'utf8')
  for (const post of posts) {
    const segment = encodeURIComponent(String(post.id)).replace(/\./g, '%2E')
    const outDir = path.join(buildDir, 'post', segment)
    await mkdir(outDir, { recursive: true })
    const markdown = await loadPostMarkdown(frontendRoot, post)
    await writeFile(path.join(outDir, 'index.html'), renderPostDocument(shell, post, markdown), 'utf8')
  }

  const sitemap = buildSitemap(posts)
  const rss = buildRss(posts)
  const robots = buildRobotsTxt()
  await writeFile(path.join(buildDir, 'sitemap.xml'), sitemap, 'utf8')
  await writeFile(path.join(buildDir, 'feed.xml'), rss, 'utf8')
  await writeFile(path.join(buildDir, 'robots.txt'), robots, 'utf8')
  const staticDir = path.join(buildDir, 'static')
  await mkdir(staticDir, { recursive: true })
  await writeFile(path.join(staticDir, 'sitemap.xml'), sitemap, 'utf8')
  await writeFile(path.join(staticDir, 'feed.xml'), rss, 'utf8')

  return { postCount: posts.length }
}

async function main() {
  const here = path.dirname(fileURLToPath(import.meta.url))
  const frontendRoot = path.resolve(here, '..')
  const buildDir = path.join(frontendRoot, 'dist', 'build', 'h5')
  const result = await generateSeoPages(frontendRoot, buildDir)
  console.log(`[gen-seo-pages] rendered home + ${result.postCount} posts`)
}

const invokedDirect = process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])

if (invokedDirect) {
  main().catch((error) => {
    console.error('[gen-seo-pages] failed:', error)
    process.exit(1)
  })
}
