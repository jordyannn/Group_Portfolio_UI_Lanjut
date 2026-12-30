<script setup>
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Figma,
  FolderGit2,
  Github,
  Linkedin,
  Mail
} from 'lucide-vue-next';

import SkillBadge from '../components/SkillBadge.vue';
import { safiraProfile, safiraProjects } from '../data/safiraData';
import { usePortfolio } from '../stores/usePortfolio';

const router = useRouter();
const { state, loadProjects } = usePortfolio();

const member = computed(() => {
  const fromApi = state.teamMembers.find((m) => m.id === 'safira' && !m.isPending);
  return fromApi || safiraProfile;
});

const memberProjects = computed(() => {
  const apiEntries = state.projects
    .filter((p) => !p.isPending)
    .map((project) => {
      const contribution = project.contributions.find((c) => c.memberId === 'safira');
      return contribution ? { project, contribution } : null;
    })
    .filter(Boolean);

  if (apiEntries.length > 0) {
    return apiEntries;
  }

  return safiraProjects.map((project) => ({
    project,
    contribution: project.contributions[0]
  }));
});

function isDesignCategory(category = '') {
  return category.toLowerCase().includes('ui/ux') || category.toLowerCase().includes('design');
}

function handleCardClick(event, projectId) {
  if (event.target.closest('a, button')) return;
  router.push(`/projects/${projectId}`);
}

onMounted(async () => {
  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});
</script>

<template>
  <section class="page-section">
    <div class="container member-container">
      <RouterLink to="/team" class="back-link">
        <ArrowLeft :size="15" :stroke-width="1.6" />
        <span>Back to Team</span>
      </RouterLink>

      <div class="profile-hero">
        <div class="portrait-frame">
          <img
            :src="member.avatar"
            :alt="member.name"
            class="portrait-img"
            :style="{ objectPosition: member.avatarPosition || 'center center' }"
          />
          <div class="holo-rim" aria-hidden="true"></div>
        </div>

        <div class="profile-info">
          <p class="profile-eyebrow">Profil Anggota · {{ member.location || 'Jakarta, ID' }}</p>
          <h1 class="profile-name serif-name">{{ member.name }}</h1>
          <p class="profile-role">{{ member.role }}</p>
          <p class="profile-bio">{{ member.bio }}</p>

          <div class="skills-block">
            <span class="block-label">Focus Areas</span>
            <div class="skills-row">
              <SkillBadge v-for="skill in member.skills" :key="skill" :label="skill" />
            </div>
          </div>

          <div v-if="member.tools?.length" class="skills-block">
            <span class="block-label">Technical Stack &amp; Tools</span>
            <div class="skills-row">
              <SkillBadge v-for="tool in member.tools" :key="tool" :label="tool" />
            </div>
          </div>

          <div class="links-row">
            <a
              v-if="member.github"
              :href="member.github"
              target="_blank"
              rel="noreferrer"
              class="ext-link"
            >
              <Github :size="15" :stroke-width="1.6" />
              <span>GitHub</span>
              <ArrowUpRight :size="14" :stroke-width="1.6" />
            </a>
            <a
              v-if="member.linkedin"
              :href="member.linkedin"
              target="_blank"
              rel="noreferrer"
              class="ext-link"
            >
              <Linkedin :size="15" :stroke-width="1.6" />
              <span>LinkedIn</span>
              <ArrowUpRight :size="14" :stroke-width="1.6" />
            </a>
            <a
              v-if="member.email"
              :href="`mailto:${member.email}`"
              class="ext-link"
            >
              <Mail :size="15" :stroke-width="1.6" />
              <span>Email</span>
              <ArrowUpRight :size="14" :stroke-width="1.6" />
            </a>
          </div>
        </div>
      </div>

      <section class="assigned-section">
        <div class="assigned-head">
          <div>
            <h2 class="assigned-heading">Assigned Projects</h2>
            <p class="assigned-sub">Daftar proyek yang ditangani beserta kontribusi dan tautan terkait.</p>
          </div>
          <span class="count-pill tabular-nums">{{ memberProjects.length }}</span>
        </div>

        <div class="assigned-list">
          <article
            v-for="entry in memberProjects"
            :key="entry.project.id"
            class="assigned-card"
            @click="handleCardClick($event, entry.project.id)"
          >
            <div class="assigned-media">
              <img
                v-if="entry.project.thumbnail"
                :src="entry.project.thumbnail"
                :alt="entry.project.title"
                class="assigned-thumb"
                loading="lazy"
              />
              <div v-else class="assigned-placeholder" aria-hidden="true">
                <Figma
                  v-if="isDesignCategory(entry.project.category)"
                  :size="22"
                  :stroke-width="1.5"
                />
                <Code2 v-else :size="22" :stroke-width="1.5" />
                <span class="placeholder-tag">
                  {{ isDesignCategory(entry.project.category) ? 'UI/UX' : 'Web App' }}
                </span>
              </div>
            </div>

            <div class="assigned-info">
              <div class="assigned-meta">
                <span class="meta-category">{{ entry.project.category }}</span>
                <span v-if="entry.project.year" class="meta-dot" aria-hidden="true">·</span>
                <span v-if="entry.project.year" class="tabular-nums">{{ entry.project.year }}</span>
              </div>

              <h3 class="assigned-title">{{ entry.project.title }}</h3>
              <p v-if="entry.project.summary" class="assigned-summary">
                {{ entry.project.summary }}
              </p>

              <p class="assigned-task">
                <span class="task-label">Kontribusi:</span> {{ entry.contribution.task }}
              </p>

              <div v-if="entry.project.techStack?.length" class="assigned-tech">
                <SkillBadge
                  v-for="tech in entry.project.techStack"
                  :key="tech"
                  :label="tech"
                />
              </div>
            </div>

            <div class="assigned-actions">
              <RouterLink :to="`/projects/${entry.project.id}`" class="inspect-btn">
                <span>Lihat Detail</span>
                <ArrowUpRight :size="15" :stroke-width="1.6" />
              </RouterLink>

              <a
                v-if="entry.project.repoUrl"
                :href="entry.project.repoUrl"
                target="_blank"
                rel="noreferrer"
                class="repo-btn"
              >
                <FolderGit2 :size="14" :stroke-width="1.6" />
                <span>Repositori</span>
                <ExternalLink :size="13" :stroke-width="1.6" />
              </a>

              <a
                v-else-if="entry.project.designUrl"
                :href="entry.project.designUrl"
                target="_blank"
                rel="noreferrer"
                class="repo-btn"
              >
                <Figma :size="14" :stroke-width="1.6" />
                <span>Desain Figma</span>
                <ExternalLink :size="13" :stroke-width="1.6" />
              </a>

              <a
                v-else-if="entry.project.demoUrl"
                :href="entry.project.demoUrl"
                target="_blank"
                rel="noreferrer"
                class="repo-btn"
              >
                <ExternalLink :size="14" :stroke-width="1.6" />
                <span>Buka Demo</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.page-section {
  padding-block: 48px 96px;
}

.member-container {
  max-width: 1020px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  margin-bottom: 28px;
}

.back-link:hover {
  color: var(--ink-primary);
}

.profile-hero {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 44px;
  align-items: center;
  padding-bottom: 48px;
  border-bottom: 1px solid var(--border-hairline);
}

.portrait-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 4.4;
  border-radius: var(--radius-card);
  overflow: hidden;
  background: linear-gradient(180deg, var(--frame-dark-top) 0%, var(--frame-dark-bot) 100%);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-soft);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.14) brightness(1);
  transition: transform 0.45s var(--ease-editorial), filter 0.45s var(--ease-editorial);
}

.portrait-frame:hover .portrait-img {
  filter: grayscale(100%) contrast(1.18) brightness(1.03);
  transform: scale(1.02);
}

.holo-rim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    var(--holo-beam-top) 0%,
    transparent 58%,
    var(--holo-beam-bot) 100%
  );
  opacity: 0.32;
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.profile-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.profile-name {
  font-size: clamp(2.25rem, 4.1vw, 3.25rem);
  line-height: 1.04;
  color: var(--ink-primary);
}

.profile-role {
  font-size: 15px;
  font-weight: 600;
  color: var(--ink-secondary);
}

.profile-bio {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 58ch;
}

.skills-block {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.block-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.links-row {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
  transition: border-color 0.2s, transform 0.2s var(--ease-editorial);
}

.ext-link:hover {
  border-color: var(--ink-primary);
  transform: translateY(-1px);
}

.assigned-section {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.assigned-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.assigned-heading {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.assigned-sub {
  margin-top: 4px;
  font-size: 14px;
  color: var(--ink-muted);
}

.count-pill {
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-secondary);
}

.assigned-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.assigned-card {
  display: grid;
  grid-template-columns: 144px 1fr auto;
  align-items: start;
  gap: 22px;
  padding: 20px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  cursor: pointer;
  transition:
    border-color 0.25s var(--ease-editorial),
    box-shadow 0.25s var(--ease-editorial),
    transform 0.25s var(--ease-editorial);
}

.assigned-card:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-soft);
  transform: translateY(-2px);
}

.assigned-media {
  width: 144px;
  height: 108px;
  border-radius: var(--radius-inner);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-subtle);
  flex-shrink: 0;
}

.assigned-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.08);
}

.assigned-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background:
    radial-gradient(circle at 50% 0%, var(--holo-beam-mid) 0%, transparent 72%),
    var(--bg-subtle);
  color: var(--ink-secondary);
}

.placeholder-tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-muted);
}

.assigned-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.assigned-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.meta-category {
  color: var(--ink-secondary);
}

.assigned-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.assigned-summary {
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-secondary);
}

.assigned-task {
  font-size: 13.5px;
  line-height: 1.58;
  color: var(--ink-secondary);
  padding: 10px 12px;
  border-radius: var(--radius-inner);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  margin-top: 2px;
}

.task-label {
  font-weight: 600;
  color: var(--ink-primary);
}

.assigned-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.assigned-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-self: center;
}

.inspect-btn,
.repo-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  min-width: 146px;
  transition: opacity 0.2s, border-color 0.2s, background-color 0.2s;
}

.inspect-btn {
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}

.inspect-btn:hover {
  opacity: 0.88;
}

.repo-btn {
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  border: 1px solid var(--border-hairline);
}

.repo-btn:hover {
  border-color: var(--ink-primary);
  background-color: var(--bg-surface);
}

@media (max-width: 860px) {
  .profile-hero {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .portrait-frame {
    max-width: 320px;
  }

  .assigned-card {
    grid-template-columns: 1fr;
    align-items: flex-start;
    gap: 16px;
  }

  .assigned-media {
    width: 100%;
    height: 168px;
  }

  .assigned-actions {
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .inspect-btn,
  .repo-btn {
    flex: 1;
    min-width: 140px;
  }
}
</style>
