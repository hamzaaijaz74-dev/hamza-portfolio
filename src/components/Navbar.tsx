import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { owner } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import Magnetic from './Magnetic'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['services', 'Services'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const nav = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const hide = y > last && y > 120
      gsap.to(nav.current, { yPercent: hide ? -110 : 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto' })
      nav.current?.classList.toggle('solid', y > 40)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // fullscreen mobile menu
  useEffect(() => {
    gsap.to(menu.current, {
      clipPath: open ? 'circle(150% at 90% 5%)' : 'circle(0% at 90% 5%)',
      duration: 0.7,
      ease: 'power4.inOut',
    })
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 400 : 0)
  }

  return (
    <>
      <header ref={nav} className="nav">
        <button className="logo" data-cursor="Top" onClick={() => go('top')}>
          Hamza<span>.</span>
        </button>
        <nav className="nav-links" aria-label="Primary">
          {links.map(([id, l]) => (
            <button key={id} onClick={() => go(id)}>{l}</button>
          ))}
        </nav>
        <Magnetic>
          <a className="btn btn-sm" href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }} data-cursor="Talk">
            Let's talk
          </a>
        </Magnetic>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </header>

      <div ref={menu} className="mobile-menu" aria-hidden={!open}>
        {links.map(([id, l]) => (
          <button key={id} onClick={() => go(id)}>{l}</button>
        ))}
        <p>{owner.email}</p>
      </div>
    </>
  )
}
