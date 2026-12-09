<template>
  <section ref="sectionRef" class="section-shell">
    <div class="container featured-layout">
      <div class="featured-header">
        <SectionHeading
          eyebrow="03 / Selected Projects"
          title="Case studies built as one cohesive team."
          subtitle="Explore our highlighted frontend engineering, wayfinding, and editorial UI systems."
          note="click any project for full breakdown"
        />

        <RouterLink to="/projects" class="btn-glass all-link">
          <span>View All {{ projects.length }} Projects</span>
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="featured-grid">
        <div
          v-for="project in featuredProjects"
          :key="project.id"
          class="featured-item"
        >
          <ProjectCard :project="project" variant="featured" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { projects } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading.vue'
import ProjectCard from '../ui/ProjectCard.vue'
import { useScrollReveal } from '../../composables/useScrollReveal'

const sectionRef = ref(null)

const featuredProjects = computed(() =>
  projects.filter((project) => project.featured)
)

useScrollReveal(sectionRef, ({ gsap }) => {
  gsap.from('.featured-item', {
    y: 44,
    opacity: 0,
    duration: 0.85,
    stagger: 0.14,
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
.featured-layout {
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

.featured-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.45rem;
}

@media (max-width: 1020px) {
  .featured-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .featured-grid {
    grid-template-columns: 1fr;
  }
}
</style>
