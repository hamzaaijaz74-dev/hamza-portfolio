import { services } from '../data/content'
import SplitText from '../components/SplitText'
import FlowDiagram from '../components/FlowDiagram'

export default function Services() {
  return (
    <section id="services" className="section">
      <p className="label" data-reveal>06 / Services</p>
      <SplitText className="h2" text="What I can build for you." />
      <div className="services-layout">
        <div className="service-grid">
          {services.map((s, i) => (
            <div className="glass card service" key={s.title} data-reveal>
              <span className="case-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="flow-wrap glass" data-reveal>
          <p className="label">How automations flow</p>
          <FlowDiagram />
        </div>
      </div>
    </section>
  )
}
