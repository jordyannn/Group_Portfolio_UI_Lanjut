<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft, SlidersHorizontal } from 'lucide-vue-next';

import SearchBar from '../components/features/SearchBar.vue';
import CategoryFilter from '../components/features/CategoryFilter.vue';
import ProjectGrid from '../components/features/ProjectGrid.vue';
import ProjectCrudModal from '../components/features/ProjectCrudModal.vue';
import { usePortfolio } from '../stores/usePortfolio';

const router = useRouter();
const crudModalOpen = ref(false);
const {
  state,
  filteredProjects,
  loadProjects,
  addProject,
  editProject,
  removeProject,
  setCategory,
  resetFilters
} = usePortfolio();

function goToProject(project) {
  router.push(`/projects/${project.id}`);
}

onMounted(async () => {
  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});
</script>

<template>
  <section class="page-section">
    <div class="container">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="15" :stroke-width="1.6" />
        <span>Back to Home</span>
      </RouterLink>

      <div class="page-header">
        <div>
          <p class="eyebrow">Selected Projects</p>
          <h1 class="page-title">Katalog Proyek Group 4</h1>
        </div>
        <p class="page-lead">
          Telusuri studi kasus tim berdasarkan kategori, kata kunci, atau uji kondisi pengambilan
          data dari endpoint API.
        </p>
      </div>

      <div class="controls-bar">
        <CategoryFilter
          :categories="state.categories"
          :selected-category="state.selectedCategory"
          @select="setCategory"
        />

        <SearchBar v-model="state.searchQuery" />
      </div>

      <ProjectGrid
        :projects="filteredProjects"
        :status="state.status"
        :error-message="state.errorMessage"
        @inspect="goToProject"
        @reset="resetFilters"
      />

      <div class="crud-trigger-row">
        <button
          type="button"
          class="crud-trigger-btn"
          aria-label="Manage projects"
          title="Manage"
          @click="crudModalOpen = true"
        >
          <SlidersHorizontal :size="12" :stroke-width="1.6" />
        </button>
      </div>
    </div>

    <ProjectCrudModal
      v-if="crudModalOpen"
      :projects="state.projects"
      :members="state.teamMembers"
      :on-create="addProject"
      :on-update="editProject"
      :on-delete="removeProject"
      @close="crudModalOpen = false"
    />
  </section>
</template>

<style scoped>
.page-section {
  padding-block: 48px 96px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  margin-bottom: 24px;
}

.back-link:hover {
  color: var(--ink-primary);
}

.page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 36px;
}

.eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-bottom: 8px;
}

.page-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
}

.page-lead {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 46ch;
}

.controls-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
}

.crud-trigger-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
}

.crud-trigger-btn {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-subtle);
  background-color: transparent;
  border: 1px solid transparent;
  opacity: 0.45;
  transition: opacity 0.2s, border-color 0.2s, color 0.2s, background-color 0.2s;
}

.crud-trigger-btn:hover {
  opacity: 1;
  color: var(--ink-primary);
  background-color: var(--bg-surface);
  border-color: var(--border-hairline);
}

@media (max-width: 960px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
