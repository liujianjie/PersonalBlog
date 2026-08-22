<script setup lang="ts">
import ThemeToggle from './theme-toggle.vue'
import SearchBox from './search-box.vue'

function goHome() {
  uni.reLaunch({ url: '/pages/index/index' })
}
function goTags() {
  uni.navigateTo({ url: '/pages/tag/tag' })
}
function goSeries() {
  uni.navigateTo({ url: '/pages/series/series' })
}
function goAbout() {
  uni.navigateTo({ url: '/pages/about/about' })
}
</script>

<template>
  <view class="site-header">
    <view class="inner">
      <view
        class="brand"
        role="button"
        tabindex="0"
        aria-label="返回首页"
        @click="goHome"
        @keydown.enter="goHome"
        @keydown.space.prevent="goHome"
      >
        <text class="brand-name">Personal Blog</text>
        <text class="brand-tag">技术笔记 · Unity / OpenGL / 计算机基础</text>
      </view>
      <view class="actions" role="navigation" aria-label="主导航">
        <text class="nav-link" role="button" tabindex="0" @click="goTags" @keydown.enter="goTags" @keydown.space.prevent="goTags">标签</text>
        <text class="nav-link" role="button" tabindex="0" @click="goSeries" @keydown.enter="goSeries" @keydown.space.prevent="goSeries">合集</text>
        <text class="nav-link" role="button" tabindex="0" @click="goAbout" @keydown.enter="goAbout" @keydown.space.prevent="goAbout">关于</text>
        <SearchBox />
        <ThemeToggle />
      </view>
    </view>
  </view>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(8px);
}
.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 12px 24px;
}
.brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
}
.brand:hover .brand-name {
  color: var(--accent);
}
.brand-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--fg);
  transition: color 0.15s;
}
.brand-tag {
  font-size: 12px;
  color: var(--muted);
}
.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.nav-link {
  font-size: 14px;
  color: var(--fg);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background 0.15s, color 0.15s;
}
.nav-link:hover {
  color: var(--accent);
  background: var(--code-bg);
}
@media (max-width: 640px) {
  .inner {
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px 16px;
  }
  .brand {
    width: 100%;
  }
  .brand-tag {
    display: none;
  }
  .actions {
    width: 100%;
    gap: 4px;
  }
  .nav-link {
    flex-shrink: 0;
    padding: 4px 5px;
    font-size: 13px;
  }
  :deep(.search-box) {
    flex: 1;
    min-width: 0;
  }
  :deep(.search-input) {
    flex: 1;
    width: 0;
    min-width: 0;
  }
  :deep(.theme-toggle) {
    flex-shrink: 0;
    padding: 6px 8px;
  }
  :deep(.theme-toggle .label) {
    display: none;
  }
}
</style>
