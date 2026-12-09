<template>
  <section ref="heroRef" class="hero-section section-shell">
    <div class="container hero-container">
      <div class="hero-top hero-stagger">
        <span class="glass-pill mono-label">
          <span class="status-dot" aria-hidden="true"></span>
          {{ teamInfo.tagline }}
        </span>
        <span class="hand-note">{{ teamInfo.heroNote }}</span>
      </div>

      <h1 class="display-xl hero-title hero-stagger">
        {{ teamInfo.headline }}
      </h1>

      <p class="hero-subtitle hero-stagger">
        {{ teamInfo.subheadline }}
      </p>

      <div class="hero-actions hero-stagger">
        <RouterLink to="/projects" class="btn-mint">
          <span>Explore Selected Work</span>
          <span aria-hidden="true">→</span>
        </RouterLink>
        <RouterLink to="/about" class="btn-glass">
          <span>Meet the 5 Builders</span>
        </RouterLink>
      </div>

      <!-- hiartem-inspired floating tilted glass jump tiles -->
      <div class="jump-grid">
        <RouterLink
          v-for="card in jumpTiles"
          :key="card.title"
          :to="card.to"
          class="jump-tile glass-panel"
          :style="{ '--tilt': card.tilt }"
        >
          <span class="mono-label tile-idx">{{ card.index }}</span>
          <strong class="tile-heading">{{ card.title }}</strong>
          <span class="tile-sub">{{ card.subtitle }}</span>
        </RouterLink>
      </div>
    </div>

    <div class="hero-marquee-wrap">
      <MarqueeGallery :items="marqueeCards" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { teamInfo, marqueeCards } from '../../data/portfolioData'
import MarqueeGallery from '../ui/MarqueeGallery.vue'
import { useScrollReveal } from '../../composables/useScrollReveal'

const heroRef = ref(null)

const jumpTiles = [
  {
    index: '01 / WORK',
    title: 'Project Showcase',
    subtitle: '4 team case studies & visual docs',
    to: '/projects',
    tilt: '-1.6deg',
  },
  {
    index: '02 / TEAM',
    title: 'About Studio 05',
    subtitle: '5 roles, skills & craft stories',
    to: '/about',
    tilt: '1.3deg',
  },
  {
    index: '03 / CONNECT',
    title: 'Start a Project',
    subtitle: 'Email, GitHub & LinkedIn',
    to: '/contact',
    tilt: '-1.1deg',
  },
]

useScrollReveal(heroRef, ({ gsap }) => {
  gsap.from('.hero-stagger', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  })

  gsap.from('.jump-tile', {
    y: 34,
    opacity: 0,
    duration: 0.85,
    stagger: 0.12,
    delay: 0.25,
    ease: 'power3.out',
    clearProps: 'opacity',
  })
})
</script>

<style scoped>
.hero-section {
  padding-top: calc(var(--nav-height) + clamp(3rem, 7vw, 5.5rem));
  padding-bottom: clamp(2rem, 5vw, 4rem);
}

.hero-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.6rem;
}

.hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--aurora-mint);
  box-shadow: 0 0 12px rgba(92, 255, 192, 0.9);
}

.hero-title {
  max-width: 14ch;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.78) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  max-width: 58ch;
  font-size: clamp(1.04rem, 1.6vw, 1.24rem);
  color: var(--ink-secondary);
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 0.4rem;
}

.jump-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
  width: 100%;
  margin-top: clamp(1.5rem, 3.5vw, 2.8rem);
}

.jump-tile {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.3rem 1.45rem;
  transform: rotate(var(--tilt, 0deg));
}

.jump-tile:hover {
  transform: rotate(0deg) translateY(-6px);
  border-color: var(--border-mint);
}

.tile-idx {
  color: var(--aurora-mint);
  font-size: 0.72rem;
}

.tile-heading {
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.tile-sub {
  font-size: 0.88rem;
  color: var(--ink-secondary);
}

.hero-marquee-wrap {
  margin-top: clamp(2.4rem, 5vw, 4rem);
}

@media (max-width: 820px) {
  .jump-grid {
    grid-template-columns: 1fr;
  }

  .jump-tile {
    transform: none;
  }
}
</style>
