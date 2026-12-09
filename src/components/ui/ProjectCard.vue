<template>
  <RouterLink
    :to="{ name: 'project-detail', params: { id: project.id } }"
    class="project-card glass-panel"
    :class="{ 'is-featured': variant === 'featured' }"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <div class="card-spotlight" :style="spotlightStyle" aria-hidden="true"></div>

    <div class="card-media">
      <img
        :src="project.coverImage"
        :alt="`${project.title} preview`"
        class="card-image"
        loading="lazy"
      />
      <div class="media-badges">
        <span class="badge-pill mono-label">{{ project.category }}</span>
        <span class="badge-year mono-label">{{ project.year }}</span>
      </div>
    </div>

    <div class="card-body">
      <div class="card-top">
        <span class="card-index mono-label">{{ project.index }}</span>
        <span class="card-arrow" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M7 17L17 7M17 7H9M17 7V15" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </div>

      <h3 class="card-title">{{ project.title }}</h3>
      <p class="card-summary">{{ project.summary }}</p>

      <ul class="tech-list" aria-label="Technologies used">
        <li v-for="tech in project.technologies" :key="tech" class="tech-chip">
          {{ tech }}
        </li>
      </ul>
    </div>
  </RouterLink>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

defineProps({
  project: {
    type: Object,
    required: true,
  },
  variant: {
    type: String,
    default: 'default',
  },
})

const pointer = ref({ x: 50, y: 50, active: false })

const spotlightStyle = computed(() => ({
  opacity: pointer.value.active ? 1 : 0,
  background: `radial-gradient(360px circle at ${pointer.value.x}% ${pointer.value.y}%, rgba(92, 255, 192, 0.14), rgba(38, 113, 118, 0.04) 45%, transparent 72%)`,
}))

function handlePointerMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  pointer.value = {
    x: ((event.clientX - rect.left) / rect.width) * 100,
    y: ((event.clientY - rect.top) / rect.height) * 100,
    active: true,
  }
}

function handlePointerLeave() {
  pointer.value.active = false
}
</script>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0.9rem;
  gap: 1.2rem;
  height: 100%;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--border-mint);
}

.card-spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
  z-index: 1;
}

.card-media {
  position: relative;
  border-radius: calc(var(--radius-lg) - 8px);
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: #07090d;
  border: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 2;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-expo);
}

.project-card:hover .card-image {
  transform: scale(1.045);
}

.media-badges {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  right: 0.85rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.badge-pill,
.badge-year {
  padding: 0.32rem 0.72rem;
  border-radius: var(--radius-pill);
  background: rgba(5, 7, 11, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--ink-primary);
  font-size: 0.7rem;
}

.badge-year {
  color: var(--aurora-mint);
}

.card-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.15rem 0.55rem 0.6rem;
  flex: 1;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-index {
  color: var(--aurora-mint);
}

.card-arrow {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-hairline);
  color: var(--ink-secondary);
  transition:
    transform 0.35s var(--ease-spring),
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;
}

.project-card:hover .card-arrow {
  transform: translate(2px, -2px);
  background: var(--aurora-mint);
  border-color: var(--aurora-mint);
  color: var(--ink-dark);
}

.card-title {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2vw, 1.55rem);
  font-weight: 600;
  letter-spacing: -0.028em;
  line-height: 1.15;
  color: var(--ink-primary);
}

.card-summary {
  font-size: 0.94rem;
  color: var(--ink-secondary);
  line-height: 1.6;
  flex: 1;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.45rem;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.tech-chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.25rem 0.62rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.09);
  color: var(--ink-secondary);
}
</style>
