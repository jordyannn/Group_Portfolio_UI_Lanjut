<template>
  <div ref="rootRef" class="about-view">
    <section class="section-shell page-hero">
      <div class="container about-hero-layout">
        <SectionHeading
          as="h1"
          size="xl"
          eyebrow="About Studio 05"
          title="Five perspectives, one disciplined craft."
          subtitle="We formed Studio 05 in UI Lanjut to combine design systems, wayfinding research, editorial art direction, product architecture, and Vue 3 motion engineering."
          note="meet the collective"
        />

        <div class="story-strip">
          <div class="story-card glass-panel about-reveal">
            <span class="mono-label">01 / Collective Ethos</span>
            <h3>Minimal friction, maximal clarity.</h3>
            <p>
              Rather than treating visual design and frontend engineering as separate handoffs, all five members iterate directly inside shared design tokens and live Vue components.
            </p>
          </div>
          <div class="story-card glass-panel about-reveal">
            <span class="mono-label">02 / Technical Stack</span>
            <h3>Vue 3, GSAP ScrollTrigger &amp; Lenis.</h3>
            <p>
              Our codebase prioritizes clean Composition API architecture, GPU-composited animations, accessible semantic markup, and fluid cross-device responsiveness.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-shell members-section">
      <div class="container members-layout">
        <div class="members-toolbar">
          <SectionHeading
            eyebrow="Team Profiles (05)"
            title="The builders behind Studio 05."
            subtitle="Each member brings a distinct discipline—from tokens and usability research to kinetic frontend systems."
          />

          <div class="filter-group" role="tablist" aria-label="Filter team by focus">
            <button
              v-for="tab in disciplineTabs"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="activeDiscipline === tab"
              class="filter-pill"
              :class="{ 'is-active': activeDiscipline === tab }"
              @click="activeDiscipline = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <div class="members-grid">
          <div
            v-for="member in filteredMembers"
            :key="member.id"
            class="member-wrap about-reveal"
          >
            <TeamMemberCard :member="member" />
          </div>
        </div>
      </div>
    </section>

    <section class="section-shell workflow-section">
      <div class="container">
        <div class="workflow-panel glass-panel about-reveal">
          <div class="workflow-header">
            <span class="mono-label">03 / How We Collaborate</span>
            <h2 class="display-md">From research sketch to production build.</h2>
          </div>

          <ol class="workflow-steps">
            <li v-for="step in workflowSteps" :key="step.index" class="workflow-step">
              <span class="mono-label step-idx">{{ step.index }}</span>
              <div>
                <h4>{{ step.title }}</h4>
                <p>{{ step.desc }}</p>
              </div>
            </li>
          </ol>

          <div class="workflow-footer">
            <RouterLink to="/projects" class="btn-mint">
              <span>See Our Projects</span>
              <span aria-hidden="true">→</span>
            </RouterLink>
            <RouterLink to="/contact" class="btn-glass">
              <span>Get in Touch</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { teamMembers } from '../data/portfolioData'
import SectionHeading from '../components/ui/SectionHeading.vue'
import TeamMemberCard from '../components/ui/TeamMemberCard.vue'
import { useScrollReveal } from '../composables/useScrollReveal'

const rootRef = ref(null)
const activeDiscipline = ref('All')

const disciplineTabs = ['All', 'Design & Visual', 'UX & Product', 'Engineering']

const disciplineMap = {
  jordan: 'Design & Visual',
  nadya: 'Design & Visual',
  marta: 'UX & Product',
  shafira: 'UX & Product',
  denis: 'Engineering',
}

const filteredMembers = computed(() => {
  if (activeDiscipline.value === 'All') return teamMembers
  return teamMembers.filter((m) => disciplineMap[m.id] === activeDiscipline.value)
})

const workflowSteps = [
  {
    index: '01',
    title: 'Discovery & Architecture',
    desc: 'Marta and Shafira map user journeys, information hierarchy, and accessibility constraints.',
  },
  {
    index: '02',
    title: 'Visual Direction & Tokens',
    desc: 'Nadya and Jordan establish typography ramps, spectral palettes, and CSS custom property layers.',
  },
  {
    index: '03',
    title: 'Vue 3 + Motion Engineering',
    desc: 'Denis and the team assemble reusable Composition API components synced with Lenis and GSAP.',
  },
]

useScrollReveal(rootRef, ({ gsap }) => {
  gsap.from('.about-reveal', {
    y: 34,
    opacity: 0,
    duration: 0.8,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  })
})
</script>

<style scoped>
.page-hero {
  padding-top: calc(var(--nav-height) + clamp(3rem, 7vw, 5.5rem));
  padding-bottom: clamp(2rem, 5vw, 3.5rem);
}

.about-hero-layout,
.members-layout {
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

.story-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.35rem;
}

.story-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.75rem;
}

.story-card .mono-label {
  color: var(--aurora-mint);
}

.story-card h3 {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.story-card p {
  font-size: 0.95rem;
  color: var(--ink-secondary);
}

.members-section {
  padding-block: clamp(2.5rem, 6vw, 4.5rem);
}

.members-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-pill {
  padding: 0.52rem 1rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid var(--border-hairline);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--ink-secondary);
  transition: all 0.25s ease;
}

.filter-pill:hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
}

.filter-pill.is-active {
  background: rgba(92, 255, 192, 0.14);
  border-color: var(--border-mint);
  color: var(--aurora-mint);
}

.members-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.45rem;
}

.workflow-section {
  padding-top: clamp(2rem, 5vw, 3.5rem);
}

.workflow-panel {
  padding: clamp(1.75rem, 4.5vw, 3rem);
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

.workflow-header {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.workflow-header .mono-label {
  color: var(--aurora-mint);
}

.workflow-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;
}

.workflow-step {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-hairline);
}

.step-idx {
  color: var(--aurora-mint);
}

.workflow-step h4 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.workflow-step p {
  font-size: 0.92rem;
  color: var(--ink-secondary);
}

.workflow-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

@media (max-width: 1020px) {
  .members-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .story-strip,
  .workflow-steps,
  .members-grid {
    grid-template-columns: 1fr;
  }
}
</style>
