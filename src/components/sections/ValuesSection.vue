<template>
  <section ref="sectionRef" class="section-shell">
    <div class="container values-layout">
      <SectionHeading
        eyebrow="01 / Core Principles"
        title="Built on restraint, powered by living motion."
        subtitle="Every product we ship begins with clean information hierarchy and ends with scroll-aware spatial depth."
        note="zero visual noise"
      />

      <div class="values-grid">
        <article
          v-for="item in teamValues"
          :key="item.index"
          class="value-card glass-panel reveal-item"
        >
          <div class="value-top">
            <span class="mono-label value-index">{{ item.index }}</span>
            <span class="glass-pill mono-label value-tag">{{ item.metric }}</span>
          </div>
          <h3 class="value-title">{{ item.title }}</h3>
          <p class="value-desc">{{ item.description }}</p>
        </article>
      </div>

      <div class="capabilities-block">
        <div class="cap-header">
          <span class="mono-label">02 / Collective Capabilities</span>
          <span class="hand-note">how we move the needle</span>
        </div>

        <div class="capabilities-grid">
          <div
            v-for="cap in capabilities"
            :key="cap.index"
            class="cap-row reveal-item"
          >
            <span class="mono-label cap-idx">{{ cap.index }}</span>
            <div>
              <h4 class="cap-title">{{ cap.title }}</h4>
              <p class="cap-desc">{{ cap.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { teamValues, capabilities } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading.vue'
import { useScrollReveal } from '../../composables/useScrollReveal'

const sectionRef = ref(null)

useScrollReveal(sectionRef, ({ gsap }) => {
  gsap.from('.reveal-item', {
    y: 36,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 78%',
      once: true,
    },
  })
})
</script>

<style scoped>
.values-layout {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.35rem;
}

.value-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.65rem;
}

.value-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.value-index {
  color: var(--aurora-mint);
}

.value-tag {
  font-size: 0.68rem;
  padding: 0.25rem 0.65rem;
}

.value-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.value-desc {
  font-size: 0.94rem;
  color: var(--ink-secondary);
  line-height: 1.65;
}

.capabilities-block {
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
}

.cap-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-hairline);
}

.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem 2.5rem;
}

.cap-row {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  gap: 0.9rem;
  align-items: start;
}

.cap-idx {
  color: var(--aurora-mint);
  padding-top: 0.2rem;
}

.cap-title {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 0.35rem;
}

.cap-desc {
  font-size: 0.92rem;
  color: var(--ink-secondary);
}

@media (max-width: 920px) {
  .values-grid,
  .capabilities-grid {
    grid-template-columns: 1fr;
  }
}
</style>
