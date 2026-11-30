<script setup>
defineProps({
  activeView: {
    type: String,
    required: true, // 'landing' | 'portfolio'
  },
  currentIndex: {
    type: String,
    required: true, // '01' .. '05'
  },
  totalCount: {
    type: String,
    default: '05',
  },
})

const emit = defineEmits(['navigate', 'open-contact'])
</script>

<template>
  <header class="topbar">
    <div class="container topbar-inner">
      <button
        type="button"
        class="brand"
        @click="emit('navigate', 'landing')"
      >
        Studio 05<span class="brand-reg">®</span>
      </button>

      <nav class="nav-links" aria-label="Primary navigation">
        <button
          type="button"
          class="nav-link"
          :class="{ 'is-active': activeView === 'landing' }"
          @click="emit('navigate', 'landing')"
        >
          Team
        </button>
        <button
          type="button"
          class="nav-link"
          :class="{ 'is-active': activeView === 'portfolio' }"
          @click="emit('navigate', 'portfolio')"
        >
          Portfolios
        </button>
        <button
          type="button"
          class="nav-link"
          @click="emit('open-contact')"
        >
          Contact
        </button>
      </nav>

      <div class="index-counter tabular-nums" aria-label="Active member index">
        <span>{{ currentIndex }}</span>
        <span class="index-sep">/</span>
        <span class="index-total">{{ totalCount }}</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--topbar-height);
  background-color: rgba(247, 247, 245, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-hairline);
}

.topbar-inner {
  height: 100%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.brand {
  justify-self: start;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
  display: inline-flex;
  align-items: baseline;
}

.brand-reg {
  font-size: 11px;
  font-weight: 500;
  margin-left: 1px;
}

.nav-links {
  justify-self: center;
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
  padding: 6px 2px;
  position: relative;
  transition: color var(--duration-fast) var(--ease-editorial);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--ink-primary);
}

.nav-link.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background-color: var(--ink-primary);
}

.index-counter {
  justify-self: end;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--ink-primary);
}

.index-sep {
  margin-inline: 4px;
  color: var(--ink-subtle);
}

.index-total {
  color: var(--ink-muted);
}

@media (max-width: 640px) {
  .nav-links {
    gap: 16px;
  }
}
</style>
