<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SiteHeader from '@/components/site-header.vue'
import PostCard from '@/components/post-card.vue'
import {
  CATEGORY_LABELS,
  postsByCategory,
  isValidCategory
} from '@/composables/categories'
import { collapseSeriesFeed } from '@/composables/series'
import type { PostCategory } from '@/types'

const category = ref<PostCategory | null>(null)

onLoad((options) => {
  const raw = options?.name
  if (raw && isValidCategory(raw)) {
    category.value = raw
  }
})

const label = computed(() =>
  category.value ? CATEGORY_LABELS[category.value] : ''
)

const posts = computed(() =>
  category.value ? postsByCategory(category.value) : []
)

const feed = computed(() => collapseSeriesFeed(posts.value))

const seriesItems = computed(() =>
  feed.value.filter((it) => it.kind === 'series')
)

const standalonePosts = computed(() =>
  feed.value
    .filter((it) => it.kind === 'post')
    .map((it) => it.post)
)

const collectionHeading = computed(() =>
  category.value === 'tech' ? '技术合集' : `${label.value}合集`
)

const countLabel = computed(() => `${posts.value.length} 篇`)

function goHome() {
  uni.reLaunch({ url: '/pages/index/index' })
}

function openSeries(name: string) {
  uni.navigateTo({
    url: `/pages/series/series?name=${encodeURIComponent(name)}`
  })
}
</script>

<template>
  <view class="page-shell">
    <SiteHeader />
    <view class="page-container">
      <view v-if="!category" class="invalid">
        <h1 class="title">未指定分类</h1>
        <text class="hint">URL 缺少 ?name= 参数,或参数不在合法分类列表中。</text>
        <view class="back" role="button" tabindex="0" @click="goHome" @keydown.enter="goHome" @keydown.space.prevent="goHome">返回首页</view>
      </view>
      <template v-else>
        <view class="page-head">
          <h1 class="title">分类:{{ label }}</h1>
          <text class="count">{{ countLabel }}</text>
        </view>
        <view v-if="posts.length === 0" class="empty">
          <text>该分类下暂无文章。</text>
        </view>
        <template v-else>
          <section v-if="seriesItems.length" class="content-section" aria-labelledby="collection-heading">
            <view class="section-head">
              <h2 id="collection-heading" class="section-title">{{ collectionHeading }}</h2>
              <text class="section-count">{{ seriesItems.length }} 个</text>
            </view>
            <view class="grid">
              <view
                v-for="it in seriesItems"
                :key="it.name"
                class="series-card"
                role="button"
                tabindex="0"
                :aria-label="`打开合集 ${it.name}，共 ${it.count} 篇`"
                @click="openSeries(it.name)"
                @keydown.enter="openSeries(it.name)"
                @keydown.space.prevent="openSeries(it.name)"
              >
                <view class="series-tag">合集</view>
                <h3 class="series-name">{{ it.name }}</h3>
                <p class="series-summary">{{ it.representative.excerpt }}</p>
                <view class="series-meta">
                  <text class="series-count">{{ it.count }} 篇</text>
                  <text>·</text>
                  <text>最新 {{ it.representative.date }}</text>
                </view>
              </view>
            </view>
          </section>

          <section v-if="standalonePosts.length" class="content-section" aria-labelledby="standalone-heading">
            <view class="section-head">
              <h2 id="standalone-heading" class="section-title">单篇文章</h2>
              <text class="section-count">{{ standalonePosts.length }} 篇</text>
            </view>
            <view class="grid">
              <PostCard v-for="p in standalonePosts" :key="p.id" :post="p" />
            </view>
          </section>
        </template>
      </template>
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
.page-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 24px;
}
.title {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  color: var(--fg);
}
.count {
  color: var(--muted);
  font-size: 13px;
}
.invalid {
  padding: 64px 24px;
  text-align: center;
}
.hint {
  display: block;
  color: var(--muted);
  margin: 12px 0 24px;
}
.back {
  display: inline-block;
  padding: 8px 16px;
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.back:hover {
  border-color: var(--accent);
  background: var(--code-bg);
}
.empty {
  padding: 48px 24px;
  text-align: center;
  color: var(--muted);
  border: 1px dashed var(--border);
  border-radius: 8px;
}
.content-section + .content-section {
  margin-top: 40px;
}
.section-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}
.section-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--fg);
}
.section-count {
  font-size: 12px;
  color: var(--muted);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 16px;
}
.series-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 176px;
  padding: 20px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent) 6%, var(--bg));
  cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}
.series-card:hover,
.series-card:focus-visible {
  transform: translateY(-1px);
  background: color-mix(in srgb, var(--accent) 12%, var(--bg));
  outline: none;
}
.series-tag {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 3px 8px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  background: var(--bg);
  color: var(--accent);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}
.series-name {
  margin: 0;
  padding-right: 56px;
  color: var(--fg);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}
.series-summary {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.series-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  color: var(--muted);
  font-size: 12px;
}
.series-count {
  color: var(--accent);
  font-weight: 600;
}
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
