<script setup>
import { Search, X } from 'lucide-vue-next';

defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Cari proyek atau teknologi...'
  }
});

const emit = defineEmits(['update:modelValue']);

function onInput(event) {
  emit('update:modelValue', event.target.value);
}

function clearSearch() {
  emit('update:modelValue', '');
}
</script>

<template>
  <div class="search-bar">
    <Search :size="15" :stroke-width="1.6" class="search-icon" aria-hidden="true" />
    <input
      :value="modelValue"
      type="search"
      class="search-input"
      :placeholder="placeholder"
      aria-label="Search projects"
      @input="onInput"
    />
    <button
      v-if="modelValue"
      type="button"
      class="clear-btn"
      aria-label="Clear search query"
      @click="clearSearch"
    >
      <X :size="14" :stroke-width="1.6" />
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 300px;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--ink-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 9px 36px 9px 38px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-family: inherit;
  font-size: 13px;
  color: var(--ink-primary);
  transition: border-color 0.25s var(--ease-editorial);
}

.search-input::placeholder {
  color: var(--ink-muted);
}

.search-input:focus {
  outline: none;
  border-color: var(--ink-primary);
}

.search-input::-webkit-search-cancel-button {
  display: none;
}

.clear-btn {
  position: absolute;
  right: 10px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
  transition: background-color 0.2s, color 0.2s;
}

.clear-btn:hover {
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
}

@media (max-width: 640px) {
  .search-bar {
    max-width: 100%;
  }
}
</style>
