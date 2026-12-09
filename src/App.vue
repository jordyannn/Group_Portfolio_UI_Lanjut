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

        <div class="footer-right">
          <span class="tabular-nums">2026</span>
          <RouterLink
            to="/tower"
            class="tower-easter-btn"
            aria-label="Play Tower Stack mini-game"
            title="Tower Stack"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" stroke-width="1.4" />
              <rect x="5" y="4.2" width="2" height="2" fill="currentColor" />
              <rect x="9" y="4.2" width="2" height="2" fill="currentColor" />
              <rect x="5" y="7.8" width="2" height="2" fill="currentColor" />
              <rect x="9" y="7.8" width="2" height="2" fill="currentColor" />
              <path d="M7 14V11.5H9V14" stroke="currentColor" stroke-width="1.3" />
            </svg>
          </RouterLink>
        </div>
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

.footer-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tower-easter-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  color: var(--ink-primary);
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}

.tower-easter-btn:hover {
  border-color: var(--ink-primary);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}
</style>
