<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft, SlidersHorizontal } from 'lucide-vue-next';

import SearchBar from '../components/features/SearchBar.vue';
import CategoryFilter from '../components/features/CategoryFilter.vue';
import ProjectGrid from '../components/features/ProjectGrid.vue';
import ProjectCrudModal from '../components/features/ProjectCrudModal.vue';
import ManagePinModal from '../components/features/ManagePinModal.vue';
import { usePortfolio } from '../stores/usePortfolio';
import { useManagePin } from '../stores/useManagePin';

const router = useRouter();
const crudModalOpen = ref(false);
const pinModalOpen = ref(false);

const { unlock } = useManagePin();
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

function openManage() {
  pinModalOpen.value = true;
}

function handleUnlocked() {
  pinModalOpen.value = false;
  crudModalOpen.value = true;
}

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
          <p class="page-lead">
            Telusuri studi kasus tim berdasarkan kategori, kata kunci, atau kelola data proyek
            melalui panel admin.
          </p>
        </div>

        <div class="manage-top-actions">
          <button
            type="button"
            class="manage-primary-btn"
            @click="openManage"
          >
            <SlidersHorizontal :size="20" :stroke-width="1.8" />
            <span>Manage Projects</span>
          </button>
        </div>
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
    </div>

    <ManagePinModal
      v-if="pinModalOpen"
      :on-verify="unlock"
      @close="pinModalOpen = false"
      @unlocked="handleUnlocked"
    />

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
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 52ch;
}

.controls-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
}

.manage-top-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  flex-wrap: wrap;
}

.manage-primary-btn {
  height: 56px;
  padding: 0 28px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--ink-primary);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  box-shadow: var(--shadow-focal);
  transition: opacity 0.2s var(--ease-editorial), transform 0.2s var(--ease-editorial);
}

.manage-primary-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

@media (max-width: 960px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .manage-top-actions {
    width: 100%;
  }

  .manage-primary-btn {
    width: 100%;
    min-width: 200px;
  }
}
</style>
