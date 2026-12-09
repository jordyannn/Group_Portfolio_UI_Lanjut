<template>
  <div class="bg-scene" aria-hidden="true">
    <!-- Base obsidian void -->
    <div class="bg-void-base"></div>

    <!-- Living HTML5 Canvas: subtle aurora mesh + parallax stardust synced to Lenis velocity -->
    <canvas ref="canvasRef" class="bg-canvas"></canvas>

    <!-- Spectral Aurora Orbs (hiartem.com obsidian -> abyssal navy -> teal -> mint palette) -->
    <div ref="orbPrimaryRef" class="spectral-orb orb-primary"></div>
    <div ref="orbSecondaryRef" class="spectral-orb orb-secondary"></div>
    <div ref="orbAccentRef" class="spectral-orb orb-accent"></div>

    <!-- Optical Horizon Ring (evolves smoothly with document scroll) -->
    <div ref="horizonRef" class="spectral-horizon"></div>

    <!-- Subtle parallax micro-grid -->
    <div ref="gridRef" class="bg-micro-grid"></div>

    <!-- Ultra-fine grain to prevent gradient banding -->
    <div class="bg-grain"></div>

    <!-- Soft edge vignette to preserve deep obsidian framing -->
    <div class="bg-vignette"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollMetrics } from '../../composables/useLenisGsap'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()

const canvasRef = ref(null)
const orbPrimaryRef = ref(null)
const orbSecondaryRef = ref(null)
const orbAccentRef = ref(null)
const horizonRef = ref(null)
const gridRef = ref(null)

let scrollTimeline = null
let tickerHandler = null
let resizeHandler = null
let ctx2d = null
let width = 0
let height = 0
let dpr = 1
let particles = []
let smoothedProgress = 0
let smoothedVelocity = 0

const MOOD_PRESETS = {
  void: {
    primary: { xPercent: -12, yPercent: -18, scale: 1.0, opacity: 0.72 },
    secondary: { xPercent: 26, yPercent: 12, scale: 0.95, opacity: 0.56 },
    accent: { xPercent: 4, yPercent: 34, scale: 0.85, opacity: 0.42 },
    horizon: { yPercent: 18, scale: 1.0, opacity: 0.52 },
  },
  abyss: {
    primary: { xPercent: 18, yPercent: -8, scale: 1.15, opacity: 0.78 },
    secondary: { xPercent: -24, yPercent: 22, scale: 1.1, opacity: 0.62 },
    accent: { xPercent: 28, yPercent: 38, scale: 0.95, opacity: 0.48 },
    horizon: { yPercent: 4, scale: 1.12, opacity: 0.6 },
  },
  aurora: {
    primary: { xPercent: -22, yPercent: 14, scale: 1.2, opacity: 0.82 },
    secondary: { xPercent: 20, yPercent: -14, scale: 1.18, opacity: 0.68 },
    accent: { xPercent: -8, yPercent: 28, scale: 1.15, opacity: 0.54 },
    horizon: { yPercent: -6, scale: 1.2, opacity: 0.66 },
  },
  emerald: {
    primary: { xPercent: 14, yPercent: 10, scale: 1.08, opacity: 0.75 },
    secondary: { xPercent: -18, yPercent: -12, scale: 1.15, opacity: 0.64 },
    accent: { xPercent: 22, yPercent: 16, scale: 1.25, opacity: 0.62 },
    horizon: { yPercent: 10, scale: 1.08, opacity: 0.58 },
  },
  horizon: {
    primary: { xPercent: 0, yPercent: 24, scale: 1.28, opacity: 0.85 },
    secondary: { xPercent: 16, yPercent: -20, scale: 1.0, opacity: 0.55 },
    accent: { xPercent: -16, yPercent: 26, scale: 1.22, opacity: 0.64 },
    horizon: { yPercent: -12, scale: 1.28, opacity: 0.74 },
  },
}

function buildParticles() {
  const count = width < 768 ? 28 : 54
  particles = Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.7 + Math.random() * 1.6,
    depth: 0.25 + Math.random() * 0.85,
    alpha: 0.14 + Math.random() * 0.42,
    driftX: (Math.random() - 0.5) * 0.16,
    driftY: -0.05 - Math.random() * 0.14,
    mint: idx % 3 === 0,
  }))
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  dpr = Math.min(window.devicePixelRatio || 1, 1.75)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx2d = canvas.getContext('2d')
  if (ctx2d) {
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  buildParticles()
}

function drawFrame(time) {
  if (!ctx2d || !width || !height) return

  smoothedProgress += (scrollMetrics.progress - smoothedProgress) * 0.08
  smoothedVelocity += (scrollMetrics.velocity - smoothedVelocity) * 0.1

  ctx2d.clearRect(0, 0, width, height)

  // Living ribbon wave modulated by scroll progress (hiartem.com spectral teal/mint)
  const waveY = height * (0.22 + smoothedProgress * 0.56)
  const waveAmp = 42 + Math.min(Math.abs(smoothedVelocity) * 1.4, 38)
  const grad = ctx2d.createLinearGradient(0, waveY - 140, width, waveY + 140)
  grad.addColorStop(0, 'rgba(6, 16, 36, 0)')
  grad.addColorStop(0.28, 'rgba(15, 68, 93, 0.12)')
  grad.addColorStop(0.55, 'rgba(38, 113, 118, 0.14)')
  grad.addColorStop(0.78, 'rgba(92, 255, 192, 0.08)')
  grad.addColorStop(1, 'rgba(6, 16, 36, 0)')

  ctx2d.beginPath()
  ctx2d.moveTo(0, height)
  const steps = 10
  for (let i = 0; i <= steps; i += 1) {
    const px = (width / steps) * i
    const phase = i * 0.72 + time * 0.35 + smoothedProgress * 3.4
    const py = waveY + Math.sin(phase) * waveAmp
    ctx2d.lineTo(px, py)
  }
  ctx2d.lineTo(width, height)
  ctx2d.closePath()
  ctx2d.fillStyle = grad
  ctx2d.fill()

  // Floating dust / optical bokeh particles responding to scroll inertia
  const velShift = Math.max(-12, Math.min(12, smoothedVelocity * 0.22))
  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i]
    p.x += p.driftX
    p.y += p.driftY - velShift * p.depth * 0.35

    if (p.x < -10) p.x = width + 10
    if (p.x > width + 10) p.x = -10
    if (p.y < -10) p.y = height + 10
    if (p.y > height + 10) p.y = -10

    ctx2d.beginPath()
    ctx2d.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx2d.fillStyle = p.mint
      ? `rgba(92, 255, 192, ${p.alpha})`
      : `rgba(196, 250, 213, ${p.alpha * 0.75})`
    ctx2d.fill()
  }
}

function applyRouteMood(moodName) {
  const preset = MOOD_PRESETS[moodName] || MOOD_PRESETS.void
  if (!orbPrimaryRef.value) return

  gsap.to(orbPrimaryRef.value, {
    ...preset.primary,
    duration: 1.15,
    ease: 'power3.out',
    overwrite: 'auto',
  })
  gsap.to(orbSecondaryRef.value, {
    ...preset.secondary,
    duration: 1.25,
    ease: 'power3.out',
    overwrite: 'auto',
  })
  gsap.to(orbAccentRef.value, {
    ...preset.accent,
    duration: 1.35,
    ease: 'power3.out',
    overwrite: 'auto',
  })
  gsap.to(horizonRef.value, {
    ...preset.horizon,
    duration: 1.2,
    ease: 'power3.out',
    overwrite: 'auto',
  })
}

function setupScrollChoreography() {
  if (scrollTimeline) {
    scrollTimeline.scrollTrigger?.kill()
    scrollTimeline.kill()
    scrollTimeline = null
  }

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  // Continuous seamless scrub across entire document height — zero section cuts
  scrollTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.4,
      invalidateOnRefresh: true,
    },
  })

  scrollTimeline
    .to(
      orbPrimaryRef.value,
      {
        keyframes: [
          { xPercent: 18, yPercent: 8, scale: 1.18, rotation: 16, opacity: 0.78 },
          { xPercent: -16, yPercent: 28, scale: 1.05, rotation: 34, opacity: 0.72 },
          { xPercent: 6, yPercent: 44, scale: 1.26, rotation: 50, opacity: 0.85 },
        ],
        ease: 'none',
      },
      0
    )
    .to(
      orbSecondaryRef.value,
      {
        keyframes: [
          { xPercent: -20, yPercent: 22, scale: 1.14, rotation: -18, opacity: 0.66 },
          { xPercent: 24, yPercent: -6, scale: 1.24, rotation: -32, opacity: 0.74 },
          { xPercent: -12, yPercent: 18, scale: 1.08, rotation: -45, opacity: 0.6 },
        ],
        ease: 'none',
      },
      0
    )
    .to(
      orbAccentRef.value,
      {
        keyframes: [
          { xPercent: 28, yPercent: -10, scale: 1.12, opacity: 0.52 },
          { xPercent: -24, yPercent: 16, scale: 1.25, opacity: 0.62 },
          { xPercent: 4, yPercent: 28, scale: 1.32, opacity: 0.7 },
        ],
        ease: 'none',
      },
      0
    )
    .to(
      horizonRef.value,
      {
        keyframes: [
          { yPercent: -6, scale: 1.16, opacity: 0.62 },
          { yPercent: 12, scale: 1.24, opacity: 0.56 },
          { yPercent: -18, scale: 1.36, opacity: 0.78 },
        ],
        ease: 'none',
      },
      0
    )
    .to(
      gridRef.value,
      {
        yPercent: -8,
        ease: 'none',
      },
      0
    )
}

onMounted(() => {
  resizeCanvas()
  resizeHandler = () => {
    resizeCanvas()
    ScrollTrigger.refresh()
  }
  window.addEventListener('resize', resizeHandler, { passive: true })

  applyRouteMood(route.meta?.mood || 'void')
  setupScrollChoreography()

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!prefersReduced) {
    tickerHandler = (time) => drawFrame(time)
    gsap.ticker.add(tickerHandler)
  } else {
    drawFrame(0)
  }
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    applyRouteMood(route.meta?.mood || 'void')
    setTimeout(() => {
      setupScrollChoreography()
      ScrollTrigger.refresh()
    }, 160)
  }
)

onUnmounted(() => {
  if (tickerHandler) {
    gsap.ticker.remove(tickerHandler)
  }
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
  }
  if (scrollTimeline) {
    scrollTimeline.scrollTrigger?.kill()
    scrollTimeline.kill()
  }
})
</script>

<style scoped>
.bg-scene {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: #000000;
  isolation: isolate;
}

.bg-void-base {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    115% 95% at 50% 0%,
    #061024 0%,
    #03060d 38%,
    #000000 100%
  );
}

.bg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.92;
}

.spectral-orb {
  position: absolute;
  border-radius: 50%;
  will-change: transform, opacity;
  filter: blur(88px);
  mix-blend-mode: screen;
}

/* Primary Deep Petrol-to-Teal Nebula (hiartem spectral middle) */
.orb-primary {
  top: -18vh;
  left: 12vw;
  width: clamp(360px, 56vw, 820px);
  height: clamp(360px, 56vw, 820px);
  background: radial-gradient(
    circle at 46% 46%,
    rgba(62, 167, 144, 0.36) 0%,
    rgba(38, 113, 118, 0.28) 32%,
    rgba(15, 68, 93, 0.22) 58%,
    rgba(6, 16, 36, 0) 76%
  );
}

/* Secondary Abyssal Navy-to-Ocean Aura */
.orb-secondary {
  top: 22vh;
  right: -10vw;
  width: clamp(340px, 50vw, 760px);
  height: clamp(340px, 50vw, 760px);
  background: radial-gradient(
    circle at 50% 50%,
    rgba(109, 206, 164, 0.24) 0%,
    rgba(15, 68, 93, 0.34) 36%,
    rgba(10, 34, 63, 0.26) 62%,
    rgba(0, 0, 0, 0) 78%
  );
}

/* Accent Signature Neon Mint Glow (#5cffc0 -> #00c479) */
.orb-accent {
  bottom: -14vh;
  left: 28vw;
  width: clamp(280px, 42vw, 620px);
  height: clamp(280px, 42vw, 620px);
  background: radial-gradient(
    circle at 50% 50%,
    rgba(92, 255, 192, 0.26) 0%,
    rgba(0, 196, 121, 0.16) 36%,
    rgba(38, 113, 118, 0.08) 62%,
    rgba(0, 0, 0, 0) 78%
  );
}

/* Reverse-engineered hiartem.com multi-stop radial ring aura */
.spectral-horizon {
  position: absolute;
  left: 50%;
  bottom: -48vh;
  width: min(140vw, 1800px);
  height: min(92vh, 960px);
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(
    50% 50% at 50% 50%,
    rgba(0, 0, 2, 0.85) 0%,
    rgba(6, 16, 36, 0.65) 36%,
    rgba(15, 68, 93, 0.36) 52%,
    rgba(38, 113, 118, 0.28) 64%,
    rgba(92, 255, 192, 0.18) 74%,
    rgba(196, 250, 213, 0.06) 82%,
    rgba(0, 0, 0, 0) 94%
  );
  filter: blur(42px);
  will-change: transform, opacity;
}

.bg-micro-grid {
  position: absolute;
  inset: -12% 0;
  background-image:
    radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 36px 36px;
  opacity: 0.22;
  mask-image: radial-gradient(ellipse 78% 72% at 50% 45%, #000 10%, transparent 82%);
  -webkit-mask-image: radial-gradient(ellipse 78% 72% at 50% 45%, #000 10%, transparent 82%);
  will-change: transform;
}

.bg-grain {
  position: absolute;
  inset: 0;
  opacity: 0.036;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

.bg-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    105% 100% at 50% 42%,
    rgba(0, 0, 0, 0) 45%,
    rgba(0, 0, 0, 0.62) 100%
  );
}
</style>
