import { owner, whatsappLink } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {owner.name}. Built with React, GSAP and Three.js.</p>
      <div>
        <a href={`mailto:${owner.email}`}>Email</a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href={owner.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}
