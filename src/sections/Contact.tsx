import { FormEvent, useRef, useState } from 'react'
import gsap from 'gsap'
import { owner, whatsappLink, WEB3FORMS_KEY } from '../data/content'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import { WhatsAppIcon } from '../components/WhatsAppFab'

type Status = 'idle' | 'sending' | 'success' | 'error'
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const msg = useRef<HTMLDivElement>(null)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const v = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      subject: String(fd.get('subject') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    }

    const err: Record<string, string> = {}
    if (!v.name) err.name = 'Please enter your name'
    if (!emailRe.test(v.email)) err.email = 'Please enter a valid email'
    if (!v.subject) err.subject = 'Please add a subject'
    if (v.message.length < 10) err.message = 'Message should be at least 10 characters'
    setErrors(err)
    if (Object.keys(err).length) return

    // honeypot: bots fill this hidden field, humans never see it
    if (fd.get('botcheck')) { setStatus('success'); form.reset(); return }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Portfolio Website',
          subject: `Portfolio: ${v.subject}`,
          name: v.name,
          email: v.email,
          message: v.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
    requestAnimationFrame(() => {
      if (msg.current) gsap.fromTo(msg.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
    })
  }

  return (
    <section id="contact" className="section contact">
      <p className="label" data-reveal>08 / Contact</p>
      <SplitText className="h2 big" text="Let's build something that runs itself." />

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <p>
            Have a CRM, funnel or automation project in mind? Message me on WhatsApp for the fastest reply, or send the form and it lands straight in my inbox.
          </p>
          <Magnetic>
            <a className="btn btn-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" data-cursor="Chat">
              <WhatsAppIcon size={20} /> Chat on WhatsApp
            </a>
          </Magnetic>
          <ul className="contact-links">
            <li><a href={`mailto:${owner.email}`} data-cursor="Mail">{owner.email}</a></li>
            <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer" data-cursor="Chat">{owner.whatsappDisplay}</a></li>
            <li><a href={owner.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="Open">LinkedIn</a></li>
            <li><span>{owner.location}</span></li>
          </ul>
        </div>

        <form className="glass form" onSubmit={submit} noValidate data-reveal>
          <label>
            <span>Name</span>
            <input name="name" type="text" autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} />
            {errors.name && <em>{errors.name}</em>}
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} />
            {errors.email && <em>{errors.email}</em>}
          </label>
          <label>
            <span>Subject</span>
            <input name="subject" type="text" placeholder="What is this about?" aria-invalid={!!errors.subject} />
            {errors.subject && <em>{errors.subject}</em>}
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows={5} placeholder="Tell me about your project" aria-invalid={!!errors.message} />
            {errors.message && <em>{errors.message}</em>}
          </label>

          {/* honeypot anti-spam field */}
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

          <button className="btn" type="submit" disabled={status === 'sending'} data-cursor="Send">
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>

          <div ref={msg} aria-live="polite">
            {status === 'success' && <p className="form-msg ok">Thanks! Your message is on its way. I'll reply soon.</p>}
            {status === 'error' && (
              <p className="form-msg bad">Something went wrong. Please try again or message me on WhatsApp.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
