<script setup>
import BaseButton from '../base/BaseButton.vue';

defineProps({
  categories: {
    type: Array,
    required: true
  },
  selectedCategory: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['select']);
</script>

<template>
  <div class="filter-pills" role="tablist" aria-label="Filter projects by category">
    <BaseButton
      v-for="cat in categories"
      :key="cat"
      role="tab"
      :aria-selected="selectedCategory === cat"
      :variant="selectedCategory === cat ? 'primary' : 'outline'"
      size="sm"
      @click="emit('select', cat)"
    >
      {{ cat }}
    </BaseButton>
  </div>
</template>

<style scoped>
.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
