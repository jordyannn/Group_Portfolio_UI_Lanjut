<script setup>
import { ChevronRight } from 'lucide-vue-next';

defineProps({
  items: { type: Array, required: true },
});
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol class="breadcrumb-list">
      <li v-for="(item, i) in items" :key="i" class="breadcrumb-item">
        <RouterLink v-if="item.to" :to="item.to" class="breadcrumb-link">
          {{ item.label }}
        </RouterLink>
        <span v-else class="breadcrumb-current" aria-current="page">
          {{ item.label }}
        </span>
        <ChevronRight
          v-if="i < items.length - 1"
          :size="14"
          :stroke-width="1.6"
          class="breadcrumb-sep"
          aria-hidden="true"
        />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  margin-bottom: 24px;
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  gap: 6px;
  list-style: none;
  font-size: 13px;
  font-weight: 500;
}

.breadcrumb-link {
  color: var(--ink-secondary);
  transition: color 0.2s ease;
}

.breadcrumb-link:hover {
  color: var(--ink-primary);
}

.breadcrumb-current {
  color: var(--ink-muted);
}

.breadcrumb-sep {
  color: var(--ink-subtle);
  flex-shrink: 0;
}
</style>
