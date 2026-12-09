<script setup>
defineProps({
  hoverable: {
    type: Boolean,
    default: false
  },
  padding: {
    type: String,
    default: 'md',
    validator: (val) => ['none', 'sm', 'md', 'lg'].includes(val)
  }
});
</script>

<template>
  <div class="base-card" :class="[`pad-${padding}`, { 'is-hoverable': hoverable }]">
    <div v-if="$slots.header" class="base-card-header">
      <slot name="header" />
    </div>

    <div class="base-card-body">
      <slot />
    </div>

    <div v-if="$slots.footer" class="base-card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.base-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  transition:
    border-color 0.3s var(--ease-editorial),
    transform 0.3s var(--ease-editorial),
    box-shadow 0.3s var(--ease-editorial);
}

.base-card.is-hoverable:hover {
  border-color: var(--border-strong);
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(17, 17, 17, 0.08);
}

.pad-none {
  padding: 0;
}

.pad-sm {
  padding: 14px;
}

.pad-md {
  padding: 20px;
}

.pad-lg {
  padding: 28px;
}

.base-card-header {
  margin-bottom: 14px;
}

.base-card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.base-card-footer {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--border-hairline);
}
</style>
