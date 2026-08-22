<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)
const THRESHOLD = 400

function onScroll() {
  visible.value = window.scrollY > THRESHOLD
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <view
    v-if="visible"
    class="back-to-top"
    role="button"
    tabindex="0"
    aria-label="返回页面顶部"
    @click="scrollToTop"
    @keydown.enter="scrollToTop"
    @keydown.space.prevent="scrollToTop"
  >
    <text class="arrow">↑</text>
  </view>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--bg);
  cursor: pointer;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: border-color 0.15s, transform 0.15s;
}
.back-to-top:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.arrow {
  font-size: 18px;
  color: var(--accent);
  font-weight: 700;
  line-height: 1;
}
</style>
