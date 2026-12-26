import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, Database, FileText, Layers, Search, Server, ShieldCheck, Smartphone, Sparkles, TextCursorInput, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { useMotion } from '../motion'

const campusIcons = [Smartphone, ShieldCheck, Server, Database]
const documentIcons = [FileText, Layers, Boxes, Search, Sparkles, TextCursorInput]

function Architecture({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0)
  const campus = project.id === 'campus'
  const icons = campus ? campusIcons : documentIcons
  return (
    <div className="architecture">
      <ol className="architecture-steps" aria-label={campus ? 'System components' : 'RAG workflow'}>
        {project.architecture.map(([name], index) => {
          const Icon = icons[index]
          return (
            <li key={name}>
              {index > 0 && <span className="connector" aria-hidden="true">{campus ? <ArrowRight /> : <ArrowDown />}</span>}
              <button aria-pressed={selected === index} aria-controls="architecture-detail" onClick={() => setSelected(index)}>
                <Icon size={20} />{name}
              </button>
            </li>
          )
        })}
      </ol>
      <p id="architecture-detail" aria-live="polite" key={selected}>{project.architecture[selected][1]}</p>
    </div>
  )
}

export function CaseStudy({ project, onClose }: { project: Project, onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const motion = useMotion()
  const [closing, setClosing] = useState(false)

  useLayoutEffect(() => {
    const dialog = modal.current!
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(onClose, motion ? 320 : 0)
    return () => window.clearTimeout(timer)
  }, [closing, motion, onClose])

  return (
    <dialog ref={modal} aria-labelledby="case-title" className={`case-study ${project.id} ${closing ? 'closing' : ''}`}
      data-lenis-prevent onCancel={event => { event.preventDefault(); setClosing(true) }}
      onClick={event => { if (event.target === modal.current) setClosing(true) }}>
      <article className="case-paper">
        <div className="case-nav flex items-center justify-between">
          <span className="eyebrow">Case study</span>
          <button aria-label="Close case study" onClick={() => setClosing(true)}><X /></button>
        </div>
        <div className="case-content">
          <p className="case-status">{project.status}</p>
          <h2 id="case-title">{project.name}</h2>
          <p className="case-subtitle">{project.subtitle}</p>
          {project.sections.map(([title, text]) => (
            <section key={title} className={title === 'Architecture' ? 'case-section system' : 'case-section'}>
              <h3>{title}</h3>
              <div>
                <p>{text}</p>
                {title === 'Architecture' && <Architecture project={project} />}
              </div>
            </section>
          ))}
          {project.id === 'campus' && (
            <>
              <section className="case-section">
                <h3>Engineering Highlights</h3>
                <div className="engineering">
                  {project.engineering.map(([title, text]) => (
                    <div key={title}>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="case-section">
                <h3>Testing and Reliability</h3>
                <div>
                  <p className="test-count"><strong>59</strong> automated tests passed</p>
                  <p className="test-breakdown"><b>40</b> backend tests <span>·</span> <b>19</b> frontend tests</p>
                  <p>I tested PostgreSQL transaction rollback after a failed acceptance and verified that active sessions recover after a server restart.</p>
                </div>
              </section>
            </>
          )}
          <section className="case-section">
            <h3>Technology Stack</h3>
            <div>
              <ul className="case-stack flex flex-wrap">
                {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
              {project.id === 'campus' && (
                <div className="environment">
                  <h4>Development and testing environment</h4>
                  <p>Xcode and iOS Simulator</p>
                </div>
              )}
            </div>
          </section>
          {project.id === 'campus' && (
            <section className="case-section">
              <h3>Deployment</h3>
              <p>The mobile app and backend are complete. Deployment is pending.</p>
            </section>
          )}
          <div className="case-actions flex flex-wrap items-center">
            {project.links.map(link => (
              <a href={link.url} target="_blank" rel="noreferrer" key={link.name}>{link.name} <ArrowUpRight /></a>
            ))}
            <button onClick={() => setClosing(true)}>Back to work <X /></button>
          </div>
        </div>
      </article>
    </dialog>
  )
}
