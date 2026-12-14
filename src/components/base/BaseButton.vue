<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (val) => ['primary', 'secondary', 'outline'].includes(val)
  },
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg'].includes(val)
  },
  type: {
    type: String,
    default: 'button'
  },
  to: {
    type: [String, Object],
    default: null
  },
  href: {
    type: String,
    default: null
  },
  block: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['click']);
</script>

<template>
  <a
    v-if="href"
    :href="href"
    target="_blank"
    rel="noreferrer"
    class="base-btn"
    :class="[`variant-${variant}`, `size-${size}`, { 'is-block': block }]"
  >
    <slot />
  </a>

  <RouterLink
    v-else-if="to"
    :to="to"
    class="base-btn"
    :class="[`variant-${variant}`, `size-${size}`, { 'is-block': block }]"
  >
    <slot />
  </RouterLink>

  <button
    v-else
    :type="type"
    :disabled="disabled"
    class="base-btn"
    :class="[`variant-${variant}`, `size-${size}`, { 'is-block': block }]"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-pill);
  font-family: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    background-color 0.25s var(--ease-editorial),
    border-color 0.25s var(--ease-editorial),
    color 0.25s var(--ease-editorial),
    opacity 0.25s var(--ease-editorial);
}

.base-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.base-btn.is-block {
  width: 100%;
  justify-content: space-between;
}

/* Variants */
.variant-primary {
  background-color: var(--ink-primary);
  border-color: var(--ink-primary);
  color: var(--bg-surface);
  box-shadow: var(--shadow-focal);
}

.variant-primary:hover:not(:disabled) {
  opacity: 0.88;
}

.variant-secondary {
  background-color: var(--bg-subtle);
  border-color: var(--border-hairline);
  color: var(--ink-primary);
}

.variant-secondary:hover:not(:disabled) {
  border-color: var(--ink-primary);
}

.variant-outline {
  background-color: var(--bg-surface);
  border-color: var(--border-hairline);
  color: var(--ink-secondary);
}

.variant-outline:hover:not(:disabled) {
  border-color: var(--ink-primary);
  color: var(--ink-primary);
}

/* Sizes */
.size-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.size-md {
  padding: 10px 16px;
  font-size: 13px;
}

.size-lg {
  padding: 12px 22px;
  font-size: 14px;
}
</style>
