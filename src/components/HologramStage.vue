<script setup>
import MemberPortrait from './MemberPortrait.vue'

defineProps({
  member: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="holo-wrapper">
    <div class="holo-stage" aria-label="Hologram projection stage">
      <!-- Optical ice-cyan vertical beam -->
      <div class="holo-beam" aria-hidden="true">
        <div class="holo-scanlines" />
      </div>

      <!-- Monochrome figure integrated inside the projection -->
      <Transition name="holo-swap" mode="out-in">
        <div :key="member.id" class="holo-figure">
          <MemberPortrait
            :name="member.name"
            :photo="member.photo"
            :variant="member.portraitVariant"
            hologram
          />
        </div>
      </Transition>

      <!-- Concentric layered elliptical pedestal -->
      <div class="holo-pedestal" aria-hidden="true">
        <div class="pedestal-glow" />
        <div class="pedestal-outer" />
        <div class="pedestal-inner" />
        <div class="pedestal-core" />
      </div>
    </div>

    <!-- Name & Role directly beneath pedestal -->
    <Transition name="holo-swap" mode="out-in">
      <div :key="member.id" class="holo-caption">
        <h1 class="holo-name">{{ member.name }}</h1>
        <p class="holo-role">{{ member.role }}</p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.holo-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.holo-stage {
  position: relative;
  width: 100%;
  max-width: 420px;
  height: 540px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: visible;
}

/* Vertical optical ice-cyan light column */
.holo-beam {
  position: absolute;
  bottom: 34px;
  left: 50%;
  transform: translateX(-50%);
  width: 310px;
  height: 490px;
  background: linear-gradient(
    180deg,
    var(--holo-beam-top) 0%,
    var(--holo-beam-mid) 52%,
    var(--holo-beam-bot) 100%
  );
  clip-path: polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%);
  pointer-events: none;
  z-index: 1;
}

.holo-scanlines {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.28) 0px,
    rgba(255, 255, 255, 0.28) 1px,
    transparent 1px,
    transparent 5px
  );
  opacity: 0.45;
  mask-image: linear-gradient(to bottom, transparent 0%, black 30%, black 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 30%, black 92%, transparent 100%);
}

/* Portrait figure inside the beam */
.holo-figure {
  position: relative;
  z-index: 2;
  width: 290px;
  height: 420px;
  margin-bottom: 36px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

/* Concentric elliptical pedestal */
.holo-pedestal {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 350px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
  pointer-events: none;
}

.pedestal-glow {
  position: absolute;
  width: 340px;
  height: 76px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    var(--holo-glow) 0%,
    rgba(135, 206, 250, 0.1) 56%,
    transparent 76%
  );
  filter: blur(6px);
}

.pedestal-outer {
  position: absolute;
  width: 350px;
  height: 62px;
  border-radius: 50%;
  border: 1px solid var(--holo-edge);
  background: radial-gradient(
    ellipse at center,
    rgba(175, 224, 255, 0.14) 0%,
    transparent 72%
  );
}

.pedestal-inner {
  position: absolute;
  width: 250px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(88, 166, 228, 0.36);
  background: radial-gradient(
    ellipse at center,
    rgba(175, 224, 255, 0.22) 0%,
    transparent 75%
  );
}

.pedestal-core {
  position: absolute;
  width: 140px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid rgba(88, 166, 228, 0.24);
}

/* Name & Role right below pedestal */
.holo-caption {
  margin-top: 18px;
  text-align: center;
}

.holo-name {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 46px;
  line-height: 1;
  color: var(--ink-primary);
}

.holo-role {
  margin-top: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
}

/* Measured hologram transition */
.holo-swap-enter-active,
.holo-swap-leave-active {
  transition: opacity 380ms var(--ease-editorial),
    transform 380ms var(--ease-editorial);
}

.holo-swap-enter-from {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}

.holo-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}

@media (max-width: 640px) {
  .holo-stage {
    height: 440px;
  }

  .holo-beam {
    width: 260px;
    height: 390px;
  }

  .holo-figure {
    width: 240px;
    height: 340px;
  }

  .holo-pedestal {
    width: 290px;
  }

  .pedestal-outer {
    width: 290px;
    height: 52px;
  }

  .pedestal-inner {
    width: 205px;
    height: 36px;
  }
}
</style>
