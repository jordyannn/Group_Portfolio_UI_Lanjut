<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { User } from 'lucide-vue-next';
import SkillBadge from './SkillBadge.vue';

const props = defineProps({
  member: {
    type: Object,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['select']);

const cardRef = ref(null);
let isMobile = false;

function checkViewport() {
  isMobile = window.innerWidth <= 900;
  if (cardRef.value) {
    gsap.set(cardRef.value, {
      rotation: isMobile ? 0 : props.member.tilt
    });
  }
}

function handleMouseEnter() {
  if (!cardRef.value) return;
  gsap.to(cardRef.value, {
    rotation: 0,
    y: -8,
    borderColor: '#111111',
    duration: 0.35,
    ease: 'power3.out'
  });
}

function handleMouseLeave() {
  if (!cardRef.value) return;
  gsap.to(cardRef.value, {
    rotation: isMobile ? 0 : props.member.tilt,
    y: 0,
    borderColor: props.isSelected ? '#111111' : '#E4E4E0',
    duration: 0.35,
    ease: 'power3.out'
  });
}

function handleClick() {
  if (props.member.isPending) return;
  emit('select', props.member.id);
}

watch(
  () => props.isSelected,
  (selected) => {
    if (!cardRef.value) return;
    gsap.to(cardRef.value, {
      borderColor: selected ? '#111111' : '#E4E4E0',
      duration: 0.25
    });
  }
);

onMounted(() => {
  checkViewport();
  window.addEventListener('resize', checkViewport);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkViewport);
});
</script>

<template>
  <article
    ref="cardRef"
    class="member-card"
    :class="{ 'is-selected': isSelected, 'is-pending': member.isPending }"
    :tabindex="member.isPending ? -1 : 0"
    :role="member.isPending ? undefined : 'button'"
    :aria-pressed="member.isPending ? undefined : isSelected"
    :aria-label="member.isPending ? 'Team member slot to be added' : `View projects handled by ${member.name}`"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <header class="card-header">
      <h3 class="member-name serif-name">{{ member.name }}</h3>
      <p class="member-role">{{ member.role }}</p>
    </header>

    <div class="portrait-frame">
      <img
        v-if="member.avatar"
        :src="member.avatar"
        :alt="`${member.name}, ${member.role}`"
        class="portrait-img"
        :style="{ objectPosition: member.avatarPosition || 'center center' }"
        loading="lazy"
      />
      <div v-else class="portrait-placeholder" aria-hidden="true">
        <User :size="36" :stroke-width="1.3" />
      </div>
      <div class="holo-rim" aria-hidden="true"></div>
    </div>

    <footer class="skills-stack">
      <SkillBadge
        v-for="(skill, idx) in member.skills.slice(0, 3)"
        :key="skill"
        :label="skill"
        :inverted="isSelected && idx === 0"
      />
    </footer>
  </article>
</template>

<style scoped>
.member-card {
  width: 100%;
  max-width: 340px;
  min-width: 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-card);
  padding: 16px 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  cursor: pointer;
  transform-origin: center center;
  will-change: transform;
  box-shadow: 0 12px 32px rgba(17, 17, 17, 0.04);
}

.member-card.is-pending {
  cursor: default;
}

.portrait-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-muted);
}

.member-card.is-selected {
  border-color: var(--ink-primary);
  box-shadow: 0 16px 36px rgba(17, 17, 17, 0.08);
}

.member-card:focus-visible {
  outline: 2px solid var(--ink-primary);
  outline-offset: 3px;
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.member-name {
  font-size: 26px;
  line-height: 1.08;
  color: var(--ink-primary);
  max-width: 18ch;
  overflow-wrap: break-word;
}

.member-role {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--ink-muted);
  max-width: 28ch;
  overflow-wrap: break-word;
}

.portrait-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 4.4;
  border-radius: var(--radius-inner);
  overflow: hidden;
  background: linear-gradient(180deg, var(--frame-dark-top) 0%, var(--frame-dark-bot) 100%);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.16) brightness(0.96);
  transition: transform 0.55s var(--ease-editorial), filter 0.45s var(--ease-editorial);
}

.member-card:hover .portrait-img,
.member-card:focus-visible .portrait-img,
.member-card.is-selected .portrait-img {
  transform: scale(1.03);
  filter: grayscale(0%) contrast(1) brightness(1);
}

.holo-rim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    var(--holo-beam-top) 0%,
    transparent 55%,
    var(--holo-beam-bot) 100%
  );
  opacity: 0.25;
  transition: opacity 0.4s var(--ease-editorial);
}

.member-card:hover .holo-rim,
.member-card.is-selected .holo-rim {
  opacity: 0.55;
}

.skills-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
  min-width: 0;
  gap: 8px;
  padding-top: 4px;
}

@media (max-width: 900px) {
  .member-card {
    max-width: 100%;
  }
}
</style>
