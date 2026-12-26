import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { resume, resumeName } from '../data/profile'
import { useMedia, useMotion } from '../motion'

const sections = ['About', 'Work', 'Skills', 'Contact']

export function Monogram() {
  return <span className="monogram" aria-hidden="true">PKR<span>.</span></span>
}

export function Intro({ start, finish }: { start: () => void, finish: () => void }) {
  const overlay = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = overlay.current!
    dialog.showModal()
    const reveal = window.setTimeout(start, 1350)
    const timeout = window.setTimeout(finish, 1850)
    return () => {
      window.clearTimeout(reveal)
      window.clearTimeout(timeout)
      dialog.close()
    }
  }, [start, finish])

  return (
    <dialog ref={overlay} className="intro" aria-label="Introduction" onCancel={finish}>
      <div className="intro-mark"><Monogram /></div>
      <button onClick={finish}>Skip intro</button>
    </dialog>
  )
}

export function Navigation() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const mobile = useMedia('(max-width: 760px)')
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase())!)
    function update() {
      setScrolled(window.scrollY > 36)
      const threshold = window.innerHeight * 0.42
      const current = targets.filter(node => node.getBoundingClientRect().top <= threshold).pop()
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open || !mobile) return
    const media = matchMedia('(max-width: 760px)')
    const closeOnResize = () => setOpen(false)
    media.addEventListener('change', closeOnResize)
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', close)
    return () => {
      media.removeEventListener('change', closeOnResize)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', close)
    }
  }, [open, mobile])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header ref={header} className={`navigation ${scrolled ? 'scrolled' : ''} ${open ? 'expanded' : ''}`}>
        <div className="nav-actions flex items-center">
          <a className="nav-resume" href={resume} download={resumeName}>Resume <ArrowDownToLine size={16} /></a>
          <button ref={menuButton} className="menu-button" aria-controls="sections" aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="sections" aria-label="Main" inert={mobile && !open}>
          {sections.map(name => (
            <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}
              aria-current={active === name.toLowerCase() ? 'location' : undefined}>{name}</a>
          ))}
        </nav>
      </header>
    </>
  )
}

export function Pointer() {
  const enabled = useMedia('(hover: hover) and (pointer: fine)')
  const motion = useMotion()
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = cursor.current
    if (!enabled || !motion || !dot) return
    let magnet: HTMLElement | null = null
    function reset() {
      magnet?.style.removeProperty('transform')
      magnet = null
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || document.querySelector('dialog[open]')) {
        leave()
        return
      }
      const target = event.target as HTMLElement
      dot!.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      dot!.classList.add('visible')
      dot!.classList.toggle('interactive', !!target.closest('button, a'))
      dot!.classList.toggle('view', !!target.closest('.case-button'))
      const next = target.closest<HTMLElement>('[data-magnetic]')
      if (magnet !== next) reset()
      if (!next) return
      magnet = next
      const rect = next.parentElement!.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12
      const y = (event.clientY - rect.top - rect.height / 2) * 0.2
      next.style.transform = `translate(${x}px, ${y}px)`
    }
    function leave() {
      reset()
      dot!.classList.remove('visible')
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerdown', leave)
    window.addEventListener('scroll', leave, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    return () => {
      reset()
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerdown', leave)
      window.removeEventListener('scroll', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
    }
  }, [enabled, motion])

  return enabled && motion ? <div ref={cursor} className="cursor" aria-hidden="true"><span>View</span></div> : null
}
