import { clients, testimonials } from '../data/content'
import SplitText from '../components/SplitText'

export default function Testimonials() {
  const row = [...clients, ...clients]
  return (
    <section id="testimonials" className="section">
      <p className="label" data-reveal>07 / Client love</p>
      <SplitText className="h2" text="Trusted by businesses worldwide." />

      <div className="logos" aria-label="Client logos">
        <div className="logos-track">
          {row.map((c, i) => (
            <img
              key={i}
              src={c.src}
              alt={i < clients.length ? c.name : ''}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
            />
          ))}
        </div>
      </div>

      <div className="t-grid">
        {testimonials.map((t) => (
          <figure className="glass card testimonial" key={t.who} data-reveal>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>{t.who} · 5.0 on Fiverr</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
