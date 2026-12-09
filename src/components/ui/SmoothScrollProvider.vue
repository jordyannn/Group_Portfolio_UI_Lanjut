<template>
  <div class="smooth-scroll-provider">
    <slot />
  </div>
</template>

<script setup>
import { provide, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useLenisGsap, SMOOTH_SCROLL_KEY } from '../../composables/useLenisGsap'

const route = useRoute()
const smoothScroll = useLenisGsap()

provide(SMOOTH_SCROLL_KEY, smoothScroll)

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    if (!route.hash) {
      smoothScroll.resetForRoute()
      window.scrollTo(0, 0)
    } else {
      setTimeout(() => {
        smoothScroll.refreshTriggers()
      }, 120)
    }
  }
)
</script>

<style scoped>
.smooth-scroll-provider {
  position: relative;
  min-height: 100vh;
}
</style>
