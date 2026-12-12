<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, ExternalLink, Figma, FolderGit2 } from 'lucide-vue-next';

import BaseCard from '../components/base/BaseCard.vue';
import BaseButton from '../components/base/BaseButton.vue';
import SkillBadge from '../components/SkillBadge.vue';
import StateFeedback from '../components/StateFeedback.vue';
import { usePortfolio } from '../stores/usePortfolio';

const route = useRoute();
const { state, loadProjects } = usePortfolio();

const project = computed(() => {
  return state.projects.find((p) => p.id === route.params.id) || null;
});

function isDesignCategory(category = '') {
  return category.toLowerCase().includes('ui/ux') || category.toLowerCase().includes('design');
}

onMounted(async () => {
  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});
</script>

<template>
  <section class="page-section">
    <div class="container detail-container">
      <RouterLink to="/projects" class="back-link">
        <ArrowLeft :size="15" :stroke-width="1.6" />
        <span>Back to Projects</span>
      </RouterLink>

      <StateFeedback v-if="state.status === 'loading'" type="loading" />

      <StateFeedback
        v-else-if="state.status === 'error'"
        type="error"
        :message="state.errorMessage"
      />

      <div v-else-if="!project" class="not-found-box">
        <h1 class="not-found-title">Project not found</h1>
        <p class="not-found-desc">Studi kasus yang diminta tidak tersedia.</p>
        <BaseButton to="/projects" variant="primary" size="md">Browse Projects</BaseButton>
      </div>

      <!-- Asymmetrical 2:1 Layout (2fr F-Pattern Content, 1fr Sticky Conversion Pane) -->
      <div v-else class="asym-layout">
        <article class="case-article">
          <header class="case-header">
            <div class="case-meta">
              <span class="meta-pill">{{ project.category }}</span>
              <span class="meta-year tabular-nums">{{ project.year }}</span>
            </div>
            <h1 class="case-title">{{ project.title }}</h1>
            <p class="case-summary">{{ project.summary }}</p>
          </header>

          <div class="case-visual">
            <img
              v-if="project.thumbnail"
              :src="project.thumbnail"
              :alt="project.title"
              class="case-img"
              :class="{ 'is-color': project.colorThumbnail }"
            />
            <div v-else class="case-placeholder" aria-hidden="true">
              <Figma v-if="isDesignCategory(project.category)" :size="36" :stroke-width="1.4" />
              <Code2 v-else :size="36" :stroke-width="1.4" />
              <span class="case-placeholder-label">{{ project.title }}</span>
              <span class="case-placeholder-sub">{{ project.category }}</span>
            </div>
          </div>

          <section class="f-section">
            <h2 class="f-heading">Background</h2>
            <p class="f-text">{{ project.background }}</p>
          </section>

          <section class="f-section">
            <h2 class="f-heading">Objectives</h2>
            <ul class="f-bullets">
              <li v-for="obj in project.objectives" :key="obj">{{ obj }}</li>
            </ul>
          </section>

          <section class="f-section">
            <h2 class="f-heading">Key Features</h2>
            <ul class="feature-list">
              <li v-for="feat in project.features" :key="feat" class="feature-item">
                <CheckCircle2 :size="16" :stroke-width="1.6" />
                <span>{{ feat }}</span>
              </li>
            </ul>
          </section>

          <section class="f-section">
            <h2 class="f-heading">Team Contributions</h2>
            <div class="contrib-grid">
              <RouterLink
                v-for="contrib in project.contributions"
                :key="contrib.memberId"
                :to="`/team/${contrib.memberId}`"
                class="contrib-card"
              >
                <div class="contrib-head">
                  <div>
                    <span class="contrib-name serif-name">{{ contrib.memberName }}</span>
                    <p class="contrib-role">{{ contrib.role }}</p>
                  </div>
                  <ArrowUpRight :size="15" :stroke-width="1.6" class="contrib-arrow" />
                </div>
                <p class="contrib-task">{{ contrib.task }}</p>
              </RouterLink>
            </div>
          </section>
        </article>

        <!-- Sticky Conversion Sidebar (1fr) -->
        <aside class="sticky-pane" aria-label="Project specifications and actions">
          <BaseCard padding="lg">
            <div class="pane-content">
              <div class="pane-block">
                <h2 class="pane-heading">Project Overview</h2>
                <dl class="spec-list">
                  <div class="spec-row">
                    <dt>Category</dt>
                    <dd>{{ project.category }}</dd>
                  </div>
                  <div class="spec-row">
                    <dt>Year</dt>
                    <dd class="tabular-nums">{{ project.year }}</dd>
                  </div>
                  <div class="spec-row">
                    <dt>Team Size</dt>
                    <dd class="tabular-nums">{{ project.contributions.length }} Builders</dd>
                  </div>
                </dl>
              </div>

              <div class="pane-block">
                <h3 class="pane-subhead">Tech Stack</h3>
                <div class="stack-row">
                  <SkillBadge v-for="tech in project.techStack" :key="tech" :label="tech" />
                </div>
              </div>

              <div class="pane-actions">
                <BaseButton
                  v-if="project.repoUrl"
                  :href="project.repoUrl"
                  variant="primary"
                  size="lg"
                  block
                >
                  <FolderGit2 :size="16" :stroke-width="1.6" />
                  <span>Buka Repositori</span>
                  <ExternalLink :size="15" :stroke-width="1.6" />
                </BaseButton>
                <BaseButton
                  v-else-if="project.designUrl"
                  :href="project.designUrl"
                  variant="primary"
                  size="lg"
                  block
                >
                  <Figma :size="16" :stroke-width="1.6" />
                  <span>Buka Desain Figma</span>
                  <ExternalLink :size="15" :stroke-width="1.6" />
                </BaseButton>
                <BaseButton
                  v-else-if="project.demoUrl"
                  :href="project.demoUrl"
                  variant="primary"
                  size="lg"
                  block
                >
                  <span>Buka Demo</span>
                  <ExternalLink :size="15" :stroke-width="1.6" />
                </BaseButton>
                <BaseButton v-else to="/contact" variant="primary" size="lg" block>
                  <span>Start Similar Project</span>
                  <ArrowUpRight :size="16" :stroke-width="1.6" />
                </BaseButton>
                <BaseButton to="/projects" variant="outline" size="md" block>
                  <span>All Projects</span>
                </BaseButton>
              </div>
            </div>
          </BaseCard>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-section {
  padding-block: var(--space-12) var(--space-16);
}

.detail-container {
  max-width: 1200px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  margin-bottom: var(--space-6);
}

.back-link:hover {
  color: var(--ink-primary);
}

.asym-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-12);
  align-items: start;
}

.case-article {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.case-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.case-meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.meta-pill {
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
}

.meta-year {
  font-size: 13px;
  color: var(--ink-muted);
}

.case-title {
  font-size: clamp(2rem, 4.2vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: var(--ink-primary);
}

.case-summary {
  font-size: 16px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 60ch;
}

.case-visual {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-card);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-subtle);
}

.case-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.06);
}

.case-img.is-color {
  filter: none;
}

.case-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
  text-align: center;
  background:
    radial-gradient(circle at 50% 0%, var(--holo-beam-mid) 0%, transparent 72%),
    var(--bg-subtle);
  color: var(--ink-secondary);
}

.case-placeholder-label {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink-primary);
}

.case-placeholder-sub {
  font-size: 13px;
  color: var(--ink-muted);
}

.f-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-hairline);
}

.f-heading {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.f-text {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 62ch;
}

.f-bullets {
  padding-left: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  font-size: 15px;
  color: var(--ink-secondary);
}

.feature-item svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--ink-primary);
}

.contrib-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-4);
}

.contrib-card {
  padding: var(--space-4);
  border-radius: 16px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  transition: border-color 0.25s var(--ease-editorial), transform 0.25s var(--ease-editorial);
}

.contrib-card:hover {
  border-color: var(--ink-primary);
  transform: translateY(-2px);
}

.contrib-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

.contrib-name {
  font-size: 22px;
  line-height: 1.05;
  color: var(--ink-primary);
}

.contrib-role {
  margin-top: 2px;
  font-size: 12px;
  color: var(--ink-muted);
}

.contrib-arrow {
  color: var(--ink-muted);
  flex-shrink: 0;
}

.contrib-task {
  font-size: 13px;
  line-height: 1.55;
  color: var(--ink-secondary);
}

/* Sticky Conversion Pane */
.sticky-pane {
  position: sticky;
  top: 96px;
  align-self: start;
}

.pane-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.pane-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.pane-heading {
  font-size: 16px;
  font-weight: 700;
  color: var(--ink-primary);
}

.pane-subhead {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.spec-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.spec-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--border-hairline);
}

.spec-row dt {
  color: var(--ink-muted);
}

.spec-row dd {
  font-weight: 600;
  color: var(--ink-primary);
}

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.pane-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-2);
}

.not-found-box {
  padding: var(--space-8);
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}

.not-found-title {
  font-size: 24px;
  font-weight: 700;
}

.not-found-desc {
  font-size: 14px;
  color: var(--ink-secondary);
}

@media (max-width: 900px) {
  .asym-layout {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }

  .sticky-pane {
    position: static;
  }
}
</style>
