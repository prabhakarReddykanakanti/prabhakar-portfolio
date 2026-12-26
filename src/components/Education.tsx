import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { certifications, profiles } from '../data/profile'
import { useHeadings, useMotion } from '../motion'

const education = [
  {
    date: '2024–2028 (Expected)',
    institution: 'Marwadi University',
    location: 'Rajkot, Gujarat',
    degree: 'Bachelor of Technology in Computer Science Engineering',
    specialization: 'Specialization in Artificial Intelligence & Data Science',
    label: 'CGPA',
    grade: '9.02',
    scale: '10',
  },
  {
    date: '2022–2024',
    institution: 'Sri Chaitanya College of Education',
    location: 'Tirupati, Andhra Pradesh',
    degree: 'Board of Intermediate Education',
    grade: '925',
    scale: '1000',
    percentage: '92.5%',
  },
]

export function Education() {
  const section = useRef<HTMLElement>(null)
  const motion = useMotion()
  useHeadings(section)
  useGSAP(() => {
    if (!motion || !section.current) return
    gsap.from('.timeline', {
      '--draw': 0, ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 78%', end: 'bottom 65%', scrub: true },
    })
    section.current.querySelectorAll<HTMLElement>('.timeline li').forEach(item => {
      gsap.from(item.children, {
        x: -16, duration: 0.68, stagger: 0.055, ease: 'power3.out', immediateRender: false,
        scrollTrigger: { trigger: item, start: 'top 84%', once: true },
      })
    })
    gsap.from('.certificates li', {
      clipPath: 'inset(0 100% 0 0)', duration: 0.65, stagger: 0.09, ease: 'power2.out', immediateRender: false,
      scrollTrigger: { trigger: '.certificates', start: 'top 85%', once: true },
    })
  }, { scope: section, dependencies: [motion], revertOnUpdate: true })
  return (
    <section id="education" className="section education" ref={section} aria-labelledby="education-heading">
      <div className="wrap">
        <h2 className="display" id="education-heading" data-lines>Education &amp;<br />achievements<span className="accent">.</span></h2>
        <div className="education-layout">
          <ol className="timeline">
            {education.map(item => (
              <li key={item.institution}>
                <p className="date">{item.date}</p>
                <h3>{item.institution}</h3>
                <p className="location">{item.location}</p>
                <p>{item.degree}</p>
                {item.specialization && <p>{item.specialization}</p>}
                <strong>
                  {item.label && <span>{item.label} </span>}
                  {item.grade}<small>/{item.scale}</small>
                  {item.percentage && <span className="percentage"> — {item.percentage}</span>}
                </strong>
              </li>
            ))}
            <li>
              <p className="date">Problem solving</p>
              <h3>
                <a href={profiles[2].url} target="_blank" rel="noreferrer">
                  <span><b className="accent">100+</b> LeetCode Problems</span><ArrowUpRight />
                </a>
              </h3>
              <p>Solved more than 100 data structures and algorithms problems on LeetCode using C++.</p>
            </li>
            <li>
              <p className="date">CampusCash</p>
              <h3>End-to-End Product Development</h3>
              <p>Identified a gap in local cash accessibility and built CampusCash end to end, covering mobile development, backend APIs, database design, matching logic and automated testing.</p>
            </li>
          </ol>
          <div className="certificates">
            <h3>Certifications &amp; Credentials</h3>
            <ul>
              {certifications.map(item => {
                const title = (
                  <div>
                    <span>{item.name}</span>
                    <small>{item.issuer}</small>
                    {item.details && <small>{item.details}</small>}
                  </div>
                )
                return (
                  <li key={item.name}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer">{title}<ArrowUpRight size={20} /></a>
                    ) : title}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
