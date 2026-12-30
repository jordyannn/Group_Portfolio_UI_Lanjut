<script setup>
import { ArrowUpRight, Clock, Code2, Figma } from 'lucide-vue-next';
import BaseCard from './base/BaseCard.vue';
import BaseButton from './base/BaseButton.vue';
import SkillBadge from './SkillBadge.vue';

defineProps({
  project: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['inspect']);
</script>

<template>
  <BaseCard hoverable padding="sm" class="project-card-root">
    <div class="thumb-wrap">
      <img
        v-if="project.thumbnail"
        :src="project.thumbnail"
        :alt="project.title"
        class="thumb-img"
        loading="lazy"
      />
      <div v-else-if="project.isPending" class="thumb-placeholder" aria-hidden="true">
        <Clock :size="24" :stroke-width="1.5" />
      </div>
      <div v-else class="thumb-placeholder thumb-active-placeholder" aria-hidden="true">
        <Figma
          v-if="project.category.toLowerCase().includes('ui/ux')"
          :size="24"
          :stroke-width="1.5"
        />
        <Code2 v-else :size="24" :stroke-width="1.5" />
      </div>
      <span class="category-chip">{{ project.category }}</span>
    </div>

    <div class="card-body">
      <div class="meta-row">
        <span class="meta-source">{{ project.category }}</span>
        <span class="meta-year tabular-nums">{{ project.year }}</span>
      </div>

      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-summary">{{ project.summary }}</p>

      <div class="tech-list">
        <SkillBadge
          v-for="tech in project.techStack.slice(0, 3)"
          :key="tech"
          :label="tech"
        />
      </div>
    </div>

    <template #footer>
      <BaseButton
        v-if="!project.isPending"
        variant="primary"
        size="md"
        block
        @click="emit('inspect', project)"
      >
        <span>Inspect Case Study</span>
        <ArrowUpRight :size="16" :stroke-width="1.6" />
      </BaseButton>
      <BaseButton v-else variant="outline" size="md" block disabled>
        <span>To be added</span>
      </BaseButton>
    </template>
  </BaseCard>
</template>

<style scoped>
.project-card-root {
  height: 100%;
  min-width: 0;
  padding-bottom: 20px;
}

.thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-inner);
  overflow: hidden;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  margin-bottom: 16px;
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-editorial);
}

.thumb-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
}

.thumb-active-placeholder {
  background:
    radial-gradient(circle at 50% 0%, var(--holo-beam-mid) 0%, transparent 75%),
    var(--bg-subtle);
  color: var(--ink-secondary);
}

.project-card-root:hover .thumb-img {
  transform: scale(1.03);
}

.category-chip {
  position: absolute;
  top: 10px;
  left: 10px;
  max-width: calc(100% - 20px);
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
  overflow-wrap: break-word;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
  padding-inline: 4px;
  margin-bottom: 14px;
}

.meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--ink-muted);
}

.project-title {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
  line-height: 1.25;
  max-width: 28ch;
  overflow-wrap: break-word;
}

.project-summary {
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-secondary);
  overflow-wrap: break-word;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}
</style>
