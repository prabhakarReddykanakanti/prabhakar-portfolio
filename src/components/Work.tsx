import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { projects, type Project } from '../data/projects'
import { useHeadings, useMedia, useMotion } from '../motion'
import { CaseStudy } from './CaseStudy'
import { Phone } from './Phone'
import { Browser } from './Browser'
import './work.css'

const stepTimes = {
  campus: [3500, 3800, 5000, 4600, 4700, 4500],
  document: [3200, 4000, 4200, 5500],
}

function Showcase({ project, index }: { project: Project, index: number }) {
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState<'scroll' | 'manual' | 'playing' | 'paused'>('scroll')
  const [scrollStep, setScrollStep] = useState(0)
  const [visible, setVisible] = useState(false)
  const [run, setRun] = useState(0)
  const [open, setOpen] = useState(false)
  const section = useRef<HTMLElement>(null)
  const demo = useRef<HTMLElement>(null)
  const deadline = useRef(0)
  const motion = useMotion()
  const desktop = useMedia('(min-width: 1000px) and (min-height: 700px) and (pointer: fine)')
  const Demo = project.id === 'campus' ? Phone : Browser
  const total = project.steps.length
  const playing = motion && mode === 'playing'
  const paused = motion && mode === 'paused'
  const target = playing ? total - 1 : mode === 'scroll' && desktop ? scrollStep : step
  const controls = `${project.id}-screens`
  const playbackLabel = playing ? 'Pause' : paused ? 'Resume' : 'Replay'

  function select(value: number) {
    setMode('manual')
    setStep((value + total) % total)
  }

  function replay() {
    if (playing) {
      setMode('paused')
      return
    }
    if (!paused) {
      setStep(0)
      setRun(value => value + 1)
    }
    setMode(motion ? 'playing' : 'manual')
  }

  useEffect(() => {
    const stage = demo.current!
    let inView = false
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.4
      update()
    }, { threshold: 0.4 })
    observer.observe(stage)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // Scrolling can change the destination, but each visible screen gets its own reading time.
  useEffect(() => {
    deadline.current = performance.now() + (stepTimes[project.id][step] ?? 4000)
  }, [step, visible, mode, run, project.id])

  useEffect(() => {
    if (!motion || !visible || open || step === target) return
    const timer = window.setTimeout(() => {
      const next = step + Math.sign(target - step)
      setStep(next)
      if (playing && next === total - 1) setMode('manual')
    }, Math.max(0, deadline.current - performance.now()))
    return () => window.clearTimeout(timer)
  }, [step, target, motion, visible, open, playing, total])

  function takeControl(event: React.SyntheticEvent) {
    if (!(event.target as Element).closest('.playback')) setMode('manual')
  }

  useGSAP(() => {
    if (!motion || !section.current) return
    const trigger = section.current
    gsap.from('.project-copy h3', {
      clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'power3.out', immediateRender: false,
      scrollTrigger: { trigger, start: 'top 78%', once: true },
    })
    if (!desktop) return
    const animation = gsap.timeline({
      scrollTrigger: {
        trigger, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: ({ progress }) => {
          setScrollStep(Math.min(Math.floor(progress * total), total - 1))
        },
      },
    })
    if (project.id === 'campus') {
      animation.fromTo('.phone', { rotateX: 7, rotateY: -19, rotateZ: -5 }, {
        rotateX: -2, rotateY: 13, rotateZ: 4, ease: 'none',
      }).fromTo('.phone-glare', { xPercent: -35 }, { xPercent: 35, ease: 'none' }, 0)
    } else {
      animation.fromTo('.browser', { y: 32, rotateY: 9, rotateX: 5 }, {
        y: -10, rotateY: -4, rotateX: 0, ease: 'none',
      })
    }
  }, { scope: section, dependencies: [motion, desktop], revertOnUpdate: true })

  return (
    <article className={`showcase ${project.id}`} ref={section} aria-labelledby={project.id}>
      <div className="showcase-stage">
        <div className="wrap project-layout">
          <div className="project-copy">
            <div className="project-meta flex items-center">
              <span>Project 0{index + 1}</span><span>{project.status}</span>
            </div>
            <h3 id={project.id}>{project.name}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="project-overview">{project.overview}</p>
            <ul className="highlights">
              {project.highlights.map(item => <li key={item}>{item}</li>)}
            </ul>
            <ul className="stack flex flex-wrap">
              {project.stack.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
            <div className="project-actions flex flex-wrap items-center">
              <button className="button secondary case-button" onClick={() => { setMode('manual'); setOpen(true) }} aria-haspopup="dialog"
                aria-label={`View Case Study for ${project.name}`}>
                <span data-magnetic>View Case Study<ArrowUpRight /></span>
              </button>
              {project.links.map(link => (
                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">{link.name}<ArrowUpRight /></a>
              ))}
            </div>
          </div>
          <figure ref={demo} className="project-demo" aria-label={`${project.name} walkthrough`}
            data-visible={visible} onFocus={takeControl} onPointerDown={takeControl}
            onKeyDown={event => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                if (event.currentTarget.querySelector('.demo-stage')?.contains(event.target as Node)) {
                  event.currentTarget.querySelector<HTMLButtonElement>('.demo-controls > button')?.focus()
                }
                select(step + (event.key === 'ArrowLeft' ? -1 : 1))
              }
            }}>
            <div className="demo-stage" id={controls}>
              <Demo key={run} step={step} next={() => select(step + 1)} />
            </div>
            <figcaption className="demo-caption">
              <div className="demo-controls flex items-center justify-between">
                <button aria-controls={controls} aria-label={`Previous ${project.name} screen`} onClick={() => select(step - 1)}><ArrowLeft /></button>
                <div>
                  <span className="step-name" aria-live={playing || mode === 'scroll' ? 'off' : 'polite'} aria-atomic="true">
                    <small>0{step + 1} / 0{total}</small>{project.steps[step]}
                  </span>
                  <div className="steps flex justify-center">
                    {project.steps.map((name, i) => (
                      <button key={name} aria-controls={controls} aria-label={name} aria-pressed={step === i} onClick={() => select(i)} />
                    ))}
                  </div>
                </div>
                <button aria-controls={controls} aria-label={`Next ${project.name} screen`} onClick={() => select(step + 1)}><ArrowRight /></button>
              </div>
              <div className="demo-note">
                <p>{project.id === 'campus' ? 'Illustrative exchange' : 'Illustrative demo · Scripted answer'}</p>
                <button className="playback" onClick={replay} aria-controls={controls}
                  aria-label={`${playbackLabel} ${project.name} walkthrough`}>
                  {playing ? <Pause /> : paused ? <Play /> : <RotateCcw />}
                  {playbackLabel}
                </button>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
      {open && <CaseStudy project={project} onClose={() => setOpen(false)} />}
    </article>
  )
}

export function Work() {
  const section = useRef<HTMLElement>(null)
  useHeadings(section)
  return (
    <section id="work" ref={section} className="work section" tabIndex={-1} aria-labelledby="work-heading">
      <div className="wrap work-header">
        <h2 className="display" id="work-heading" data-lines>Selected Work<span className="accent">.</span></h2>
      </div>
      {projects.map((project, index) => <Showcase key={project.id} project={project} index={index} />)}
    </section>
  )
}
