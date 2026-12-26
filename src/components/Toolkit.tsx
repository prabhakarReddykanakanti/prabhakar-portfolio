import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight, Atom, Blocks, Cloud, Code2, Database, Leaf, Smartphone, Sparkles, Wrench } from 'lucide-react'
import { coreSkills, skills, type SkillGroup } from '../data/profile'
import { useMotion, useHeadings } from '../motion'
import './toolkit.css'

const Sculpture = lazy(() => import('./Sculpture'))
const icons = {
  languages: Code2,
  frontend: Atom,
  backend: Leaf,
  mobile: Smartphone,
  ai: Sparkles,
  databases: Database,
  tools: Wrench,
  fundamentals: Blocks,
  cloud: Cloud,
}

function supportsWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return gl !== null
}

function Fallback({ category }: { category: number }) {
  return (
    <div className="fallback" style={{ transform: `rotate(${category * 24}deg)` }}>
      <i /><i /><i /><i />
    </div>
  )
}

class SceneBoundary extends Component<{ children: ReactNode, onFailure: () => void }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFailure()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function SkillList({ group, explorer = false }: { group: SkillGroup, explorer?: boolean }) {
  const Icon = icons[group.id]
  return (
    <>
      <h3 className={explorer ? 'eyebrow' : undefined} data-core={coreSkills.has(group.name)}>{group.name}</h3>
      <ul>
        {group.items.map((item, index) => (
          <li key={item} data-core={coreSkills.has(item)}>
            {explorer && index === 0 && <Icon aria-hidden="true" />}{item}
          </li>
        ))}
      </ul>
    </>
  )
}

export function Toolkit() {
  const section = useRef<HTMLElement>(null)
  const overview = useRef<HTMLDialogElement>(null)
  const [showAll, setShowAll] = useState(false)
  const [category, setCategory] = useState(() => skills.findIndex(group => group.id === 'backend'))
  const [visible, setVisible] = useState(false)
  const [loadScene, setLoadScene] = useState(false)
  const [painted, setPainted] = useState(false)
  const motion = useMotion()
  useHeadings(section)
  const selected = skills[category]

  useEffect(() => {
    if (!section.current || !motion || !window.IntersectionObserver) return
    const stage = section.current.querySelector('.sculpture')!
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      preload.disconnect()
      setLoadScene(supportsWebGL())
    }, { rootMargin: '480px 0px' })
    const viewport = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    preload.observe(stage)
    viewport.observe(stage)
    return () => {
      preload.disconnect()
      viewport.disconnect()
    }
  }, [motion])

  return (
    <section id="skills" ref={section} tabIndex={-1} className="section toolkit" aria-labelledby="skills-heading">
      <div className="wrap">
        <div className="toolkit-header flex flex-wrap items-center justify-between">
          <h2 className="display" id="skills-heading" data-lines>My Toolkit<span className="accent">.</span></h2>
          <button className="button secondary" aria-haspopup="dialog" onClick={() => {
            if (!overview.current) return
            overview.current.showModal()
            overview.current.scrollTop = 0
            setShowAll(true)
          }}>
            <span data-magnetic>View All Skills<ArrowUpRight /></span>
          </button>
        </div>
        <div className="toolkit-layout">
          <div className="categories" role="group" aria-label="Skill categories">
            {skills.map((group, index) => (
              <button key={group.name} onClick={() => setCategory(index)} aria-pressed={index === category}
                aria-controls="skills-list">
                <span>{group.name}</span><ArrowUpRight />
              </button>
            ))}
          </div>
          <div className="sculpture" aria-hidden="true" data-painted={motion && painted}>
            <Fallback category={category} />
            {loadScene && motion && (
              <SceneBoundary onFailure={() => setPainted(false)}>
                <Suspense fallback={null}>
                  <Sculpture category={selected.id} active={visible && !showAll} onPaint={setPainted} />
                </Suspense>
              </SceneBoundary>
            )}
          </div>
          <div className="skill-panel" id="skills-list" aria-live="polite">
            <SkillList key={selected.id} group={selected} explorer />
          </div>
        </div>
        <dialog className="skills-overview" ref={overview} aria-labelledby="overview-heading" data-lenis-prevent
          onClose={() => setShowAll(false)}
          onClick={event => { if (event.target === overview.current) overview.current.close() }}>
          <div className="overview-content">
            <div className="overview-header flex flex-wrap items-center justify-between">
              <h2 id="overview-heading">All Skills<span className="accent">.</span></h2>
              <button onClick={() => overview.current?.close()}><ArrowLeft />Back to explorer</button>
            </div>
            <div className="overview-groups">
              {skills.map(group => (
                <section key={group.id}><SkillList group={group} /></section>
              ))}
            </div>
          </div>
        </dialog>
      </div>
    </section>
  )
}
