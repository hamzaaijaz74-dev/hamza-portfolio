import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { education, experience } from '../data/content'
import SplitText from '../components/SplitText'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tl-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="section" ref={root}>
      <p className="label" data-reveal>03 / Experience</p>
      <SplitText className="h2" text="Where I've been building." />

      <div className="timeline">
        <div className="tl-line"><div className="tl-fill" /></div>
        {experience.map((e) => (
          <article className="tl-item" key={e.company} data-reveal>
            <span className="tl-dot" />
            <div className="glass card">
              <div className="tl-top">
                <h3>{e.role}</h3>
                <span className="tl-period">{e.period}</span>
              </div>
              <p className="tl-company">{e.company} · {e.place}</p>
              <ul>
                {e.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="edu">
        {education.map((e) => (
          <div className="glass card" key={e.school} data-reveal>
            <p className="tl-period">{e.period}</p>
            <h3>{e.school}</h3>
            <p>{e.degree}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
