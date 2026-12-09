<script setup>
import ProjectCard from '../ProjectCard.vue';
import StateFeedback from '../StateFeedback.vue';

defineProps({
  projects: {
    type: Array,
    required: true
  },
  status: {
    type: String,
    required: true
  },
  errorMessage: {
    type: String,
    default: ''
  },
  emptyMessage: {
    type: String,
    default: ''
  },
  animateItems: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['inspect', 'reset']);
</script>

<template>
  <StateFeedback v-if="status === 'loading'" type="loading" />

  <StateFeedback
    v-else-if="status === 'error'"
    type="error"
    :message="errorMessage"
  />

  <StateFeedback
    v-else-if="projects.length === 0"
    type="empty"
    :message="emptyMessage"
    @reset="emit('reset')"
  />

  <div v-else class="projects-grid">
    <div
      v-for="project in projects"
      :key="project.id"
      :class="{ 'project-reveal': animateItems }"
      class="project-slot"
    >
      <ProjectCard :project="project" @inspect="emit('inspect', $event)" />
    </div>
  </div>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
}

.project-slot {
  display: flex;
}

.project-slot > * {
  width: 100%;
}

@media (max-width: 960px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
