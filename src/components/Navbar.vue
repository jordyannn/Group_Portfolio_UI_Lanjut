<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Menu, X } from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();
const mobileMenuOpen = ref(false);

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Team', to: '/#team' },
  { label: 'Contact', to: '/contact' }
];

function isActive(to) {
  if (to === '/') return route.path === '/' && !route.hash;
  if (to === '/#team') return route.path === '/' && route.hash === '#team';
  return route.path.startsWith(to);
}

function handleNavigate(to) {
  mobileMenuOpen.value = false;
  if (route.fullPath === to && to.includes('#')) {
    const hash = to.slice(to.indexOf('#'));
    const target = document.querySelector(hash);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    return;
  }
  router.push(to);
}
</script>

<template>
  <header class="topbar">
    <div class="container topbar-inner">
      <RouterLink to="/" class="brand" @click="mobileMenuOpen = false">
        <span class="brand-dot" aria-hidden="true"></span>
        <span class="brand-name">Group 4</span>
      </RouterLink>

      <nav class="nav-desktop" aria-label="Primary Navigation">
        <a
          v-for="item in navItems"
          :key="item.to"
          :href="item.to"
          class="nav-link"
          :class="{ 'is-active': isActive(item.to) }"
          @click.prevent="handleNavigate(item.to)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="topbar-right">
        <span class="availability-pill">
          <span class="status-dot" aria-hidden="true"></span>
          Jakarta, ID
        </span>
        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" :size="20" :stroke-width="1.6" />
          <Menu v-else :size="20" :stroke-width="1.6" />
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="nav-mobile">
      <a
        v-for="item in navItems"
        :key="item.to"
        :href="item.to"
        class="nav-mobile-link"
        @click.prevent="handleNavigate(item.to)"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--topbar-height);
  background: rgba(247, 247, 245, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-hairline);
}

.topbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--ink-primary);
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
  transition: color 0.25s var(--ease-editorial);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--ink-primary);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.availability-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--ink-primary);
}

.mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-surface);
}

.nav-mobile {
  display: none;
}

@media (max-width: 768px) {
  .nav-desktop,
  .availability-pill {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .nav-mobile {
    display: flex;
    flex-direction: column;
    background: var(--bg-canvas);
    border-bottom: 1px solid var(--border-hairline);
    padding: 12px var(--gutter-x) 20px;
    gap: 12px;
  }

  .nav-mobile-link {
    font-size: 15px;
    font-weight: 500;
    color: var(--ink-primary);
    padding-block: 6px;
  }
}
</style>
