<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar.vue';
import { usePortfolio } from './stores/usePortfolio';

gsap.registerPlugin(ScrollTrigger);

const route = useRoute();
const router = useRouter();
const { state } = usePortfolio();
let lenis = null;
let tickerCallback = null;

async function scrollToRouteHash() {
  if (!route.hash) return;
  await nextTick();
  setTimeout(() => {
    const target = document.querySelector(route.hash);
    if (!target) return;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(target, { offset: -76 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, 80);
}

watch(
  () => route.fullPath,
  async () => {
    if (!lenis) return;

    if (route.meta.hideChrome) {
      lenis.stop();
      return;
    }

    lenis.start();
    lenis.reset();
    await nextTick();

    if (route.hash) {
      await scrollToRouteHash();
    } else {
      window.scrollTo(0, 0);
      lenis.reset();
    }
    ScrollTrigger.refresh();
  }
);

watch(
  () => state.status,
  async (status) => {
    if (status === 'success' && route.hash && !route.meta.hideChrome) {
      await scrollToRouteHash();
    }
  }
);

onMounted(() => {
  lenis = new Lenis({
    autoRaf: false,
    lerp: 0.085,
    stopInertiaOnNavigate: true
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  if (route.meta.hideChrome) {
    lenis.stop();
  }
});

onUnmounted(() => {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
});
</script>

<template>
  <div class="app-shell">
    <Navbar v-if="!route.meta.hideChrome" />

    <main>
      <RouterView @exit="router.push('/')" />
    </main>

    <footer v-if="!route.meta.hideChrome" class="site-footer">
      <div class="container footer-inner">
        <span>Group 4. Jakarta, Indonesia.</span>
        <span class="tabular-nums">2026</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border-hairline);
  padding-block: 24px;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--ink-muted);
}
</style>
