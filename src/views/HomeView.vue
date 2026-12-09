<script setup>
import { nextTick, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-vue-next';

import BaseCard from '../components/base/BaseCard.vue';
import BaseButton from '../components/base/BaseButton.vue';
import TeamMemberCard from '../components/TeamMemberCard.vue';
import MeetTeamScrollSection from '../components/MeetTeamScrollSection.vue';
import SearchBar from '../components/features/SearchBar.vue';
import CategoryFilter from '../components/features/CategoryFilter.vue';
import ProjectGrid from '../components/features/ProjectGrid.vue';
import { usePortfolio } from '../stores/usePortfolio';

gsap.registerPlugin(ScrollTrigger);

const router = useRouter();
const {
  state,
  filteredProjects,
  loadProjects,
  setCategory,
  resetFilters
} = usePortfolio();

function goToMember(memberOrId) {
  const id = typeof memberOrId === 'string' ? memberOrId : memberOrId.id;
  router.push(`/team/${id}`);
}

function goToProject(project) {
  router.push(`/projects/${project.id}`);
}

watch(
  () => [state.status, filteredProjects.value.length],
  async ([status]) => {
    if (status === 'success' && filteredProjects.value.length > 0) {
      await nextTick();
      gsap.fromTo(
        '.project-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
      ScrollTrigger.refresh();
    }
  }
);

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
              <span>Explore Works</span>
            </BaseButton>
          </div>
        </div>

        <div class="hero-cards-grid">
          <div
            v-for="member in state.teamMembers"
            :key="member.id"
            class="hero-card-slot hero-reveal"
          >
            <TeamMemberCard :member="member" @select="goToMember" />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Selected Projects Section -->
    <section id="projects" class="section-block">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="section-eyebrow">Selected Projects</p>
            <h2 class="section-title">Studi kasus & proyek tim</h2>
          </div>
          <div class="header-right">
            <p class="section-lead">
              Kumpulan proyek web, sistem desain, dan integrasi API yang dikerjakan bersama oleh
              tim Group 4.
            </p>
            <RouterLink to="/projects" class="all-link">
              <span>All Projects</span>
              <ArrowUpRight :size="15" :stroke-width="1.6" />
            </RouterLink>
          </div>
        </div>

        <div class="controls-bar">
          <CategoryFilter
            :categories="state.categories"
            :selected-category="state.selectedCategory"
            @select="setCategory"
          />

          <SearchBar v-model="state.searchQuery" />
        </div>

        <ProjectGrid
          :projects="filteredProjects"
          :status="state.status"
          :error-message="state.errorMessage"
          animate-items
          @inspect="goToProject"
          @reset="resetFilters"
        />
      </div>
    </section>

    <!-- 3. Meet the Team (Sticky Scrollytelling) -->
    <MeetTeamScrollSection
      :members="state.teamMembers"
      @select-member="goToMember"
    />

    <!-- 4. Contact CTA Section -->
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
  display: flex;
  justify-content: center;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 40px;
}

.header-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.all-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.all-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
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

.controls-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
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
  .section-header,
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
    padding-block: 12px 20px;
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
}
</style>
