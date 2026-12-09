<script setup>
defineProps({
  simulateMode: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['simulate']);

const modes = [
  { id: 'normal', label: 'Live' },
  { id: 'loading', label: 'Loading' },
  { id: 'error', label: 'Error' },
  { id: 'empty', label: 'Empty' }
];

function isModeActive(modeId, currentMode, currentStatus) {
  if (modeId === 'error') return currentStatus === 'error';
  if (modeId === 'loading') return currentMode === 'loading' && currentStatus === 'loading';
  return currentMode === modeId && currentStatus === 'success';
}
</script>

<template>
  <div class="sim-controls" aria-label="API state simulation">
    <span class="sim-label">State:</span>
    <button
      v-for="mode in modes"
      :key="mode.id"
      type="button"
      class="sim-btn"
      :class="{ 'is-active': isModeActive(mode.id, simulateMode, status) }"
      @click="emit('simulate', mode.id)"
    >
      {{ mode.label }}
    </button>
  </div>
</template>

<style scoped>
.sim-controls {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
}

.sim-label {
  font-size: 12px;
  color: var(--ink-muted);
  padding-inline: 8px 4px;
}

.sim-btn {
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
  transition: background-color 0.2s, color 0.2s;
}

.sim-btn.is-active {
  background-color: var(--bg-surface);
  color: var(--ink-primary);
  box-shadow: 0 1px 2px rgba(17, 17, 17, 0.06);
}
</style>
