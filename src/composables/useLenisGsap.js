import { onMounted, onUnmounted, shallowRef } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const SMOOTH_SCROLL_KEY = Symbol('smooth-scroll')

/**
 * Shared frame-rate-safe scroll metrics updated from Lenis without DOM layout reads.
 * Canvas and WebGL consumers can read this directly inside their RAF/ticker loop.
 */
export const scrollMetrics = {
  scroll: 0,
  limit: 1,
  progress: 0,
  velocity: 0,
  direction: 1,
}

const scrollListeners = new Set()

export function subscribeScroll(callback) {
  scrollListeners.add(callback)
  return () => scrollListeners.delete(callback)
}

/**
 * Synchronizes a single Lenis instance with GSAP's ticker and ScrollTrigger.
 * Follows Darkroom Engineering's recommended single-driver pattern:
 * - autoRaf: false (GSAP ticker is the sole RAF driver)
 * - lenis.on('scroll', ScrollTrigger.update)
 * - gsap.ticker.add((time) => lenis.raf(time * 1000))
 * - gsap.ticker.lagSmoothing(0)
 */
export function useLenisGsap(options = {}) {
  const lenisRef = shallowRef(null)
  let tickerCallback = null

  const init = () => {
    if (lenisRef.value) return lenisRef.value

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      anchors: { offset: -88 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      ...options,
    })

    lenis.on('scroll', (event) => {
      scrollMetrics.scroll = event.scroll
      scrollMetrics.limit = event.limit || 1
      scrollMetrics.progress = event.progress || 0
      scrollMetrics.velocity = event.velocity || 0
      scrollMetrics.direction = event.direction || 1

      ScrollTrigger.update()

      for (const listener of scrollListeners) {
        listener(scrollMetrics)
      }
    })

    tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    lenisRef.value = lenis
    return lenis
  }

  const scrollTo = (target, scrollOptions = {}) => {
    if (lenisRef.value) {
      lenisRef.value.scrollTo(target, {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        ...scrollOptions,
      })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' })
    }
  }

  const resetForRoute = () => {
    if (lenisRef.value) {
      if (typeof lenisRef.value.reset === 'function') {
        lenisRef.value.reset()
      } else {
        lenisRef.value.scrollTo(0, { immediate: true })
      }
    }
    scrollMetrics.scroll = 0
    scrollMetrics.progress = 0
    scrollMetrics.velocity = 0

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }

  const destroy = () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback)
      tickerCallback = null
    }
    if (lenisRef.value) {
      lenisRef.value.destroy()
      lenisRef.value = null
    }
  }

  onMounted(() => {
    init()
  })

  onUnmounted(() => {
    destroy()
  })

  return {
    lenis: lenisRef,
    scrollMetrics,
    scrollTo,
    resetForRoute,
    refreshTriggers: () => ScrollTrigger.refresh(),
  }
}
