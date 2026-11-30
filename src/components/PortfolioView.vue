<script setup>
import { onMounted, onUnmounted } from 'vue'
import HologramStage from './HologramStage.vue'

const props = defineProps({
  members: {
    type: Array,
    required: true,
  },
  activeMember: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['back', 'select-member', 'open-contact'])

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('back')
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const idx = props.members.findIndex((m) => m.id === props.activeMember.id)
    if (idx === -1) return
    const delta = e.key === 'ArrowRight' ? 1 : -1
    const nextIdx = (idx + delta + props.members.length) % props.members.length
    emit('select-member', props.members[nextIdx].id)
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <main class="portfolio-view">
    <div class="container">
      <!-- Sub-bar: Back + Member Switcher -->
      <div class="subbar">
        <button type="button" class="back-btn" @click="emit('back')">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M13 8H3M3 8L7 4M3 8L7 12"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>All Members</span>
        </button>

        <div class="member-switcher" role="tablist" aria-label="Switch team member">
          <button
            v-for="member in members"
            :key="member.id"
            type="button"
            role="tab"
            :aria-selected="member.id === activeMember.id"
            class="switcher-pill"
            :class="{ 'is-active': member.id === activeMember.id }"
            @click="emit('select-member', member.id)"
          >
            {{ member.name }}
          </button>
        </div>
      </div>

      <!-- 2-Column Editorial Grid -->
      <div class="portfolio-grid">
        <section class="stage-col">
          <HologramStage :member="activeMember" />
        </section>

        <section class="info-col" aria-label="Member details">
          <Transition name="info-fade" mode="out-in">
            <div :key="activeMember.id" class="info-stack">
              <!-- Profile -->
              <div class="info-block">
                <h2 class="section-label">Profile</h2>
                <p class="bio-text">{{ activeMember.bio }}</p>
              </div>

              <!-- Focus Areas -->
              <div class="info-block">
                <h2 class="section-label">Focus Areas</h2>
                <ul class="editorial-list">
                  <li
                    v-for="area in activeMember.focusAreas"
                    :key="area.title"
                    class="editorial-row"
                  >
                    <span class="row-title">{{ area.title }}</span>
                    <span class="row-meta">{{ area.discipline }}</span>
                  </li>
                </ul>
              </div>

              <!-- Selected Works -->
              <div class="info-block">
                <h2 class="section-label">Selected Works</h2>
                <ul class="editorial-list">
                  <li
                    v-for="work in activeMember.selectedWorks"
                    :key="work.title"
                    class="editorial-row"
                  >
                    <span class="row-title">{{ work.title }}</span>
                    <span class="row-meta tabular-nums">
                      {{ work.category }} · {{ work.year }}
                    </span>
                  </li>
                </ul>
              </div>

              <!-- Footer -->
              <div class="info-footer">
                <button
                  type="button"
                  class="contact-cta"
                  @click="emit('open-contact', activeMember)"
                >
                  <span>Contact {{ activeMember.name }}</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <span class="location-label">{{ activeMember.location }}</span>
              </div>
            </div>
          </Transition>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
.portfolio-view {
  padding-top: 24px;
  padding-bottom: 56px;
}

.subbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--border-hairline);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  padding: 6px 2px;
  transition: color var(--duration-fast) var(--ease-editorial),
    transform var(--duration-fast) var(--ease-editorial);
}

.back-btn:hover {
  color: var(--ink-primary);
  transform: translateX(-2px);
}

.member-switcher {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background-color: var(--bg-subtle);
  overflow-x: auto;
  max-width: 100%;
}

.switcher-pill {
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
  white-space: nowrap;
  transition: background-color var(--duration-fast) var(--ease-editorial),
    color var(--duration-fast) var(--ease-editorial);
}

.switcher-pill:hover {
  color: var(--ink-primary);
}

.switcher-pill.is-active {
  background-color: var(--bg-surface);
  color: var(--ink-primary);
  box-shadow: 0 1px 2px rgba(17, 17, 17, 0.06);
}

.portfolio-grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
}

.stage-col {
  display: flex;
  justify-content: center;
}

.info-col {
  display: flex;
  flex-direction: column;
}

.info-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.info-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.bio-text {
  font-size: 15px;
  font-weight: 400;
  line-height: 1.65;
  color: var(--ink-primary);
  max-width: 58ch;
}

.editorial-list {
  list-style: none;
  border-top: 1px solid var(--border-hairline);
}

.editorial-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-block: 11px;
  border-bottom: 1px solid var(--border-hairline);
}

.row-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--ink-primary);
}

.row-meta {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
  text-align: right;
  white-space: nowrap;
}

.info-footer {
  padding-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.contact-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
  transition: opacity var(--duration-fast) var(--ease-editorial),
    transform var(--duration-fast) var(--ease-editorial);
}

.contact-cta:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}

.location-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.info-fade-enter-active,
.info-fade-leave-active {
  transition: opacity 280ms var(--ease-editorial),
    transform 280ms var(--ease-editorial);
}

.info-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.info-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 1024px) {
  .subbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .portfolio-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
