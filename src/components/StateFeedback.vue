<script setup>
import { AlertCircle, FolderOpen, RotateCcw } from 'lucide-vue-next';
import BaseButton from './base/BaseButton.vue';

defineProps({
  type: {
    type: String,
    required: true // 'loading' | 'error' | 'empty'
  },
  message: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['reset']);
</script>

<template>
  <div v-if="type === 'loading'" class="skeleton-grid" aria-busy="true" aria-label="Loading projects">
    <div v-for="n in 3" :key="n" class="skeleton-card">
      <div class="skeleton-thumb shimmer"></div>
      <div class="skeleton-line short shimmer"></div>
      <div class="skeleton-line title shimmer"></div>
      <div class="skeleton-line shimmer"></div>
      <div class="skeleton-line mid shimmer"></div>
    </div>
  </div>

  <div v-else-if="type === 'error'" class="feedback-box error-box" role="alert">
    <div class="feedback-icon">
      <AlertCircle :size="20" :stroke-width="1.6" />
    </div>
    <div class="feedback-copy">
      <h3 class="feedback-title">Request failed</h3>
      <p class="feedback-desc">
        {{ message || 'Tidak dapat memuat daftar proyek dari endpoint API saat ini.' }}
      </p>
    </div>
  </div>

  <div v-else-if="type === 'empty'" class="feedback-box empty-box">
    <div class="feedback-icon">
      <FolderOpen :size="20" :stroke-width="1.6" />
    </div>
    <div class="feedback-copy">
      <h3 class="feedback-title">No matching projects</h3>
      <p class="feedback-desc">
        {{ message || 'Filter kategori atau anggota yang dipilih belum memiliki proyek yang cocok (0 results).' }}
      </p>
    </div>
    <BaseButton variant="primary" size="md" @click="emit('reset')">
      <RotateCcw :size="15" :stroke-width="1.6" />
      <span>Reset Filters</span>
    </BaseButton>
  </div>
</template>

<style scoped>
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.skeleton-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-card);
  padding: 14px 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-thumb {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-inner);
  background-color: var(--bg-subtle);
}

.skeleton-line {
  height: 12px;
  border-radius: 6px;
  background-color: var(--bg-subtle);
}

.skeleton-line.short {
  width: 38%;
}

.skeleton-line.title {
  height: 20px;
  width: 72%;
}

.skeleton-line.mid {
  width: 60%;
}

.shimmer {
  position: relative;
  overflow: hidden;
}

.shimmer::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.7),
    transparent
  );
  animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

.feedback-box {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  padding: 28px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.feedback-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--ink-primary);
}

.feedback-copy {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feedback-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink-primary);
}

.feedback-desc {
  font-size: 14px;
  color: var(--ink-secondary);
}

.reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
  flex-shrink: 0;
}

@media (max-width: 960px) {
  .skeleton-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .skeleton-grid {
    grid-template-columns: 1fr;
  }

  .feedback-box {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
