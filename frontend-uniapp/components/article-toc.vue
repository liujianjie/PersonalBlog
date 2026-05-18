<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import type { TocItem } from '@/composables/toc'

const props = defineProps<{
  items: TocItem[]
}>()

const activeAnchor = ref<string>('')
let observer: IntersectionObserver | null = null

function setupObserver() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return
  observer?.disconnect()
  observer = null
  if (!props.items.length) return

  observer = new IntersectionObserver(
    (entries) => {
      // Pick the topmost intersecting heading; fall back to the most
      // recent if none are currently intersecting (rare during fast
      // scroll past short sections).
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length) {
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const id = visible[0].target.id
        if (id) activeAnchor.value = id
      }
    },
    {
      rootMargin: '-80px 0px -70% 0px',
      threshold: 0
    }
  )

  for (const item of props.items) {
    const el = document.getElementById(item.anchor)
    if (el) observer.observe(el)
  }
}

onMounted(() => {
  // Wait for the v-html markdown body to land in the DOM.
  nextTick(setupObserver)
})

watch(
  () => props.items,
  () => {
    nextTick(setupObserver)
  }
)

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <aside class="article-toc" v-if="items.length">
    <view class="toc-head">目录</view>
    <nav class="toc-list">
      <a
        v-for="item in items"
        :key="item.anchor"
        :href="`#${item.anchor}`"
        :class="[
          'toc-link',
          `level-${item.level}`,
          { active: item.anchor === activeAnchor }
        ]"
      >{{ item.text }}</a>
    </nav>
  </aside>
</template>

<style scoped>
.article-toc {
  position: sticky;
  top: 80px;
  align-self: start;
  max-height: calc(100vh - 100px);
  overflow-y: auto;
  padding: 16px 12px 16px 16px;
  border-left: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
  line-height: 1.5;
}
.toc-head {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}
.toc-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.toc-link {
  color: var(--muted);
  text-decoration: none;
  padding: 2px 0;
  border-left: 2px solid transparent;
  padding-left: 8px;
  transition: color 0.15s, border-color 0.15s;
  word-break: break-word;
}
.toc-link:hover {
  color: var(--accent);
  border-left-color: var(--accent);
}
.toc-link.active {
  color: var(--accent);
  border-left-color: var(--accent);
  font-weight: 500;
}
.toc-link.level-3 {
  padding-left: 20px;
  font-size: 12px;
}
.toc-link.level-3.active {
  padding-left: 20px;
}
</style>
