import { useEffect, useState } from 'react'
import { navLinks, profile, profilePhoto } from '../data/portfolio'
import { whatsappCallHref } from '../utils/links'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={close}>
          <img className="nav__avatar" src={profilePhoto} alt={profile.name} width="42" height="42" />
          <span className="nav__brandtext">
            <span className="nav__name">{profile.displayName}</span>
            <span className="nav__status">
              <span className="nav__dot" /> online
            </span>
          </span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={close} className="nav__link">
              {link.label}
            </a>
          ))}
          <a
            href={whatsappCallHref}
            className="btn btn--primary nav__cta"
            target="_blank"
            rel="noreferrer"
            onClick={close}
          >
            📞 WhatsApp Now
          </a>
        </nav>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
