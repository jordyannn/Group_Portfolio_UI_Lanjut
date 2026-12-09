<script setup>
import { onMounted, onUnmounted } from 'vue';
import { X, Server, CheckCircle2 } from 'lucide-vue-next';
import SkillBadge from './SkillBadge.vue';

defineProps({
  project: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['close']);

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('close');
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    :aria-label="project.title"
    @click.self="emit('close')"
  >
    <div class="modal-panel" data-lenis-prevent>
      <header class="modal-header">
        <div class="modal-meta">
          <span class="meta-pill">{{ project.category }}</span>
          <span class="meta-year tabular-nums">{{ project.year }}</span>
        </div>
        <button
          type="button"
          class="close-btn"
          aria-label="Close project detail"
          @click="emit('close')"
        >
          <X :size="18" :stroke-width="1.6" />
        </button>
      </header>

      <div class="modal-content">
        <h2 class="modal-title">{{ project.title }}</h2>
        <p class="modal-summary">{{ project.summary }}</p>

        <div class="api-trace">
          <Server :size="15" :stroke-width="1.6" />
          <span>Mapped from GET https://{{ project.apiSource }} ({{ project.apiReferenceTitle }})</span>
        </div>

        <div class="modal-visual">
          <img :src="project.thumbnail" :alt="project.title" class="modal-img" />
        </div>

        <section class="case-grid">
          <div class="case-block">
            <h3 class="block-label">Background</h3>
            <p class="block-text">{{ project.background }}</p>
          </div>

          <div class="case-block">
            <h3 class="block-label">Objectives</h3>
            <ul class="bullet-list">
              <li v-for="obj in project.objectives" :key="obj">{{ obj }}</li>
            </ul>
          </div>
        </section>

        <section class="case-block">
          <h3 class="block-label">Key Features</h3>
          <ul class="feature-list">
            <li v-for="feat in project.features" :key="feat" class="feature-item">
              <CheckCircle2 :size="16" :stroke-width="1.6" />
              <span>{{ feat }}</span>
            </li>
          </ul>
        </section>

        <section class="case-block">
          <h3 class="block-label">Tech Stack</h3>
          <div class="stack-row">
            <SkillBadge v-for="tech in project.techStack" :key="tech" :label="tech" />
          </div>
        </section>

        <section class="case-block">
          <h3 class="block-label">Team Contributions</h3>
          <div class="contrib-grid">
            <div
              v-for="contrib in project.contributions"
              :key="contrib.memberId"
              class="contrib-card"
            >
              <div class="contrib-head">
                <span class="contrib-name serif-name">{{ contrib.memberName }}</span>
                <span class="contrib-role">{{ contrib.role }}</span>
              </div>
              <p class="contrib-task">{{ contrib.task }}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background-color: rgba(17, 17, 17, 0.45);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-panel {
  width: 100%;
  max-width: 820px;
  max-height: 88vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  box-shadow: 0 24px 60px rgba(17, 17, 17, 0.16);
}

.modal-header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-hairline);
}

.modal-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-pill {
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
}

.meta-year {
  font-size: 12px;
  color: var(--ink-muted);
}

.close-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid var(--border-hairline);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-primary);
  transition: background-color 0.2s;
}

.close-btn:hover {
  background-color: var(--bg-subtle);
}

.modal-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.modal-content > * {
  flex-shrink: 0;
}

.modal-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.modal-summary {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 62ch;
}

.api-trace {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  color: var(--ink-muted);
  width: fit-content;
}

.modal-visual {
  width: 100%;
  aspect-ratio: 16 / 8.5;
  border-radius: var(--radius-inner);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-subtle);
}

.modal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.06);
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.case-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.block-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.block-text {
  font-size: 14px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.bullet-list {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: var(--ink-secondary);
}

.feature-item svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--ink-primary);
}

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.contrib-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.contrib-card {
  padding: 14px;
  border-radius: 14px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contrib-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contrib-name {
  font-size: 22px;
  line-height: 1.1;
  color: var(--ink-primary);
}

.contrib-role {
  font-size: 12px;
  color: var(--ink-muted);
}

.contrib-task {
  font-size: 13px;
  line-height: 1.55;
  color: var(--ink-secondary);
}

@media (max-width: 768px) {
  .modal-backdrop {
    padding: 12px;
  }

  .case-grid,
  .contrib-grid {
    grid-template-columns: 1fr;
  }
}
</style>
