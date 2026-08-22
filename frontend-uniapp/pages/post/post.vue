<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onLoad, onUnload } from '@dcloudio/uni-app'
import SiteHeader from '@/components/site-header.vue'
import GiscusComments from '@/components/giscus-comments.vue'
import ArticleToc from '@/components/article-toc.vue'
import BackToTop from '@/components/back-to-top.vue'
import { posts } from '@/data/posts'
import { renderMarkdown } from '@/composables/markdown'
import { urlEncodePath } from '@/composables/url-encode'
import { seriesContextForPost } from '@/composables/series'
import { extractToc, demoteH1ToH2, type TocItem } from '@/composables/toc'
import {
  applyMetaTags,
  buildPostMetaTags,
  buildPostStructuredData,
  buildPostUrl,
  clearAppliedMetaTags,
  siteMetaConfig
} from '@/composables/meta-tags'
import { restoreSeoPostRoute } from '@/composables/seo-routing'
import type { Post } from '@/types'

const post = ref<Post | null>(null)
const html = ref('')
const toc = ref<TocItem[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const tagList = computed(() => post.value?.tags ?? [])
const seriesContext = computed(() => post.value ? seriesContextForPost(post.value) : null)

// TOC only shows on long-form articles. Floor: at least 3 h2 sections.
// Short posts get no TOC noise.
const showToc = computed(() =>
  toc.value.filter((t) => t.level === 2).length >= 3
)

onLoad((options) => {
  const id = options?.id ? String(options.id) : ''
  if (!id) {
    error.value = '缺少文章 id'
    loading.value = false
    return
  }
  const found = posts.find((p) => p.id === id)
  if (!found) {
    error.value = `找不到文章 id=${id}`
    loading.value = false
    return
  }
  post.value = found
  applyMetaTags(buildPostMetaTags(found, siteMetaConfig), {
    title: `${found.title} — ${siteMetaConfig.siteName}`,
    canonicalUrl: buildPostUrl(found.id, siteMetaConfig.baseUrl),
    structuredData: buildPostStructuredData(found, siteMetaConfig)
  })
  restoreSeoPostRoute(found.id)
  void loadContent(found)
})

onUnload(() => {
  clearAppliedMetaTags()
  document.removeEventListener('click', handleCopyClick)
})

async function loadContent(p: Post) {
  loading.value = true
  error.value = null
  try {
    let raw = ''
    if (p.content) {
      raw = renderMarkdown(p.content)
    } else if (p.mdFile) {
      const res = await fetch(urlEncodePath(p.mdFile))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const md = await res.text()
      raw = renderMarkdown(md)
    } else {
      throw new Error('文章既无 content 也无 mdFile')
    }
    const result = extractToc(demoteH1ToH2(raw))
    html.value = result.html
    toc.value = result.toc
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    loading.value = false
  }
}

function openTag(tag: string, e: Event) {
  e.stopPropagation()
  uni.navigateTo({ url: `/pages/tag/tag?name=${encodeURIComponent(tag)}` })
}

function openPost(id: string) {
  uni.navigateTo({ url: `/pages/post/post?id=${encodeURIComponent(id)}` })
}

function openSeries(name: string) {
  uni.navigateTo({ url: `/pages/series/series?name=${encodeURIComponent(name)}` })
}

onMounted(() => {
  document.addEventListener('click', handleCopyClick)
})

function handleCopyClick(e: Event) {
  const btn = (e.target as HTMLElement).closest('.copy-code-btn') as HTMLElement | null
  if (!btn) return
  const code = btn.getAttribute('data-code') ?? ''
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = '已复制'
    setTimeout(() => { btn.textContent = '复制' }, 1500)
  })
}
</script>

<template>
  <view class="page-shell">
    <SiteHeader />
    <view class="page-container">
      <view v-if="error" class="state error">
        <text>{{ error }}</text>
      </view>
      <view v-else-if="loading" class="state">
        <text>加载中…</text>
      </view>
      <view v-else-if="post" class="article-layout">
        <article class="article">
          <header class="article-head">
            <h1 class="title">{{ post.title }}</h1>
            <view class="meta">
              <text>{{ post.date }}</text>
              <text class="dot">·</text>
              <text>{{ post.author }}</text>
              <text class="dot">·</text>
              <text>{{ post.readTime }} min read</text>
            </view>
            <view class="tags" v-if="tagList.length">
              <view
                v-for="tag in tagList"
                :key="tag"
                class="tag"
                role="button"
                tabindex="0"
                :aria-label="`查看标签：${tag}`"
                @click="openTag(tag, $event)"
                @keydown.enter="openTag(tag, $event)"
                @keydown.space.prevent="openTag(tag, $event)"
              >#{{ tag }}</view>
            </view>
          </header>
          <view class="markdown-body" v-html="html" />
          <nav v-if="seriesContext" class="series-navigation" aria-label="合集文章导航">
            <view class="series-navigation__head">
              <view
                class="series-navigation__link"
                role="button"
                tabindex="0"
                :aria-label="`查看 ${seriesContext.name} 合集`"
                @click="openSeries(seriesContext.name)"
                @keydown.enter="openSeries(seriesContext.name)"
                @keydown.space.prevent="openSeries(seriesContext.name)"
              >{{ seriesContext.name }} 合集</view>
              <text>{{ seriesContext.position }} / {{ seriesContext.count }}</text>
            </view>
            <view class="series-navigation__posts">
              <view
                v-if="seriesContext.previous"
                class="series-navigation__post"
                role="button"
                tabindex="0"
                :aria-label="`上一篇：${seriesContext.previous.title}`"
                @click="openPost(seriesContext.previous.id)"
                @keydown.enter="openPost(seriesContext.previous.id)"
                @keydown.space.prevent="openPost(seriesContext.previous.id)"
              >
                <text class="series-navigation__label">上一篇</text>
                <text>{{ seriesContext.previous.title }}</text>
              </view>
              <view
                v-if="seriesContext.next"
                class="series-navigation__post series-navigation__post--next"
                role="button"
                tabindex="0"
                :aria-label="`下一篇：${seriesContext.next.title}`"
                @click="openPost(seriesContext.next.id)"
                @keydown.enter="openPost(seriesContext.next.id)"
                @keydown.space.prevent="openPost(seriesContext.next.id)"
              >
                <text class="series-navigation__label">下一篇</text>
                <text>{{ seriesContext.next.title }}</text>
              </view>
            </view>
          </nav>
          <GiscusComments :term="post.id" />
        </article>
        <ArticleToc v-if="showToc" :items="toc" class="article-toc-slot" />
      </view>
      <BackToTop />
    </view>
  </view>
</template>

<style scoped>
.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.page-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
  width: 100%;
}
.state {
  padding: 40px 0;
  color: var(--muted);
  text-align: center;
}
.state.error {
  color: #dc2626;
}
.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}
@media (min-width: 1024px) {
  .article-layout {
    grid-template-columns: minmax(0, 1fr) 220px;
  }
}
.article-toc-slot {
  display: none;
}
@media (min-width: 1024px) {
  .article-toc-slot {
    display: block;
  }
}
.article-head {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}
.title {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: 700;
  color: var(--fg);
  line-height: 1.3;
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13px;
  color: var(--muted);
}
.dot {
  opacity: 0.5;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.tag {
  font-size: 12px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  padding: 2px 8px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s;
}
.tag:hover {
  background: color-mix(in srgb, var(--accent) 25%, transparent);
}
.series-navigation {
  margin: 40px 0 24px;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}
.series-navigation__head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 13px;
}
.series-navigation__link {
  color: var(--accent);
  font-weight: 600;
  cursor: pointer;
}
.series-navigation__posts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.series-navigation__post {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 12px;
  border-radius: 8px;
  background: var(--code-bg);
  color: var(--fg);
  cursor: pointer;
  overflow-wrap: anywhere;
}
.series-navigation__post--next {
  grid-column: 2;
  text-align: right;
}
.series-navigation__post:hover {
  color: var(--accent);
}
.series-navigation__label {
  color: var(--muted);
  font-size: 12px;
}
@media (max-width: 640px) {
  .page-container {
    padding: 24px 16px;
  }
  .title {
    font-size: 26px;
  }
  .series-navigation__posts {
    grid-template-columns: 1fr;
  }
  .series-navigation__post--next {
    grid-column: 1;
    text-align: left;
  }
}
</style>

<style>
/* Markdown body styles - global so v-html children pick them up */
.markdown-body {
  color: var(--fg);
  line-height: 1.75;
  font-size: 16px;
  /* uni-app <view> defaults user-select: none across the board to avoid
   * mobile mis-touch. Override here so readers can copy article text. */
  user-select: text;
  -webkit-user-select: text;
}
.markdown-body * {
  user-select: text;
  -webkit-user-select: text;
}
.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4 {
  margin: 1.5em 0 0.6em;
  font-weight: 600;
  color: var(--fg);
}
.markdown-body h1 { font-size: 1.8em; }
.markdown-body h2 { font-size: 1.5em; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
.markdown-body h3 { font-size: 1.25em; }
.markdown-body p {
  margin: 0.8em 0;
}
.markdown-body ul {
  list-style: disc;
  padding-left: 1.5em;
  margin: 0.8em 0;
}
.markdown-body ol {
  list-style: decimal;
  padding-left: 1.5em;
  margin: 0.8em 0;
}
.markdown-body li {
  margin: 0.3em 0;
}
.markdown-body a {
  color: var(--accent);
  text-decoration: none;
}
.markdown-body a:hover {
  text-decoration: underline;
}
.markdown-body img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  margin: 1em 0;
}
.markdown-body code {
  background: var(--code-bg);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
}
.markdown-body pre {
  background: var(--code-bg);
  padding: 16px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1em 0;
  position: relative;
}
.markdown-body pre .copy-code-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 10px;
  font-size: 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  color: var(--muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.15s, border-color 0.15s;
}
.markdown-body pre:hover .copy-code-btn {
  opacity: 1;
}
.markdown-body pre .copy-code-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.markdown-body pre code {
  background: transparent;
  padding: 0;
  font-size: 0.85em;
}
.markdown-body blockquote {
  border-left: 4px solid var(--accent);
  padding: 0.2em 1em;
  margin: 1em 0;
  color: var(--muted);
  background: color-mix(in srgb, var(--accent) 5%, transparent);
}
.markdown-body table {
  border-collapse: collapse;
  margin: 1em 0;
  width: 100%;
}
.markdown-body th,
.markdown-body td {
  border: 1px solid var(--border);
  padding: 8px 12px;
  text-align: left;
}
.markdown-body th {
  background: var(--code-bg);
  font-weight: 600;
}
.markdown-body hr {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2em 0;
}
</style>
