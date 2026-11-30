<script setup>
import { computed, ref } from 'vue'
import { members } from './data/members'
import TopNav from './components/TopNav.vue'
import LandingView from './components/LandingView.vue'
import PortfolioView from './components/PortfolioView.vue'
import ContactModal from './components/ContactModal.vue'

const activeView = ref('landing') // 'landing' | 'portfolio'
const activeIndex = ref(2) // Start centered on member 03 so both sides are balanced on load
const contactOpen = ref(false)
const contactTarget = ref(null)

const activeMember = computed(() => members[activeIndex.value])

function handleNavigate(view) {
  activeView.value = view
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleSelectMember(memberId) {
  const idx = members.findIndex((m) => m.id === memberId)
  if (idx !== -1) {
    activeIndex.value = idx
  }
  activeView.value = 'portfolio'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openContact(member = null) {
  contactTarget.value = member
  contactOpen.value = true
}
</script>

<template>
  <div class="app-shell">
    <TopNav
      :active-view="activeView"
      :current-index="activeMember.index"
      total-count="05"
      @navigate="handleNavigate"
      @open-contact="openContact(activeView === 'portfolio' ? activeMember : null)"
    />

    <Transition name="view-fade" mode="out-in">
      <LandingView
        v-if="activeView === 'landing'"
        :members="members"
        :active-index="activeIndex"
        @update:active-index="activeIndex = $event"
        @select-member="handleSelectMember"
      />

      <PortfolioView
        v-else
        :members="members"
        :active-member="activeMember"
        @back="handleNavigate('landing')"
        @select-member="handleSelectMember"
        @open-contact="openContact"
      />
    </Transition>

    <ContactModal
      :open="contactOpen"
      :member="contactTarget"
      @close="contactOpen = false"
    />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  background-color: var(--bg-canvas);
}
</style>
