<template>
  <article class="member-card glass-panel">
    <div class="avatar-frame">
      <img
        :src="member.avatar"
        :alt="`${member.name} — ${member.role}`"
        class="avatar-img"
        loading="lazy"
      />
      <span class="member-index mono-label">{{ member.index }}</span>
      <span v-if="member.note" class="member-note hand-note">{{ member.note }}</span>
    </div>

    <div class="member-content">
      <div class="member-header">
        <div>
          <h3 class="member-name">{{ member.name }}</h3>
          <p class="member-role">{{ member.role }}</p>
        </div>
        <span class="member-location mono-label">{{ member.location }}</span>
      </div>

      <p class="member-bio">{{ member.bio }}</p>

      <ul class="skills-list" :aria-label="`${member.name} skills`">
        <li v-for="skill in member.skills" :key="skill" class="skill-pill">
          {{ skill }}
        </li>
      </ul>

      <div class="member-links">
        <a :href="member.links.email" class="member-link">Email</a>
        <a
          :href="member.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="member-link"
        >
          GitHub
        </a>
        <a
          :href="member.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="member-link"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  member: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.member-card {
  display: flex;
  flex-direction: column;
  padding: 0.9rem;
  gap: 1.15rem;
  height: 100%;
}

.member-card:hover {
  transform: translateY(-5px);
  border-color: var(--border-mint);
}

.avatar-frame {
  position: relative;
  border-radius: calc(var(--radius-lg) - 8px);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: #06080c;
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.65s var(--ease-expo);
}

.member-card:hover .avatar-img {
  transform: scale(1.04);
}

.member-index {
  position: absolute;
  top: 0.8rem;
  left: 0.8rem;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-pill);
  background: rgba(5, 7, 10, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  color: var(--aurora-mint);
}

.member-note {
  position: absolute;
  right: 0.9rem;
  bottom: 0.75rem;
  padding: 0.2rem 0.65rem;
  border-radius: var(--radius-pill);
  background: rgba(5, 7, 10, 0.68);
  border: 1px solid rgba(92, 255, 192, 0.28);
  backdrop-filter: blur(10px);
  font-size: 1.05rem;
  transform: rotate(-2.5deg);
}

.member-content {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.1rem 0.5rem 0.55rem;
  flex: 1;
}

.member-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
}

.member-name {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.member-role {
  margin-top: 0.2rem;
  font-size: 0.88rem;
  color: var(--aurora-mint);
  font-weight: 500;
}

.member-location {
  font-size: 0.7rem;
  color: var(--ink-muted);
  white-space: nowrap;
}

.member-bio {
  font-size: 0.92rem;
  color: var(--ink-secondary);
  line-height: 1.62;
  flex: 1;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.skill-pill {
  font-family: var(--font-mono);
  font-size: 0.71rem;
  padding: 0.26rem 0.62rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--ink-secondary);
}

.member-links {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 0.85rem;
  margin-top: 0.2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.member-link {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ink-muted);
  transition: color 0.25s ease;
}

.member-link:hover {
  color: var(--aurora-mint);
}
</style>
