<script setup>
import { onMounted, onUnmounted } from 'vue';
import { X, ArrowUpRight, Github, Linkedin } from 'lucide-vue-next';
import SkillBadge from './SkillBadge.vue';

defineProps({
  member: {
    type: Object,
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'inspect-project']);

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
    :aria-label="`Projects handled by ${member.name}`"
    @click.self="emit('close')"
  >
    <div class="modal-panel" data-lenis-prevent>
      <header class="modal-header">
        <div class="member-summary">
          <div>
            <h2 class="member-title serif-name">{{ member.name }}</h2>
            <p class="member-role">{{ member.role }}</p>
          </div>
        </div>

        <button
          type="button"
          class="close-btn"
          aria-label="Close member projects popup"
          @click="emit('close')"
        >
          <X :size="18" :stroke-width="1.6" />
        </button>
      </header>

      <div class="modal-body">
        <div class="profile-strip">
          <p class="member-bio">{{ member.bio }}</p>
          <div class="profile-meta">
            <div class="skills-row">
              <SkillBadge v-for="skill in member.skills" :key="skill" :label="skill" />
            </div>
            <div class="links-row">
              <a
                :href="member.github"
                target="_blank"
                rel="noreferrer"
                class="ext-link"
                :aria-label="`${member.name} GitHub`"
              >
                <Github :size="15" :stroke-width="1.6" />
                <span>GitHub</span>
              </a>
              <a
                :href="member.linkedin"
                target="_blank"
                rel="noreferrer"
                class="ext-link"
                :aria-label="`${member.name} LinkedIn`"
              >
                <Linkedin :size="15" :stroke-width="1.6" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div class="projects-section">
          <div class="projects-head">
            <h3 class="section-label">Assigned Projects</h3>
            <span class="count-pill tabular-nums">{{ items.length }}</span>
          </div>

          <p v-if="isLoading" class="state-note">Memuat daftar proyek dari API...</p>
          <p v-else-if="items.length === 0" class="state-note">
            Belum ada proyek yang terdata untuk anggota ini.
          </p>

          <div v-else class="assigned-list">
            <article
              v-for="entry in items"
              :key="entry.project.id"
              class="assigned-card"
            >
              <img
                :src="entry.project.thumbnail"
                :alt="entry.project.title"
                class="assigned-thumb"
                loading="lazy"
              />
              <div class="assigned-info">
                <div class="assigned-meta">
                  <span class="meta-cat">{{ entry.project.category }}</span>
                  <span class="meta-year tabular-nums">{{ entry.project.year }}</span>
                </div>
                <h4 class="assigned-title">{{ entry.project.title }}</h4>
                <p class="assigned-task">{{ entry.contribution.task }}</p>
              </div>
              <button
                type="button"
                class="inspect-btn"
                @click="emit('inspect-project', entry.project)"
              >
                <span>Inspect</span>
                <ArrowUpRight :size="15" :stroke-width="1.6" />
              </button>
            </article>
          </div>
        </div>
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
  max-width: 780px;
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
  gap: 16px;
  padding: 18px 24px;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-hairline);
}

.member-summary {
  display: flex;
  align-items: center;
}

.member-title {
  font-size: 28px;
  line-height: 1.05;
  color: var(--ink-primary);
}

.member-role {
  font-size: 13px;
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
  flex-shrink: 0;
}

.close-btn:hover {
  background-color: var(--bg-subtle);
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.modal-body > * {
  flex-shrink: 0;
}

.profile-strip {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-hairline);
}

.member-bio {
  font-size: 14px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.profile-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.links-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
  transition: border-color 0.2s;
}

.ext-link:hover {
  border-color: var(--ink-primary);
}

.projects-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.projects-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.count-pill {
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
}

.state-note {
  font-size: 14px;
  color: var(--ink-muted);
}

.assigned-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.assigned-card {
  display: grid;
  grid-template-columns: 88px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 14px;
  border-radius: 14px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
}

.assigned-thumb {
  width: 88px;
  height: 64px;
  border-radius: 10px;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.08);
  background-color: var(--bg-subtle);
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
  font-size: 16px;
  font-weight: 600;
  color: var(--ink-primary);
}

.assigned-task {
  font-size: 13px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.inspect-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 10px;
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.inspect-btn:hover {
  opacity: 0.88;
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 12px;
  }

  .assigned-card {
    grid-template-columns: 1fr;
    align-items: flex-start;
  }

  .assigned-thumb {
    width: 100%;
    height: 140px;
  }

  .inspect-btn {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
