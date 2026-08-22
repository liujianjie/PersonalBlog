<script setup lang="ts">
import { computed } from 'vue'
import { getTopTags } from '@/composables/tags'

const tags = computed(() => getTopTags(30))

function openTag(tag: string) {
  uni.navigateTo({
    url: `/pages/tag/tag?name=${encodeURIComponent(tag)}`
  })
}
</script>

<template>
  <view class="tag-sidebar">
    <text class="sidebar-title">热门标签</text>
    <view class="tag-list">
      <view
        v-for="t in tags"
        :key="t.name"
        class="tag-chip"
        role="button"
        tabindex="0"
        :aria-label="`查看标签 ${t.name}，${t.count} 篇文章`"
        @click="openTag(t.name)"
        @keydown.enter="openTag(t.name)"
        @keydown.space.prevent="openTag(t.name)"
      >
        <text class="tag-name">#{{ t.name }}</text>
        <text class="tag-count">{{ t.count }}</text>
      </view>
    </view>
  </view>
</template>

<style scoped>
.tag-sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.5px;
}
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border: 1px solid var(--border);
  background: var(--bg);
  border-radius: 16px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.tag-chip:hover {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}
.tag-name {
  color: var(--accent);
  font-size: 12px;
}
.tag-count {
  color: var(--muted);
  font-size: 10px;
  background: var(--code-bg);
  padding: 0 5px;
  border-radius: 8px;
}
</style>
