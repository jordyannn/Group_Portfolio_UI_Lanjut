<template>
  <section ref="sectionRef" class="section-shell cta-section">
    <div class="container">
      <div class="cta-card glass-panel">
        <span class="mono-label cta-eyebrow">05 / Next Collaboration</span>
        <h2 class="display-lg cta-title">Let’s build something worth scrolling.</h2>
        <p class="cta-copy">
          Have a frontend engineering challenge, UI design system brief, or academic collaboration in mind? Reach Studio 05 directly.
        </p>

        <div class="cta-actions">
          <RouterLink to="/contact" class="btn-mint">
            <span>Say hi to Studio 05</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
          <a :href="`mailto:${teamInfo.email}`" class="btn-glass">
            {{ teamInfo.email }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { teamInfo } from '../../data/portfolioData'
import { useScrollReveal } from '../../composables/useScrollReveal'

const sectionRef = ref(null)

useScrollReveal(sectionRef, ({ gsap }) => {
  gsap.from('.cta-card', {
    y: 36,
    scale: 0.98,
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 80%',
      once: true,
    },
  })
})
</script>

<style scoped>
.cta-section {
  padding-bottom: clamp(3rem, 7vw, 5.5rem);
}

.cta-card {
  position: relative;
  overflow: hidden;
  padding: clamp(2.5rem, 6vw, 4.75rem) clamp(1.5rem, 5vw, 4rem);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.35rem;
  border-color: rgba(92, 255, 192, 0.22);
  background: radial-gradient(
      90% 110% at 50% 100%,
      rgba(92, 255, 192, 0.14) 0%,
      rgba(15, 68, 93, 0.12) 48%,
      rgba(255, 255, 255, 0.03) 100%
    );
}

.cta-eyebrow {
  color: var(--aurora-mint);
}

.cta-title {
  max-width: 16ch;
}

.cta-copy {
  max-width: 52ch;
  color: var(--ink-secondary);
  font-size: 1.04rem;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.9rem;
  margin-top: 0.5rem;
}
</style>
