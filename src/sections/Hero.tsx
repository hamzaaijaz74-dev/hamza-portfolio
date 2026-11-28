import { lazy, Suspense, useMemo } from 'react'
import { owner, whatsappLink } from '../data/content'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import { WhatsAppIcon } from '../components/WhatsAppFab'
import { scrollToId } from '../hooks/useLenis'

const Robot = lazy(() => import('../components/Robot'))

function can3D() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if ((navigator.hardwareConcurrency || 4) <= 2) return false
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function Hero({ ready }: { ready: boolean }) {
  const show3D = useMemo(can3D, [])

  return (
    <section id="top" className="hero">
      <div className="blob blob-a" data-parallax="-25" />
      <div className="blob blob-b" data-parallax="20" />

      <div className="hero-copy">
        <p className="eyebrow" data-hero-fade>
          <span className="pulse-dot" /> Open for new projects
        </p>
        <SplitText as="h1" mode="now" active={ready} className="hero-title" text="Automation systems that scale your business." />
        <p className="hero-sub" data-hero-fade>
          {owner.tagline} I'm <strong>{owner.name}</strong>, a {owner.title}.
        </p>
        <div className="hero-cta" data-hero-fade>
          <Magnetic>
            <a className="btn btn-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" data-cursor="Chat">
              <WhatsAppIcon size={20} /> Chat on WhatsApp
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-ghost" href="#work" data-cursor="View" onClick={(e) => { e.preventDefault(); scrollToId('work') }}>
              View my work
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="hero-3d" aria-hidden="true">
        {show3D ? (
          <Suspense fallback={<div className="orb" />}>
            <Robot />
          </Suspense>
        ) : (
          <div className="orb" />
        )}
      </div>

      <div className="scroll-hint" data-hero-fade>Scroll</div>
    </section>
  )
}
