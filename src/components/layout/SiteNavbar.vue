<template>
  <header class="site-navbar" :class="{ 'is-scrolled': isScrolled }">
    <div class="nav-inner container">
      <RouterLink to="/" class="brand-link" @click="closeMenu">
        <span class="brand-orb" aria-hidden="true"></span>
        <span class="brand-name">{{ teamInfo.brandMark }}</span>
      </RouterLink>

      <nav class="nav-desktop" aria-label="Primary navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isRouteActive(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="nav-actions">
        <RouterLink to="/contact" class="nav-cta">
          <span>Say hi!</span>
          <span class="cta-dot" aria-hidden="true"></span>
        </RouterLink>

        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation menu"
          @click="menuOpen = !menuOpen"
        >
          <span :class="{ open: menuOpen }"></span>
          <span :class="{ open: menuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Scroll Progress Hairline -->
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-bar" :style="{ transform: `scaleX(${scrollProgress})` }"></div>
    </div>

    <!-- Mobile Drawer -->
    <Transition name="drawer-fade">
      <div v-if="menuOpen" class="mobile-drawer" data-lenis-prevent>
        <nav class="mobile-nav" aria-label="Mobile navigation">
          <RouterLink
            v-for="item in navItems"
            :key="`mobile-${item.to}`"
            :to="item.to"
            class="mobile-link"
            :class="{ 'is-active': isRouteActive(item.to) }"
            @click="closeMenu"
          >
            <span class="mono-label">{{ item.index }}</span>
            <span>{{ item.label }}</span>
          </RouterLink>
        </nav>
        <RouterLink to="/contact" class="btn-mint mobile-cta" @click="closeMenu">
          Start a conversation
        </RouterLink>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { teamInfo } from '../../data/portfolioData'
import { subscribeScroll } from '../../composables/useLenisGsap'

const route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)
const scrollProgress = ref(0)

const navItems = [
  { index: '01', label: 'Home', to: '/' },
  { index: '02', label: 'About Team', to: '/about' },
  { index: '03', label: 'Projects', to: '/projects' },
  { index: '04', label: 'Contact', to: '/contact' },
]

let unsubscribe = null

function isRouteActive(targetPath) {
  if (targetPath === '/') return route.path === '/'
  return route.path.startsWith(targetPath)
}

function closeMenu() {
  menuOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
    scrollProgress.value = 0
    isScrolled.value = false
  }
)

onMounted(() => {
  unsubscribe = subscribeScroll(({ scroll, progress }) => {
    isScrolled.value = scroll > 28
    scrollProgress.value = Math.max(0, Math.min(1, progress))
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})
</script>

<style scoped>
.site-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  padding-top: 0.9rem;
  transition: padding-top 0.35s var(--ease-expo);
}

.site-navbar.is-scrolled {
  padding-top: 0.55rem;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 60px;
  padding-block: 0.55rem;
  padding-inline: 1.15rem;
  border-radius: var(--radius-pill);
  background: rgba(7, 8, 12, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.38);
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease;
}

.site-navbar.is-scrolled .nav-inner {
  background: rgba(5, 7, 11, 0.8);
  border-color: rgba(255, 255, 255, 0.18);
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.02rem;
  letter-spacing: -0.03em;
}

.brand-orb {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--grad-mint);
  box-shadow: 0 0 16px rgba(92, 255, 192, 0.85);
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.48rem 0.95rem;
  border-radius: var(--radius-pill);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ink-secondary);
  transition:
    color 0.25s ease,
    background-color 0.25s ease;
}

.nav-link:hover {
  color: var(--ink-primary);
  background: rgba(255, 255, 255, 0.06);
}

.nav-link.is-active {
  color: var(--ink-primary);
  background: rgba(92, 255, 192, 0.13);
  border: 1px solid rgba(92, 255, 192, 0.28);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.52rem 1.08rem;
  border-radius: var(--radius-pill);
  background: var(--grad-mint);
  color: var(--ink-dark);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.88rem;
  letter-spacing: -0.015em;
  transition:
    transform 0.3s var(--ease-spring),
    box-shadow 0.3s ease;
}

.nav-cta:hover {
  transform: translateY(-1px) scale(1.02);
  box-shadow: 0 10px 26px rgba(92, 255, 192, 0.35);
}

.cta-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #050607;
}

.mobile-toggle {
  display: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid var(--border-hairline);
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
}

.mobile-toggle span {
  display: block;
  width: 16px;
  height: 1.5px;
  background: var(--ink-primary);
  transition: transform 0.25s ease;
}

.mobile-toggle span.open:first-child {
  transform: translateY(3.25px) rotate(45deg);
}

.mobile-toggle span.open:last-child {
  transform: translateY(-3.25px) rotate(-45deg);
}

.scroll-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
  pointer-events: none;
}

.scroll-progress-bar {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, #0f445d 0%, #3ea790 55%, #5cffc0 100%);
  will-change: transform;
}

.mobile-drawer {
  margin: 0.75rem clamp(1rem, 4vw, 2rem) 0;
  padding: 1.35rem;
  border-radius: var(--radius-lg);
  background: rgba(7, 9, 14, 0.94);
  border: 1px solid var(--border-glass);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.mobile-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.8rem 0.95rem;
  border-radius: var(--radius-sm);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--ink-secondary);
}

.mobile-link.is-active {
  background: rgba(92, 255, 192, 0.12);
  color: var(--ink-primary);
}

.mobile-cta {
  width: 100%;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s var(--ease-expo);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 820px) {
  .nav-desktop {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }
}
</style>
