<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import MemberPortrait from './MemberPortrait.vue'

const props = defineProps({
  members: {
    type: Array,
    required: true,
  },
  activeIndex: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update:activeIndex', 'select-member'])

// Card width (360px) + horizontal margins (18px * 2) = 396px step
const CARD_STEP = 396

const trackStyle = computed(() => {
  const offset = -props.activeIndex * CARD_STEP
  return {
    transform: `translate3d(calc(50% - 198px + ${offset}px), 0, 0)`,
  }
})

function prev() {
  const nextIdx = (props.activeIndex - 1 + props.members.length) % props.members.length
  emit('update:activeIndex', nextIdx)
}

function next() {
  const nextIdx = (props.activeIndex + 1) % props.members.length
  emit('update:activeIndex', nextIdx)
}

function handleCardClick(idx) {
  if (idx === props.activeIndex) {
    emit('select-member', props.members[idx].id)
  } else {
    emit('update:activeIndex', idx)
  }
}

function onKeydown(e) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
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
  <section class="carousel-section" aria-label="Team spotlight carousel">
    <div class="carousel-viewport">
      <div class="carousel-track" :style="trackStyle">
        <article
          v-for="(member, idx) in members"
          :key="member.id"
          class="carousel-card"
          :class="{ 'is-active': idx === activeIndex }"
          @click="handleCardClick(idx)"
        >
          <div class="card-portrait">
            <MemberPortrait
              :name="member.name"
              :photo="member.photo"
              :variant="member.portraitVariant"
            />
            <span class="card-index tabular-nums">{{ member.index }}</span>
          </div>

          <div class="card-body">
            <div class="card-identity">
              <h2 class="card-name">{{ member.name }}</h2>
              <p class="card-role">{{ member.role }}</p>
            </div>

            <button
              v-if="idx === activeIndex"
              type="button"
              class="card-cta"
              @click.stop="emit('select-member', member.id)"
            >
              <span>View Portfolio</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8H13M13 8L9 4M13 8L9 12"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>

    <div class="carousel-controls">
      <button
        type="button"
        class="control-btn"
        aria-label="Previous member"
        @click="prev"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M10 3.5L5.5 8L10 12.5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div class="control-dots" role="tablist" aria-label="Select team member">
        <button
          v-for="(member, idx) in members"
          :key="member.id"
          type="button"
          role="tab"
          :aria-selected="idx === activeIndex"
          :aria-label="`Show ${member.name}`"
          class="dot"
          :class="{ 'is-active': idx === activeIndex }"
          @click="emit('update:activeIndex', idx)"
        />
      </div>

      <button
        type="button"
        class="control-btn"
        aria-label="Next member"
        @click="next"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.carousel-section {
  width: 100%;
  padding-top: 28px;
  padding-bottom: 36px;
}

.carousel-viewport {
  width: 100%;
  overflow: hidden;
  padding-block: 12px;
}

.carousel-track {
  display: flex;
  align-items: center;
  transition: transform var(--duration-slow) var(--ease-editorial);
  will-change: transform;
}

.carousel-card {
  flex: 0 0 360px;
  width: 360px;
  margin-inline: 18px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: 20px;
  padding: 14px 14px 20px;
  cursor: pointer;
  transform: scale(0.86);
  opacity: 0.45;
  transition: transform var(--duration-slow) var(--ease-editorial),
    opacity var(--duration-slow) var(--ease-editorial),
    border-color var(--duration-fast) var(--ease-editorial);
}

.carousel-card:hover:not(.is-active) {
  opacity: 0.68;
}

.carousel-card.is-active {
  transform: scale(1);
  opacity: 1;
  border-color: var(--border-strong);
}

.card-portrait {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 4.4;
  border-radius: 12px;
  background: linear-gradient(180deg, #1b1b1d 0%, #0e0e10 100%);
  overflow: hidden;
}

.card-index {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.56);
}

.card-body {
  padding-top: 16px;
  padding-inline: 4px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  min-height: 64px;
}

.card-name {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 32px;
  line-height: 1.05;
  color: var(--ink-primary);
}

.card-role {
  margin-top: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.card-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  transition: opacity var(--duration-fast) var(--ease-editorial),
    transform var(--duration-fast) var(--ease-editorial);
}

.card-cta:hover {
  opacity: 0.88;
  transform: translateX(2px);
}

.carousel-controls {
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

.control-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-primary);
  transition: border-color var(--duration-fast) var(--ease-editorial),
    background-color var(--duration-fast) var(--ease-editorial);
}

.control-btn:hover {
  border-color: var(--border-strong);
  background-color: var(--bg-subtle);
}

.control-dots {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: var(--border-strong);
  transition: width var(--duration-fast) var(--ease-editorial),
    background-color var(--duration-fast) var(--ease-editorial);
}

.dot.is-active {
  width: 22px;
  background-color: var(--ink-primary);
}

@media (max-width: 640px) {
  .carousel-card {
    flex: 0 0 300px;
    width: 300px;
    margin-inline: 12px;
  }

  .carousel-track {
    transform: none;
  }
}
</style>
