import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Composable for scoped GSAP ScrollTrigger animations inside views/sections.
 * Uses gsap.context() so every tween and ScrollTrigger cleanly reverts on route change.
 */
export function useScrollReveal(rootRef, setupFn) {
  let ctx = null

  onMounted(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    ctx = gsap.context(() => {
      if (typeof setupFn === 'function') {
        setupFn({ gsap, ScrollTrigger })
      }
    }, rootRef?.value || undefined)

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  })

  onUnmounted(() => {
    if (ctx) {
      ctx.revert()
      ctx = null
    }
  })
}
