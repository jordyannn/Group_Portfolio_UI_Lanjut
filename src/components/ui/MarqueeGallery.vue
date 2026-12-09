<template>
  <div ref="rootRef" class="marquee-stage" aria-label="Featured visual showcase">
    <div ref="rowTopRef" class="marquee-track">
      <div
        v-for="(item, idx) in doubledItems"
        :key="`top-${item.id}-${idx}`"
        class="marquee-tile"
        :style="{ '--tilt': item.tilt }"
      >
        <div class="tile-frame">
          <img :src="item.image" :alt="item.title" loading="lazy" />
        </div>
        <div class="tile-meta">
          <span class="tile-title">{{ item.title }}</span>
          <span class="tile-tag mono-label">{{ item.tag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const rootRef = ref(null)
const rowTopRef = ref(null)

const doubledItems = computed(() => [...props.items, ...props.items])

useScrollReveal(rootRef, ({ gsap }) => {
  if (!rowTopRef.value) return

  // Continuous horizontal drift scrubbed with scroll (hiartem.com marquee feel)
  gsap.fromTo(
    rowTopRef.value,
    { xPercent: -4 },
    {
      xPercent: -24,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.15,
      },
    }
  )
})
</script>

<style scoped>
.marquee-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding-block: 1.75rem 2.25rem;
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 8%,
    #000 92%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 8%,
    #000 92%,
    transparent 100%
  );
}

.marquee-track {
  display: flex;
  gap: 1.5rem;
  width: max-content;
  will-change: transform;
}

.marquee-tile {
  flex: 0 0 clamp(250px, 28vw, 340px);
  padding: 0.7rem;
  border-radius: 22px;
  background: linear-gradient(
    150deg,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.025) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5);
  transform: rotate(var(--tilt, 0deg));
  transition:
    transform 0.45s var(--ease-spring),
    border-color 0.3s ease;
}

.marquee-tile:hover {
  transform: rotate(0deg) translateY(-8px) scale(1.02);
  border-color: var(--border-mint);
}

.tile-frame {
  border-radius: 15px;
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: #06080c;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.tile-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tile-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 0.35rem 0.2rem;
}

.tile-title {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.tile-tag {
  font-size: 0.68rem;
  color: var(--aurora-mint);
}
</style>
