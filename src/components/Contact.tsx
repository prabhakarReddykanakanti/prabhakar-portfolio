import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { email, profiles, resume, resumeName } from '../data/profile'
import { useHeadings, useLight } from '../motion'

const year = new Date().getFullYear()

export function Contact() {
  const section = useRef<HTMLElement>(null)
  const [feedback, setFeedback] = useState('')
  const timer = useRef<number>(0)
  useHeadings(section)
  useLight(section, '.contact-light')
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Email copied')
    } catch {
      const selection = window.getSelection()
      const address = section.current?.querySelector('.email')
      if (address) selection?.selectAllChildren(address)
      setFeedback('Select and copy')
    }
    timer.current = window.setTimeout(() => setFeedback(''), 2600)
  }

  return (
    <footer id="contact" className="contact section" ref={section} tabIndex={-1} aria-labelledby="contact-heading">
      <div className="contact-light" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading" data-lines>Let’s build<br />what’s next<span className="accent">.</span></h2>
        <p className="prose contact-message">Interested in building software, exploring AI-powered applications or discussing engineering opportunities? Let’s connect.</p>
        <div className="contact-actions flex flex-wrap items-center">
          <a className="email" href={`mailto:${email}`}>{email}<ArrowUpRight /></a>
          <button className="copy" onClick={copyEmail} aria-label="Copy email address" data-copied={feedback === 'Email copied'}>
            {feedback === 'Email copied' ? <Check /> : <Copy />}
            <span role="status">{feedback}</span>
          </button>
        </div>
        <div className="footer-links flex flex-wrap items-center">
          {profiles.map(profile => (
            <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
              <span data-magnetic>{profile.name}<ArrowUpRight /></span>
            </a>
          ))}
          <a href={resume} download={resumeName}>Download Resume <Download /></a>
        </div>
        <div className="footer-bottom flex items-center justify-between">
          <p>© {year} Kanakanti Prabhakar Reddy</p>
          <a href="#home" className="back-top">Back to top <ArrowUp /></a>
        </div>
      </div>
    </footer>
  )
}
