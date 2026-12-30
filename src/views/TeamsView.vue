<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  User
} from 'lucide-vue-next';

import SkillBadge from '../components/SkillBadge.vue';
import { usePortfolio } from '../stores/usePortfolio';

const router = useRouter();
const { state, loadProjects } = usePortfolio();

const activeIndex = ref(0);
const slideDirection = ref('slide-next');

const members = computed(() => state.teamMembers);
const activeMember = computed(() => members.value[activeIndex.value] || members.value[0]);

function formatIndex(idx) {
  return String(idx + 1).padStart(2, '0');
}

function goToSlide(idx) {
  const total = members.value.length;
  if (!total || idx === activeIndex.value) return;
  const clamped = (idx + total) % total;
  slideDirection.value = idx > activeIndex.value ? 'slide-next' : 'slide-prev';
  activeIndex.value = clamped;
}

function nextSlide() {
  if (!members.value.length) return;
  slideDirection.value = 'slide-next';
  activeIndex.value = (activeIndex.value + 1) % members.value.length;
}

function prevSlide() {
  if (!members.value.length) return;
  slideDirection.value = 'slide-prev';
  activeIndex.value = (activeIndex.value - 1 + members.value.length) % members.value.length;
}

function viewMemberProfile(member) {
  if (!member || member.isPending) return;
  router.push(`/team/${member.id}`);
}

let touchStartX = 0;

function onTouchStart(e) {
  touchStartX = e.changedTouches[0]?.screenX || 0;
}

function onTouchEnd(e) {
  const touchEndX = e.changedTouches[0]?.screenX || 0;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 48) {
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
}

function onKeyDown(e) {
  if (e.key === 'ArrowRight') {
    nextSlide();
  } else if (e.key === 'ArrowLeft') {
    prevSlide();
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeyDown);
  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <section class="teams-section">
    <div class="container teams-wrapper">
      <!-- Horizontal Stage with Flanking Arrows -->
      <div
        v-if="activeMember"
        class="carousel-stage"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <button
          type="button"
          class="side-arrow side-arrow-left"
          aria-label="Previous team member"
          @click="prevSlide"
        >
          <ChevronLeft :size="20" :stroke-width="1.8" />
        </button>

        <div class="slide-viewport">
          <Transition :name="slideDirection" mode="out-in">
            <div :key="activeMember.id" class="team-showcase-row">
              <!-- Standalone Left Portrait Card -->
              <div class="portrait-card">
                <div class="card-top">
                  <span class="card-counter tabular-nums">
                    {{ formatIndex(activeIndex) }} / {{ formatIndex(members.length - 1) }}
                  </span>
                  <span class="card-loc">{{ activeMember.location || 'Jakarta, ID' }}</span>
                </div>

                <div class="portrait-frame">
                  <img
                    v-if="activeMember.avatar"
                    :src="activeMember.avatar"
                    :alt="`${activeMember.name}, ${activeMember.role}`"
                    class="portrait-img"
                    :style="{ objectPosition: activeMember.avatarPosition || 'center center' }"
                  />
                  <div v-else class="portrait-placeholder" aria-hidden="true">
                    <User :size="48" :stroke-width="1.2" />
                  </div>
                </div>

                <div class="card-meta">
                  <h2 class="card-name serif-name">{{ activeMember.name }}</h2>
                  <p class="card-role">{{ activeMember.role }}</p>
                </div>
              </div>

              <!-- Open Editorial Right Details Column -->
              <div class="member-details">
                <p class="details-eyebrow">Meet the Team</p>

                <div class="details-kicker">
                  <span class="kicker-index tabular-nums">{{ formatIndex(activeIndex) }}</span>
                  <span class="kicker-dot" aria-hidden="true">·</span>
                  <span class="kicker-role">{{ activeMember.role }}</span>
                </div>

                <h1 class="details-name serif-name">{{ activeMember.name }}</h1>
                <p class="details-bio">{{ activeMember.bio }}</p>

                <div class="skills-block">
                  <span class="skills-label">Focus Areas</span>
                  <div class="skills-list">
                    <SkillBadge
                      v-for="skill in activeMember.skills"
                      :key="skill"
                      :label="skill"
                    />
                  </div>
                </div>

                <div v-if="activeMember.tools?.length" class="skills-block">
                  <span class="skills-label">Technical Stack &amp; Tools</span>
                  <div class="skills-list">
                    <SkillBadge
                      v-for="tool in activeMember.tools"
                      :key="tool"
                      :label="tool"
                    />
                  </div>
                </div>

                <div class="details-divider"></div>

                <div class="details-footer">
                  <div v-if="!activeMember.isPending" class="member-links">
                    <a
                      :href="activeMember.github"
                      target="_blank"
                      rel="noreferrer"
                      class="icon-link"
                      :aria-label="`${activeMember.name} GitHub`"
                    >
                      <Github :size="16" :stroke-width="1.6" />
                    </a>
                    <a
                      :href="activeMember.linkedin"
                      target="_blank"
                      rel="noreferrer"
                      class="icon-link"
                      :aria-label="`${activeMember.name} LinkedIn`"
                    >
                      <Linkedin :size="16" :stroke-width="1.6" />
                    </a>
                  </div>
                  <div v-else></div>

                  <button
                    v-if="!activeMember.isPending"
                    type="button"
                    class="view-projects-btn"
                    @click="viewMemberProfile(activeMember)"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight :size="15" :stroke-width="1.6" />
                  </button>
                  <span v-else class="pending-note">To be added</span>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <button
          type="button"
          class="side-arrow side-arrow-right"
          aria-label="Next team member"
          @click="nextSlide"
        >
          <ChevronRight :size="20" :stroke-width="1.8" />
        </button>
      </div>

      <!-- Centered External Numbered Pills Bar -->
      <div v-if="members.length" class="pills-bar-wrap" aria-label="Team member slide navigation">
        <div class="pills-bar">
          <button
            type="button"
            class="mobile-arrow-btn"
            aria-label="Previous team member"
            @click="prevSlide"
          >
            <ChevronLeft :size="16" :stroke-width="1.6" />
          </button>

          <button
            v-for="(m, idx) in members"
            :key="m.id"
            type="button"
            class="index-pill tabular-nums"
            :class="{ 'is-active': idx === activeIndex }"
            :aria-label="`Show team member ${idx + 1}: ${m.name}`"
            :aria-current="idx === activeIndex ? 'true' : undefined"
            @click="goToSlide(idx)"
          >
            {{ formatIndex(idx) }}
          </button>

          <button
            type="button"
            class="mobile-arrow-btn"
            aria-label="Next team member"
            @click="nextSlide"
          >
            <ChevronRight :size="16" :stroke-width="1.6" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.teams-section {
  min-height: calc(100vh - var(--topbar-height) - 73px);
  display: flex;
  align-items: center;
  padding-block: var(--space-12);
}

.teams-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

.carousel-stage {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}

.side-arrow {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  color: var(--ink-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-soft);
  transition: all 0.25s var(--ease-editorial);
}

.side-arrow:hover {
  border-color: var(--ink-primary);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}

.slide-viewport {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.team-showcase-row {
  display: grid;
  grid-template-columns: 330px 1fr;
  gap: 56px;
  align-items: center;
}

/* Standalone Left Portrait Card */
.portrait-card {
  padding: 18px 18px 22px;
  border-radius: var(--radius-card);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: 0 12px 32px rgba(17, 17, 17, 0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.card-counter {
  font-weight: 600;
  color: var(--ink-primary);
}

.portrait-frame {
  width: 100%;
  aspect-ratio: 4 / 4.4;
  border-radius: var(--radius-inner);
  overflow: hidden;
  background: linear-gradient(180deg, var(--frame-dark-top) 0%, var(--frame-dark-bot) 100%);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.1) brightness(0.98);
  transition: filter 0.45s var(--ease-editorial), transform 0.45s var(--ease-editorial);
}

.portrait-card:hover .portrait-img {
  filter: grayscale(0%) contrast(1) brightness(1);
  transform: scale(1.02);
}

.portrait-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
}

.card-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.card-name {
  font-size: 32px;
  line-height: 1.05;
  color: var(--ink-primary);
  max-width: 18ch;
  overflow-wrap: break-word;
}

.card-role {
  font-size: 13px;
  line-height: 1.4;
  color: var(--ink-muted);
  max-width: 32ch;
  overflow-wrap: break-word;
}

/* Open Editorial Right Details Column */
.member-details {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.details-eyebrow {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
}

.details-kicker {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-secondary);
}

.kicker-index {
  font-weight: 600;
  color: var(--ink-primary);
}

.details-name {
  font-size: clamp(2.5rem, 4.2vw, 3.6rem);
  line-height: 1;
  color: var(--ink-primary);
}

.details-bio {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 56ch;
}

.skills-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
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

.details-divider {
  margin-top: 10px;
  height: 1px;
  width: 100%;
  background-color: var(--border-hairline);
}

.details-footer {
  padding-top: 6px;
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
  width: 36px;
  height: 36px;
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
  padding: 10px 20px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
  box-shadow: var(--shadow-focal);
  transition: opacity 0.2s;
}

.view-projects-btn:hover {
  opacity: 0.88;
}

.pending-note {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
}

/* Centered External Pill Bar */
.pills-bar-wrap {
  display: flex;
  justify-content: center;
}

.pills-bar {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: 0 8px 24px rgba(17, 17, 17, 0.04);
}

.index-pill {
  min-width: 48px;
  height: 34px;
  padding-inline: 14px;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-secondary);
  background-color: var(--bg-subtle);
  transition: all 0.25s var(--ease-editorial);
}

.index-pill:hover {
  color: var(--ink-primary);
  background-color: var(--border-hairline);
}

.index-pill.is-active {
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}

.mobile-arrow-btn {
  display: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-hairline);
  align-items: center;
  justify-content: center;
  color: var(--ink-primary);
}

/* Slide Transitions */
.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: opacity 0.28s var(--ease-editorial), transform 0.28s var(--ease-editorial);
}

.slide-next-enter-from {
  opacity: 0;
  transform: translateX(28px);
}

.slide-next-leave-to {
  opacity: 0;
  transform: translateX(-28px);
}

.slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-28px);
}

.slide-prev-leave-to {
  opacity: 0;
  transform: translateX(28px);
}

@media (max-width: 960px) {
  .teams-section {
    min-height: auto;
    padding-block: var(--space-8) var(--space-12);
  }

  .team-showcase-row {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }

  .portrait-card {
    max-width: 360px;
    width: 100%;
    margin-inline: auto;
  }
}

@media (max-width: 720px) {
  .carousel-stage {
    gap: 0;
  }

  .side-arrow {
    display: none;
  }

  .mobile-arrow-btn {
    display: inline-flex;
  }

  .pills-bar {
    gap: 6px;
    padding: 6px 8px;
  }

  .index-pill {
    min-width: 40px;
    padding-inline: 10px;
  }
}
</style>
