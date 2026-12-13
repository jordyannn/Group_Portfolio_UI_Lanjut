<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { ArrowUpRight, Github, Linkedin, User } from 'lucide-vue-next';
import SkillBadge from './SkillBadge.vue';

const props = defineProps({
  members: {
    type: Array,
    required: true
  },
  onJump: {
    type: Function,
    default: null
  }
});

const emit = defineEmits(['select-member']);

const activeIndex = ref(0);
const chapterRefs = ref([]);

const activeMember = computed(() => props.members[activeIndex.value] || props.members[0]);

function formatIndex(idx) {
  return String(idx + 1).padStart(2, '0');
}

function setChapterRef(el, idx) {
  if (el) chapterRefs.value[idx] = el;
}

function jumpToMember(id, idx) {
  activeIndex.value = idx;
  const selector = `#team-member-${id}`;
  if (props.onJump) {
    props.onJump(selector);
    return;
  }
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

let observer = null;

function setupObserver() {
  if (typeof IntersectionObserver === 'undefined') return;
  if (observer) {
    observer.disconnect();
    observer = null;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = chapterRefs.value.indexOf(entry.target);
          if (idx !== -1) {
            activeIndex.value = idx;
          }
        }
      }
    },
    {
      rootMargin: '-38% 0px -42% 0px',
      threshold: 0.05
    }
  );

  for (const el of chapterRefs.value) {
    if (el) observer.observe(el);
  }
}

watch(
  () => props.members.length,
  async (len) => {
    if (len > 0) {
      chapterRefs.value = [];
      activeIndex.value = 0;
      await nextTick();
      setupObserver();
    }
  }
);

onMounted(() => {
  if (props.members.length > 0) {
    setupObserver();
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
});
</script>

<template>
  <section id="team" class="section-block">
    <div class="container">
      <div class="section-header">
        <div>
          <p class="section-eyebrow">Meet the Team</p>
          <h2 class="section-title">Lima peran, satu sistem kerja</h2>
        </div>
        <p class="section-lead">
          Gulir ke bawah untuk menelusuri profil lima anggota tim. Klik tombol proyek pada
          masing-masing anggota untuk melihat daftar pekerjaan yang ditangani.
        </p>
      </div>

      <div v-if="members.length && activeMember" class="team-split">
        <!-- Left Sticky Stage (Desktop) -->
        <aside class="sticky-stage" aria-label="Active team member preview">
          <div class="stage-card">
            <Transition name="stage-fade" mode="out-in">
              <div :key="activeMember.id" class="stage-content">
                <div class="stage-top">
                  <span class="stage-counter tabular-nums">
                    {{ formatIndex(activeIndex) }} / {{ formatIndex(members.length - 1) }}
                  </span>
                  <span class="stage-loc">{{ activeMember.location || 'Jakarta, ID' }}</span>
                </div>

                <div class="stage-img-wrap">
                  <img
                    v-if="activeMember.avatar"
                    :src="activeMember.avatar"
                    :alt="`${activeMember.name}, ${activeMember.role}`"
                    class="stage-img is-active-color"
                    :style="{ objectPosition: activeMember.avatarPosition || 'center center' }"
                  />
                  <div v-else class="stage-placeholder" aria-hidden="true">
                    <User :size="40" :stroke-width="1.3" />
                  </div>
                  <div class="holo-rim" aria-hidden="true"></div>
                </div>

                <div class="stage-meta">
                  <h3 class="stage-name serif-name">{{ activeMember.name }}</h3>
                  <p class="stage-role">{{ activeMember.role }}</p>
                </div>
              </div>
            </Transition>

            <div class="stage-nav" aria-label="Jump to team member">
              <button
                v-for="(m, idx) in members"
                :key="m.id"
                type="button"
                class="stage-pill tabular-nums"
                :class="{ 'is-active': idx === activeIndex }"
                @click="jumpToMember(m.id, idx)"
              >
                {{ formatIndex(idx) }}
              </button>
            </div>
          </div>
        </aside>

        <!-- Right Scrollable Member Chapters -->
        <div class="chapters-col">
          <article
            v-for="(member, idx) in members"
            :id="`team-member-${member.id}`"
            :key="member.id"
            :ref="(el) => setChapterRef(el, idx)"
            class="member-chapter"
            :class="{ 'is-current': idx === activeIndex }"
          >
            <div class="mobile-avatar-wrap">
              <img
                v-if="member.avatar"
                :src="member.avatar"
                :alt="member.name"
                class="mobile-avatar"
                :style="{ objectPosition: member.avatarPosition || 'center center' }"
                loading="lazy"
              />
              <div v-else class="mobile-avatar mobile-placeholder" aria-hidden="true">
                <User :size="36" :stroke-width="1.3" />
              </div>
            </div>

            <div class="chapter-kicker">
              <span class="chapter-index tabular-nums">{{ formatIndex(idx) }}</span>
              <span class="chapter-sep" aria-hidden="true">·</span>
              <span class="chapter-role">{{ member.role }}</span>
            </div>

            <h3 class="chapter-name serif-name">{{ member.name }}</h3>
            <p class="chapter-bio">{{ member.bio }}</p>

            <div class="skills-block">
              <span class="skills-label">Focus Areas</span>
              <div class="skills-list">
                <SkillBadge v-for="skill in member.skills" :key="skill" :label="skill" />
              </div>
            </div>

            <div v-if="member.tools?.length" class="skills-block">
              <span class="skills-label">Technical Stack &amp; Tools</span>
              <div class="skills-list">
                <SkillBadge v-for="tool in member.tools" :key="tool" :label="tool" />
              </div>
            </div>

            <div class="chapter-footer">
              <div v-if="!member.isPending" class="member-links">
                <a
                  :href="member.github"
                  target="_blank"
                  rel="noreferrer"
                  class="icon-link"
                  :aria-label="`${member.name} GitHub`"
                >
                  <Github :size="16" :stroke-width="1.6" />
                </a>
                <a
                  :href="member.linkedin"
                  target="_blank"
                  rel="noreferrer"
                  class="icon-link"
                  :aria-label="`${member.name} LinkedIn`"
                >
                  <Linkedin :size="16" :stroke-width="1.6" />
                </a>
              </div>
              <div v-else></div>

              <button
                v-if="!member.isPending"
                type="button"
                class="view-projects-btn"
                @click="emit('select-member', member)"
              >
                <span>View Projects</span>
                <ArrowUpRight :size="15" :stroke-width="1.6" />
              </button>
              <span v-else class="pending-note">To be added</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 56px;
}

.section-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-bottom: 8px;
}

.section-title {
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: var(--ink-primary);
}

.section-lead {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 46ch;
}

.team-split {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 64px;
  align-items: start;
}

.sticky-stage {
  position: sticky;
  top: 96px;
  align-self: start;
}

.stage-card {
  padding: 16px 16px 20px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: 0 14px 36px rgba(17, 17, 17, 0.05);
}

.stage-top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
  margin-bottom: 12px;
}

.stage-counter {
  color: var(--ink-primary);
  font-weight: 600;
}

.stage-img-wrap {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-inner);
  background: linear-gradient(180deg, var(--frame-dark-top) 0%, var(--frame-dark-bot) 100%);
}

.stage-img {
  width: 100%;
  aspect-ratio: 4 / 4.2;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.16) brightness(0.96);
  transition: filter 0.45s var(--ease-editorial), transform 0.45s var(--ease-editorial);
}

.stage-img.is-active-color,
.stage-card:hover .stage-img {
  filter: grayscale(0%) contrast(1) brightness(1);
}

.stage-card:hover .stage-img {
  transform: scale(1.02);
}

.stage-placeholder,
.mobile-placeholder {
  width: 100%;
  aspect-ratio: 4 / 4.2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
}

.pending-note {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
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

.stage-meta {
  margin-top: 14px;
}

.stage-name {
  font-size: 34px;
  line-height: 1.05;
  color: var(--ink-primary);
}

.stage-role {
  margin-top: 4px;
  font-size: 13px;
  color: var(--ink-muted);
}

.stage-nav {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border-hairline);
  display: flex;
  gap: 8px;
}

.stage-pill {
  flex: 1;
  padding: 7px 0;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-subtle);
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-secondary);
  transition: all 0.25s var(--ease-editorial);
}

.stage-pill:hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
}

.stage-pill.is-active {
  background-color: var(--ink-primary);
  border-color: var(--ink-primary);
  color: var(--bg-surface);
}

.chapters-col {
  display: flex;
  flex-direction: column;
}

.member-chapter {
  padding: 64px 0;
  border-bottom: 1px solid var(--border-hairline);
  opacity: 0.35;
  transition: opacity 0.4s var(--ease-editorial);
}

.member-chapter:first-child {
  padding-top: 8px;
}

.member-chapter:last-child {
  border-bottom: none;
}

.member-chapter.is-current {
  opacity: 1;
}

.mobile-avatar-wrap {
  display: none;
  margin-bottom: 20px;
}

.mobile-avatar {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-inner);
  filter: grayscale(100%) contrast(1.14);
  background-color: var(--frame-dark-bot);
  transition: filter 0.45s var(--ease-editorial);
}

.member-chapter.is-current .mobile-avatar,
.member-chapter:hover .mobile-avatar,
.mobile-avatar:hover {
  filter: grayscale(0%) contrast(1);
}

.chapter-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-muted);
}

.chapter-index {
  font-weight: 600;
  color: var(--ink-primary);
}

.chapter-role {
  font-weight: 500;
  color: var(--ink-secondary);
}

.chapter-name {
  margin-top: 10px;
  font-size: clamp(2.1rem, 3.6vw, 2.85rem);
  line-height: 1.05;
  color: var(--ink-primary);
}

.chapter-bio {
  margin-top: 14px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 56ch;
}

.skills-block {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skills-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chapter-footer {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--border-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.member-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-link {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-secondary);
  transition: border-color 0.2s, color 0.2s;
}

.icon-link:hover {
  border-color: var(--ink-primary);
  color: var(--ink-primary);
}

.view-projects-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
  transition: opacity 0.2s;
}

.view-projects-btn:hover {
  opacity: 0.88;
}

.stage-fade-enter-active,
.stage-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.stage-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.stage-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 960px) {
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .team-split {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .sticky-stage {
    display: none;
  }

  .mobile-avatar-wrap {
    display: block;
  }

  .member-chapter {
    opacity: 1;
    padding: 40px 0;
  }
}
</style>
