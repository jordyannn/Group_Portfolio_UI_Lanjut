<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  tiltDeg: {
    type: Number,
    default: 0
  },
  inverted: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <span
    class="skill-badge"
    :class="{ 'is-inverted': inverted }"
    :style="tiltDeg ? { transform: `rotate(${tiltDeg}deg)` } : undefined"
  >
    {{ label }}
  </span>
</template>

<style scoped>
.skill-badge {
  display: inline-flex;
  align-items: center;
  max-width: min(100%, 24ch);
  padding: 5px 12px;
  border-radius: 14px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
  line-height: 1.35;
  white-space: normal;
  overflow-wrap: break-word;
  transition: transform 0.3s var(--ease-editorial), border-color 0.3s var(--ease-editorial);
}

.skill-badge.is-inverted {
  background-color: var(--ink-primary);
  border-color: var(--ink-primary);
  color: var(--bg-surface);
}

@media (max-width: 900px) {
  .skill-badge {
    transform: none !important;
  }
}
</style>
