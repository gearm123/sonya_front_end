import { useEffect, type RefObject } from 'react'

/**
 * Runs decorative animations only while their container is on screen and the tab is visible.
 * The markup itself is the final state, so prerender and prefers-reduced-motion show it static.
 */
export function useMotion(ref: RefObject<HTMLElement | null>, create: (root: HTMLElement) => Animation[], key: string) {
  useEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window) || !root.animate) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animations = create(root)
    animations.forEach((a) => a.pause())
    let onScreen = false
    const sync = () => {
      const run = onScreen && !document.hidden
      // Finished one-off animations stay finished: play() would restart them.
      animations.forEach((a) => (run ? a.playState !== 'finished' && a.play() : a.playState === 'running' && a.pause()))
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.2
        sync()
      },
      { threshold: [0, 0.2] },
    )
    observer.observe(root)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      animations.forEach((a) => a.cancel())
    }
    // `create` is a module-level function; `key` re-creates the animations when the content changes.
  }, [ref, create, key])
}

/** Endless gentle up/down drift. */
export const drift = (el: Element, duration: number, delay: number) =>
  el.animate(
    [
      { transform: 'translateY(0)', easing: 'ease-in-out' },
      { transform: 'translateY(-6px)', easing: 'ease-in-out' },
      { transform: 'translateY(0)' },
    ],
    { duration, delay, iterations: Infinity },
  )
