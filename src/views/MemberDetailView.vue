<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowLeft, ArrowUpRight, Clock, Github, Linkedin } from 'lucide-vue-next';

import SkillBadge from '../components/SkillBadge.vue';
import StateFeedback from '../components/StateFeedback.vue';
import { usePortfolio } from '../stores/usePortfolio';

const route = useRoute();
const { state, loadProjects } = usePortfolio();

const member = computed(() => {
  const id = String(route.params.id || '').toLowerCase();
  return state.teamMembers.find((m) => m.id === id) || null;
});

const memberProjects = computed(() => {
  if (!member.value) return [];
  const memberId = member.value.id;
  return state.projects
    .map((project) => {
      const contribution = project.contributions.find((c) => c.memberId === memberId);
      return contribution ? { project, contribution } : null;
    })
    .filter(Boolean);
});

onMounted(async () => {
  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});
</script>

<template>
  <section class="page-section">
    <div class="container member-container">
      <RouterLink to="/#team" class="back-link">
        <ArrowLeft :size="15" :stroke-width="1.6" />
        <span>Back to Team</span>
      </RouterLink>

      <StateFeedback
        v-if="state.status === 'loading' || state.status === 'idle'"
        type="loading"
      />

      <StateFeedback
        v-else-if="state.status === 'error' && !member"
        type="error"
        :message="state.errorMessage"
      />

      <div v-else-if="!member" class="not-found-box">
        <h1 class="not-found-title">Member not found</h1>
        <p class="not-found-desc">Profil anggota tim yang diminta tidak ditemukan.</p>
        <RouterLink to="/#team" class="back-btn">Meet the Team</RouterLink>
      </div>

      <template v-else>
        <div class="profile-hero">
          <div class="portrait-frame">
            <img :src="member.avatar" :alt="member.name" class="portrait-img" />
            <div class="holo-rim" aria-hidden="true"></div>
          </div>

          <div class="profile-info">
            <p class="profile-eyebrow">Team Profile · Jakarta, ID</p>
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
                :href="member.linkedin"
                target="_blank"
                rel="noreferrer"
                class="ext-link"
              >
                <Linkedin :size="15" :stroke-width="1.6" />
                <span>LinkedIn</span>
                <ArrowUpRight :size="14" :stroke-width="1.6" />
              </a>
            </div>
          </div>
        </div>

        <section v-if="member.experiences?.length" class="assigned-section">
          <div class="assigned-head">
            <h2 class="assigned-heading">Work Experience</h2>
            <span class="count-pill tabular-nums">{{ member.experiences.length }}</span>
          </div>

          <ol class="exp-list">
            <li v-for="exp in member.experiences" :key="exp.id" class="exp-item">
              <div class="exp-meta">
                <span>{{ exp.type }}</span>
                <span v-if="exp.period" class="tabular-nums">{{ exp.period }}</span>
              </div>
              <h3 class="exp-title">
                {{ exp.position }}
                <span class="exp-company">· {{ exp.company }}</span>
              </h3>
              <p class="exp-desc">{{ exp.description }}</p>
              <ul v-if="exp.responsibilities?.length" class="exp-points">
                <li v-for="point in exp.responsibilities" :key="point">{{ point }}</li>
              </ul>
              <div v-if="exp.skills?.length" class="skills-row">
                <SkillBadge v-for="skill in exp.skills" :key="skill" :label="skill" />
              </div>
            </li>
          </ol>
        </section>

        <section v-if="member.certifications?.length" class="assigned-section">
          <div class="assigned-head">
            <h2 class="assigned-heading">Certifications &amp; Training</h2>
            <span class="count-pill tabular-nums">{{ member.certifications.length }}</span>
          </div>

          <ul class="cert-list">
            <li v-for="cert in member.certifications" :key="cert.id" class="cert-item">
              <div class="cert-info">
                <div class="exp-meta">
                  <span>{{ cert.type }}</span>
                  <span class="tabular-nums">{{ cert.date }}</span>
                </div>
                <h3 class="cert-title">{{ cert.title }}</h3>
                <p class="cert-issuer">{{ cert.issuer }}</p>
              </div>
              <a
                v-if="cert.url"
                :href="cert.url"
                target="_blank"
                rel="noreferrer"
                class="ext-link"
              >
                <span>View</span>
                <ArrowUpRight :size="14" :stroke-width="1.6" />
              </a>
            </li>
          </ul>
        </section>

        <section class="assigned-section">
          <div class="assigned-head">
            <h2 class="assigned-heading">Assigned Projects</h2>
            <span class="count-pill tabular-nums">{{ memberProjects.length }}</span>
          </div>

          <StateFeedback v-if="state.status === 'loading'" type="loading" />

          <StateFeedback
            v-else-if="state.status === 'error'"
            type="error"
            :message="state.errorMessage"
          />

          <p v-else-if="memberProjects.length === 0" class="empty-note">
            Belum ada proyek yang terdata untuk anggota ini.
          </p>

          <div v-else class="assigned-list">
            <article
              v-for="entry in memberProjects"
              :key="entry.project.id"
              class="assigned-card"
            >
              <img
                v-if="entry.project.thumbnail"
                :src="entry.project.thumbnail"
                :alt="entry.project.title"
                class="assigned-thumb"
                :class="{ 'is-color': entry.project.colorThumbnail }"
                loading="lazy"
              />
              <div v-else class="assigned-thumb assigned-thumb-empty" aria-hidden="true">
                <Clock :size="18" :stroke-width="1.5" />
              </div>
              <div class="assigned-info">
                <div class="assigned-meta">
                  <span>{{ entry.project.category }}</span>
                  <span class="tabular-nums">{{ entry.project.year }}</span>
                </div>
                <h3 class="assigned-title">{{ entry.project.title }}</h3>
                <p class="assigned-task">{{ entry.contribution.task }}</p>
              </div>
              <RouterLink :to="`/projects/${entry.project.id}`" class="inspect-btn">
                <span>Inspect Case Study</span>
                <ArrowUpRight :size="15" :stroke-width="1.6" />
              </RouterLink>
            </article>
          </div>
        </section>
      </template>
    </div>
  </section>
</template>

<style scoped>
.page-section {
  padding-block: 48px 96px;
}

.member-container {
  max-width: 980px;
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
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s var(--ease-editorial);
}

.portrait-frame:hover .portrait-img {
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
  opacity: 0.35;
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
  font-size: clamp(2.5rem, 4.5vw, 3.5rem);
  line-height: 1;
  color: var(--ink-primary);
}

.profile-role {
  font-size: 15px;
  font-weight: 500;
  color: var(--ink-secondary);
}

.profile-bio {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 54ch;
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
  transition: border-color 0.2s;
}

.ext-link:hover {
  border-color: var(--ink-primary);
}

.assigned-section {
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.assigned-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.assigned-heading {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.count-pill {
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-secondary);
}

.exp-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.exp-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-block: 20px;
  border-top: 1px solid var(--border-hairline);
}

.exp-item:last-child {
  border-bottom: 1px solid var(--border-hairline);
}

.exp-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--ink-muted);
}

.exp-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--ink-primary);
}

.exp-company {
  font-weight: 500;
  color: var(--ink-secondary);
}

.exp-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 68ch;
}

.exp-points {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-secondary);
  max-width: 68ch;
}

.cert-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.cert-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
}

.cert-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cert-title {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink-primary);
}

.cert-issuer {
  font-size: 13px;
  color: var(--ink-secondary);
}

@media (max-width: 820px) {
  .cert-list {
    grid-template-columns: 1fr;
  }
}

.empty-note {
  font-size: 14px;
  color: var(--ink-muted);
}

.assigned-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.assigned-card {
  display: grid;
  grid-template-columns: 112px 1fr auto;
  align-items: center;
  gap: 20px;
  padding: 16px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
}

.assigned-thumb {
  width: 112px;
  height: 76px;
  border-radius: var(--radius-inner);
  object-fit: cover;
  background-color: var(--bg-subtle);
}

.assigned-thumb.is-color {
  filter: none;
}

.assigned-thumb-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
  border: 1px solid var(--border-hairline);
}

.assigned-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.assigned-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--ink-muted);
}

.assigned-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--ink-primary);
}

.assigned-task {
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-secondary);
}

.inspect-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}

.inspect-btn:hover {
  opacity: 0.88;
}

.not-found-box {
  padding: 40px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.not-found-title {
  font-size: 24px;
  font-weight: 700;
}

.not-found-desc {
  font-size: 14px;
  color: var(--ink-secondary);
}

.back-btn {
  margin-top: 6px;
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
}

@media (max-width: 820px) {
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
  }

  .assigned-thumb {
    width: 100%;
    height: 160px;
  }

  .inspect-btn {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
