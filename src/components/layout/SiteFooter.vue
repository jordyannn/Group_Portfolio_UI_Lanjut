<template>
  <footer class="site-footer">
    <div class="container">
      <hr class="hairline-divider" />

      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink to="/" class="brand-title">
            <span class="brand-orb" aria-hidden="true"></span>
            {{ teamInfo.brandMark }}
          </RouterLink>
          <p class="footer-copy">
            {{ teamInfo.subheadline }}
          </p>
          <span class="hand-note">{{ teamInfo.heroNote }}</span>
        </div>

        <div class="footer-col">
          <h3 class="mono-label">Navigation</h3>
          <ul>
            <li><RouterLink to="/">Home</RouterLink></li>
            <li><RouterLink to="/about">About Team</RouterLink></li>
            <li><RouterLink to="/projects">Project Showcase</RouterLink></li>
            <li><RouterLink to="/contact">Contact</RouterLink></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="mono-label">Connect</h3>
          <ul>
            <li><a :href="`mailto:${teamInfo.email}`">{{ teamInfo.email }}</a></li>
            <li>
              <a :href="teamInfo.github" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a :href="teamInfo.linkedin" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="mono-label">
          © {{ year }} {{ teamInfo.name }} · Built with Vue 3, GSAP ScrollTrigger &amp; Lenis
        </p>

        <button type="button" class="back-top-btn" @click="scrollToTop">
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { inject } from 'vue'
import { RouterLink } from 'vue-router'
import { teamInfo } from '../../data/portfolioData'
import { SMOOTH_SCROLL_KEY } from '../../composables/useLenisGsap'

const smoothScroll = inject(SMOOTH_SCROLL_KEY, null)
const year = new Date().getFullYear()

function scrollToTop() {
  if (smoothScroll?.scrollTo) {
    smoothScroll.scrollTo(0)
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 2;
  padding: 2rem 0 3.2rem;
  background: transparent;
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) repeat(2, minmax(0, 0.85fr));
  gap: 2.5rem;
  padding-block: 3.5rem 2.75rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.brand-title {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.brand-orb {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--grad-mint);
  box-shadow: 0 0 14px rgba(92, 255, 192, 0.85);
}

.footer-copy {
  font-size: 0.94rem;
  color: var(--ink-secondary);
  max-width: 44ch;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-col a {
  font-size: 0.94rem;
  color: var(--ink-secondary);
  transition: color 0.25s ease;
}

.footer-col a:hover {
  color: var(--aurora-mint);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.back-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 0.95rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-hairline);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--ink-secondary);
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.3s var(--ease-spring);
}

.back-top-btn:hover {
  color: var(--aurora-mint);
  border-color: var(--border-mint);
  transform: translateY(-2px);
}

@media (max-width: 820px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
