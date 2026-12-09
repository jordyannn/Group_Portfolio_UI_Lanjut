<template>
  <section ref="sectionRef" class="section-shell">
    <div class="container team-preview-layout">
      <div class="preview-header">
        <SectionHeading
          eyebrow="04 / The Collective"
          title="Five builders across design systems, UX, and Vue engineering."
          subtitle="Jordan, Marta, Nadya, Shafira, and Denis collaborate across Indonesia to turn complex ideas into calm, kinetic products."
        />
        <RouterLink to="/about" class="btn-glass">
          <span>Full Team Profiles</span>
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="roster-strip">
        <RouterLink
          v-for="member in teamMembers"
          :key="member.id"
          to="/about"
          class="roster-pill glass-panel roster-reveal"
        >
          <span class="mono-label roster-idx">{{ member.index }}</span>
          <strong class="roster-name">{{ member.name }}</strong>
          <span class="roster-role">{{ member.role }}</span>
          <span class="hand-note roster-note">{{ member.note }}</span>
        </RouterLink>
      </div>

      <div class="testimonials-grid">
        <blockquote
          v-for="quote in testimonials"
          :key="quote.author"
          class="quote-card glass-panel roster-reveal"
        >
          <p class="quote-text">“{{ quote.quote }}”</p>
          <footer class="quote-footer">
            <strong>{{ quote.author }}</strong>
            <span class="mono-label">{{ quote.role }}</span>
          </footer>
        </blockquote>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { teamMembers, testimonials } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading.vue'
import { useScrollReveal } from '../../composables/useScrollReveal'

const sectionRef = ref(null)

useScrollReveal(sectionRef, ({ gsap }) => {
  gsap.from('.roster-reveal', {
    y: 34,
    opacity: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 76%',
      once: true,
    },
  })
})
</script>

<style scoped>
.team-preview-layout {
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
}

.preview-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
}

.roster-strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1rem;
}

.roster-pill {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.35rem 1.25rem;
}

.roster-pill:hover {
  transform: translateY(-5px);
  border-color: var(--border-mint);
}

.roster-idx {
  color: var(--aurora-mint);
}

.roster-name {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.roster-role {
  font-size: 0.84rem;
  color: var(--ink-secondary);
  line-height: 1.45;
  flex: 1;
}

.roster-note {
  margin-top: 0.35rem;
  font-size: 1.05rem;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.quote-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.4rem;
  padding: 1.55rem;
}

.quote-text {
  font-size: 0.96rem;
  color: var(--ink-secondary);
  line-height: 1.65;
}

.quote-footer {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.quote-footer strong {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.98rem;
}

@media (max-width: 1080px) {
  .roster-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .roster-strip {
    grid-template-columns: 1fr;
  }
}
</style>
