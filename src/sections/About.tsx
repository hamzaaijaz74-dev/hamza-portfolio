import { about } from '../data/content'
import SplitText from '../components/SplitText'

export default function About() {
  return (
    <section id="about" className="section">
      <p className="label" data-reveal>01 / About</p>
      <SplitText className="h2" text={about.heading} />
      <div className="about-grid">
        <div className="about-text">
          {about.body.map((p, i) => (
            <p key={i} data-reveal>{p}</p>
          ))}
        </div>
        <div className="about-cards">
          {about.points.map((p) => (
            <div className="glass card" key={p.title} data-reveal>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
