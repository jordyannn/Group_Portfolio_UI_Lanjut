<script setup>
import SpotlightCarousel from './SpotlightCarousel.vue'

defineProps({
  members: {
    type: Array,
    required: true,
  },
  activeIndex: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update:activeIndex', 'select-member'])
</script>

<template>
  <main class="landing-view">
    <section class="container editorial-header">
      <div class="header-left">
        <p class="eyebrow">Our Team (05)</p>
        <h1 class="headline">
          Five perspectives, one editorial discipline.
        </h1>
      </div>

      <div class="header-right">
        <p class="header-copy">
          Studio 05 is a five-person collective exploring minimalist digital
          interfaces, structured systems, and quiet typographic craft. Select a
          member below to enter their individual portfolio stage.
        </p>
      </div>
    </section>

    <SpotlightCarousel
      :members="members"
      :active-index="activeIndex"
      @update:active-index="emit('update:activeIndex', $event)"
      @select-member="emit('select-member', $event)"
    />
  </main>
</template>

<style scoped>
.landing-view {
  min-height: calc(100vh - var(--topbar-height));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 36px;
  padding-bottom: 24px;
}

.editorial-header {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  align-items: end;
  gap: 48px;
}

.eyebrow {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
  margin-bottom: 12px;
}

.headline {
  font-size: clamp(34px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.06;
  color: var(--ink-primary);
  max-width: 16ch;
}

.header-copy {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: var(--ink-muted);
  max-width: 42ch;
  justify-self: end;
}

@media (max-width: 1024px) {
  .editorial-header {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .header-copy {
    justify-self: start;
    max-width: 58ch;
  }
}
</style>
