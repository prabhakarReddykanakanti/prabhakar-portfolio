import { createContext, useContext, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export const MotionContext = createContext(true)

export function useMotion() {
  return useContext(MotionContext)
}

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

export function useNavigation(motion: boolean) {
  useEffect(() => {
    const lenis = motion ? new Lenis({ lerp: 0.1, syncTouch: false }) : null
    const tick = (time: number) => lenis?.raf(time * 1000)
    const progress = gsap.quickSetter('.scroll-progress', 'scaleX')
    const indicator = ScrollTrigger.create({
      start: 0, end: 'max', onUpdate: self => progress(self.progress),
      onRefresh: self => progress(self.progress),
    })

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
    }

    function goTo(hash: string, instant = false) {
      const target = document.getElementById(hash.slice(1) || 'home')
      if (!target) return
      target.focus({ preventScroll: true })
      if (lenis) {
        lenis.resize()
        lenis.scrollTo(target, { duration: 1.1, immediate: instant })
      } else {
        target.scrollIntoView()
      }
    }

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || !document.getElementById(link.hash.slice(1))) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      goTo(link.hash)
    }

    const restore = () => goTo(location.hash, true)
    const frame = requestAnimationFrame(() => {
      if (location.hash) restore()
      ScrollTrigger.refresh()
    })
    window.addEventListener('popstate', restore)
    document.addEventListener('click', navigate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('popstate', restore)
      indicator.kill()
      document.removeEventListener('click', navigate)
      gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [motion])
}

export function useHeadings(scope: React.RefObject<HTMLElement | null>) {
  const motion = useMotion()
  useGSAP(() => {
    if (!motion || !scope.current) return
    scope.current.querySelectorAll<HTMLElement>('[data-lines]').forEach(element => {
      const paragraph = element.tagName === 'P'
      SplitText.create(element, {
        type: 'lines', mask: 'lines', linesClass: 'reveal-line', autoSplit: true,
        onSplit: split => gsap.from(split.lines, {
          yPercent: paragraph ? 55 : 110, opacity: paragraph ? 0 : 1,
          duration: paragraph ? 0.68 : 1, stagger: paragraph ? 0.055 : 0.12,
          immediateRender: false, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 93%', once: true },
        }),
      })
    })
  }, { scope, dependencies: [motion], revertOnUpdate: true })
}

export function useLight(scope: React.RefObject<HTMLElement | null>, selector: string) {
  const motion = useMotion()
  const desktop = useMedia('(hover: hover) and (pointer: fine)')
  useGSAP(() => {
    const area = scope.current
    if (!area || !motion || !desktop) return
    const x = gsap.quickTo(selector, 'x', { duration: 1.5, ease: 'power3.out' })
    const y = gsap.quickTo(selector, 'y', { duration: 1.5, ease: 'power3.out' })
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = area.getBoundingClientRect()
      x((event.clientX / rect.width - 0.5) * 90)
      y(((event.clientY - rect.top) / rect.height - 0.5) * 64)
    }
    const reset = () => { x(0); y(0) }
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', reset)
    return () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', reset)
    }
  }, { scope, dependencies: [motion, desktop, selector], revertOnUpdate: true })
}
