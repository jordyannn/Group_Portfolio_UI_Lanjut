<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-vue-next';

import BaseCard from '../components/base/BaseCard.vue';
import BaseButton from '../components/base/BaseButton.vue';
import TeamMemberCard from '../components/TeamMemberCard.vue';
import { usePortfolio } from '../stores/usePortfolio';

const router = useRouter();
const { state, loadProjects } = usePortfolio();

const heroTrackRef = ref(null);
const activeHeroIndex = ref(0);

function goToMember(memberOrId) {
  const id = typeof memberOrId === 'string' ? memberOrId : memberOrId.id;
  router.push(`/team/${id}`);
}

function handleTrackScroll() {
  const el = heroTrackRef.value;
  if (!el) return;
  const slideWidth = el.clientWidth;
  if (!slideWidth) return;
  const idx = Math.round(el.scrollLeft / (slideWidth + 16));
  activeHeroIndex.value = Math.max(0, Math.min(state.teamMembers.length - 1, idx));
}

function scrollToHeroSlide(index) {
  const el = heroTrackRef.value;
  const total = state.teamMembers.length;
  if (!el || total === 0) return;
  const targetIdx = Math.max(0, Math.min(total - 1, index));
  activeHeroIndex.value = targetIdx;
  const slot = el.children[targetIdx];
  if (slot) {
    el.scrollTo({ left: slot.offsetLeft, behavior: 'smooth' });
  }
}

function prevHeroSlide() {
  if (activeHeroIndex.value > 0) {
    scrollToHeroSlide(activeHeroIndex.value - 1);
  }
}

function nextHeroSlide() {
  if (activeHeroIndex.value < state.teamMembers.length - 1) {
    scrollToHeroSlide(activeHeroIndex.value + 1);
  }
}

onMounted(async () => {
  gsap.from('.hero-reveal', {
    y: 26,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  if (state.status === 'idle') {
    await loadProjects('normal');
  }
});
</script>

<template>
  <div>
    <!-- 1. Landing Page / Hero Section -->
    <section id="home" class="hero-section">
      <div class="container hero-inner">
        <div class="hero-z-row">
          <div class="hero-top">
            <div class="status-badge hero-reveal">
              <span class="status-dot" aria-hidden="true"></span>
              <span>Jakarta, ID · Open for Collaboration</span>
            </div>

            <h1 class="hero-title hero-reveal">Group 4</h1>

            <p class="hero-desc hero-reveal">
              Lima pengembang dan perancang antarmuka yang membangun aplikasi web cepat,
              terstruktur, dan mudah dirawat. Klik salah satu kartu anggota untuk membuka halaman
              profil dan proyek yang ditangani.
            </p>
          </div>

          <div class="hero-cta-group hero-reveal">
            <BaseButton to="/contact" variant="primary" size="lg">
              <span>Start a Project</span>
              <ArrowUpRight :size="16" :stroke-width="1.6" />
            </BaseButton>
            <BaseButton to="/projects" variant="outline" size="lg">
              <span>Explore Projects</span>
            </BaseButton>
          </div>
        </div>

        <div class="hero-cards-wrap">
          <div
            ref="heroTrackRef"
            class="hero-cards-grid"
            @scroll.passive="handleTrackScroll"
          >
            <div
              v-for="member in state.teamMembers"
              :key="member.id"
              class="hero-card-slot hero-reveal"
            >
              <TeamMemberCard :member="member" @select="goToMember" />
            </div>
          </div>

          <!-- Mobile Carousel Arrows & Bullets Indicator -->
          <div class="mobile-carousel-controls" aria-label="Team cards carousel controls">
            <button
              type="button"
              class="carousel-arrow-btn"
              :disabled="activeHeroIndex === 0"
              aria-label="Previous team member"
              @click="prevHeroSlide"
            >
              <ChevronLeft :size="18" :stroke-width="1.6" />
            </button>

            <div class="carousel-dots" role="tablist" aria-label="Team card slides">
              <button
                v-for="(member, idx) in state.teamMembers"
                :key="member.id"
                type="button"
                role="tab"
                class="carousel-dot"
                :class="{ 'is-active': idx === activeHeroIndex }"
                :aria-selected="idx === activeHeroIndex"
                :aria-label="`Go to slide ${idx + 1}`"
                @click="scrollToHeroSlide(idx)"
              ></button>
            </div>

            <button
              type="button"
              class="carousel-arrow-btn"
              :disabled="activeHeroIndex === state.teamMembers.length - 1"
              aria-label="Next team member"
              @click="nextHeroSlide"
            >
              <ChevronRight :size="18" :stroke-width="1.6" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Contact Us CTA Section -->
    <section class="section-block contact-cta-section">
      <div class="container">
        <BaseCard padding="lg">
          <div class="cta-box">
            <div>
              <p class="section-eyebrow">Contact</p>
              <h2 class="section-title">Diskusikan proyek atau kolaborasi tim</h2>
              <p class="section-lead cta-lead">
                Kirim pesan langsung melalui formulir kontak atau salin surel tim kami.
              </p>
            </div>

            <BaseButton to="/contact" variant="primary" size="lg">
              <span>Contact Us</span>
              <ArrowUpRight :size="16" :stroke-width="1.6" />
            </BaseButton>
          </div>
        </BaseCard>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  min-height: 75vh;
  padding-top: var(--space-12);
  padding-bottom: var(--space-16);
  display: flex;
  align-items: center;
}

.hero-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

.hero-z-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.hero-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  max-width: 700px;
}

.hero-cta-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--ink-primary);
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6.25rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 0.98;
  color: var(--ink-primary);
}

.hero-desc {
  font-size: 16px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 58ch;
}

.hero-cards-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.hero-cards-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;
  align-items: center;
  justify-items: center;
  padding-block: 12px;
}

.hero-card-slot {
  width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
}

.mobile-carousel-controls {
  display: none;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
}

.carousel-arrow-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  color: var(--ink-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s, opacity 0.2s;
}

.carousel-arrow-btn:hover:not(:disabled) {
  border-color: var(--ink-primary);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}

.carousel-arrow-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.carousel-dots {
  display: flex;
  align-items: center;
  gap: 8px;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background-color: var(--border-strong);
  transition: width 0.25s var(--ease-editorial), background-color 0.25s var(--ease-editorial);
}

.carousel-dot.is-active {
  width: 24px;
  background-color: var(--ink-primary);
}

.section-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-bottom: 8px;
}

.section-title {
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: var(--ink-primary);
}

.section-lead {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ink-secondary);
  max-width: 46ch;
}

.cta-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.cta-lead {
  margin-top: 10px;
}

@media (max-width: 1200px) {
  .hero-cards-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
}

@media (max-width: 960px) {
  .cta-box {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 900px) {
  .hero-cards-grid {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    justify-content: flex-start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 16px;
    padding-block: 12px 8px;
    padding-inline: 0;
    margin-inline: 0;
    scrollbar-width: none;
  }

  .hero-cards-grid::-webkit-scrollbar {
    display: none;
  }

  .hero-card-slot {
    flex: 0 0 100%;
    max-width: 100%;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .mobile-carousel-controls {
    display: flex;
  }
}
</style>
