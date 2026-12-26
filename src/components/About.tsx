import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useHeadings, useMotion } from '../motion'

export function About() {
  const section = useRef<HTMLElement>(null)
  const motion = useMotion()
  useHeadings(section)
  useGSAP(() => {
    if (!motion || !section.current) return
    const reveal = gsap.timeline({
      scrollTrigger: { trigger: '.about-photo', start: 'top 91%', once: true },
    })
    reveal.from('.about-photo', {
      clipPath: 'inset(100% 0 0 0)', ease: 'power4.inOut', duration: 1.25, immediateRender: false,
    }).from('.about-photo img', { scale: 1.06, duration: 2.2, ease: 'power2.out', immediateRender: false }, 0)
    gsap.fromTo('.about-photo img', { yPercent: -6 }, {
      yPercent: -1, ease: 'none',
      scrollTrigger: { trigger: '.about-photo', start: 'top bottom', end: 'bottom top', scrub: true },
    })
    const stats = gsap.timeline({ scrollTrigger: { trigger: '.stats', start: 'top 93%', once: true } })
    stats.from('.stats', { '--rule': 0, duration: 0.8, ease: 'power2.out' })
    stats.from('.stats > div', { y: 10, duration: 0.65, stagger: 0.09, ease: 'power3.out' }, 0)
  }, { scope: section, dependencies: [motion], revertOnUpdate: true })

  return (
    <section id="about" ref={section} className="about section" tabIndex={-1} aria-labelledby="about-heading">
      <div className="wrap about-layout">
        <div className="about-photo">
          <img src="/portfolio-assets/laptop.png" alt="Prabhakar working on his laptop by a window"
            width="1536" height="1024" loading="lazy" fetchPriority="low" decoding="async" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About me</p>
          <h2 id="about-heading" className="display" data-lines>Beyond <br />the code<span className="accent">.</span></h2>
          <div className="prose">
            <p data-lines>I’m Prabhakar Reddy, a <strong>Java Full Stack Developer</strong> specializing in <strong>Spring Boot, React and AI integration</strong>.</p>
            <p data-lines>I build end-to-end web and mobile applications, develop RESTful APIs and design relational databases. My experience extends to integrating Generative AI, Large Language Models (LLMs) and <strong>Retrieval-Augmented Generation (RAG)</strong> into practical applications.</p>
            <p data-lines>I enjoy identifying gaps in everyday life and turning them into working products. That interest led me to build <strong>CampusCash</strong>, a peer-to-peer platform connecting people who need physical cash with nearby users willing to exchange it for a UPI transfer.</p>
            <p data-lines>I’m pursuing a B.Tech in Computer Science Engineering, specializing in AI &amp; Data Science at <strong>Marwadi University</strong>, with expected graduation in 2028.</p>
          </div>
          <div className="stats grid grid-cols-2">
            <div>
              <p className="stat" aria-hidden="true">9.02<small> / 10</small></p>
              <p><span className="sr-only">9.02 out of 10 </span>CGPA</p>
            </div>
            <div>
              <p className="stat" aria-hidden="true">100<span className="accent">+</span></p>
              <p><span className="sr-only">100+ </span>LeetCode problems solved</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
