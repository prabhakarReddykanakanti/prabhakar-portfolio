import { useRef } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowDownRight } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { resume, resumeName } from '../data/profile'
import { useLight, useMedia, useMotion } from '../motion'

export function Hero({ show }: { show: boolean }) {
  const hero = useRef<HTMLElement>(null)
  const firstVisit = useRef(!show)
  const motion = useMotion()
  const desktop = useMedia('(hover: hover) and (pointer: fine)')
  useLight(hero, '.hero-light')

  useGSAP(() => {
    if (!motion || !show || !hero.current) return
    const element = hero.current
    if (window.scrollY < 50 && !location.hash) {
      const title = SplitText.create('.hero-title > span', { type: 'chars', mask: 'chars', aria: 'none' })
      const entrance = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => title.revert(),
      })
      entrance.from(title.chars, { yPercent: 110, duration: 0.94, stagger: 0.045 }, 0)
        .from('.portrait', { opacity: 0, y: 44, scale: 0.965, duration: 1.18 }, 0.12)
        .from('.hero-copy .eyebrow', { opacity: 0, y: 14, duration: 0.6 }, 0.42)
        .from('.role span.masked-line > span', { yPercent: 115, stagger: 0.09, duration: 0.85 }, 0.47)
        .from('.specialties', { y: 12, opacity: 0, duration: 0.65 }, 0.68)
        .from('.hero-actions a, .scroll-link', { opacity: 0, y: 16, stagger: 0.08, duration: 0.65 }, 0.79)
      if (!firstVisit.current) entrance.timeScale(2.6)
      firstVisit.current = false
    }
    const scrollTrigger = { trigger: element, start: 'top top', end: 'bottom top', scrub: true }
    gsap.timeline({ scrollTrigger, defaults: { ease: 'none' } })
      .to('.title-layer', { yPercent: -76, opacity: 0.35 }, 0)
      .to('.portrait-layer', { yPercent: 11 }, 0)
      .to('.hero-copy, .scroll-link', { y: -64, opacity: 0, duration: 0.6 }, 0)

    if (!desktop) return
    const x = gsap.quickTo('.portrait-layer', 'x', { duration: 1.2, ease: 'power3.out' })
    const y = gsap.quickTo('.portrait-layer', 'y', { duration: 1.2, ease: 'power3.out' })
    const type = gsap.quickTo('.hero-title', 'x', { duration: 1.5, ease: 'power3.out' })
    function move(event: PointerEvent) {
      const dx = event.clientX / window.innerWidth - 0.5
      x(dx * 10)
      y((event.clientY / window.innerHeight - 0.5) * 6)
      type(dx * -20)
    }
    const reset = () => { x(0); y(0); type(0) }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
    }
  }, { scope: hero, dependencies: [motion, desktop, show], revertOnUpdate: true })

  return (
    <section className="hero" ref={hero} id="home" tabIndex={-1} aria-labelledby="name">
      <div className="hero-light" />
      <div className="title-layer" aria-hidden="true">
        <div className="hero-title"><span>PRABHAKAR</span></div>
      </div>
      <div className="portrait-layer">
        <img className="portrait" src="/portfolio-assets/hero.png" alt="Portrait of Prabhakar Reddy"
          width="1254" height="1254" fetchPriority="high" />
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1 id="name" className="eyebrow">Prabhakar Reddy Kanakanti</h1>
        <p className="role">
          <span className="masked-line"><span>Java Full Stack</span></span>
          <span className="masked-line"><span>Developer<span className="accent">.</span></span></span>
        </p>
        <p className="specialties">Spring Boot <i /> React <i /> AI Integration</p>
        <div className="hero-actions flex flex-wrap items-center">
          <a href="#work" className="button primary"><span data-magnetic>Explore Work <ArrowDownRight /></span></a>
          <a href={resume} download={resumeName} className="button secondary"><span data-magnetic>Download Resume <ArrowDownToLine /></span></a>
        </div>
      </div>
      <a className="scroll-link" href="#about"><span>Scroll to explore</span><ArrowDown size={18} /></a>
    </section>
  )
}
