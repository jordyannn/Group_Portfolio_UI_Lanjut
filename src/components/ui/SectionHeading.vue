<template>
  <header class="section-heading" :class="[`align-${align}`]">
    <div v-if="eyebrow || note" class="heading-meta">
      <span v-if="eyebrow" class="eyebrow mono-label">
        <span class="eyebrow-dot" aria-hidden="true"></span>
        {{ eyebrow }}
      </span>
      <span v-if="note" class="hand-note">{{ note }}</span>
    </div>

    <component :is="as" class="heading-title" :class="sizeClass">
      {{ title }}
    </component>

    <p v-if="subtitle" class="heading-subtitle">
      {{ subtitle }}
    </p>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  note: {
    type: String,
    default: '',
  },
  as: {
    type: String,
    default: 'h2',
  },
  size: {
    type: String,
    default: 'lg',
  },
  align: {
    type: String,
    default: 'left',
  },
})

const sizeClass = computed(() => {
  if (props.size === 'xl') return 'display-xl'
  if (props.size === 'md') return 'display-md'
  return 'display-lg'
})
</script>

<style scoped>
.section-heading {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  max-width: 760px;
}

.align-center {
  margin-inline: auto;
  text-align: center;
  align-items: center;
}

.heading-meta {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.78rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid var(--border-hairline);
  color: var(--ink-secondary);
}

.eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aurora-mint);
  box-shadow: 0 0 12px rgba(92, 255, 192, 0.85);
}

.heading-title {
  color: var(--ink-primary);
}

.heading-subtitle {
  font-size: clamp(1rem, 1.4vw, 1.14rem);
  color: var(--ink-secondary);
  max-width: 60ch;
  line-height: 1.65;
}
</style>
