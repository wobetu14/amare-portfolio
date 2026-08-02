import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { telHref } from '../utils/links'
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
          <span className="nav__avatar" aria-hidden="true">AH</span>
          <span className="nav__brandtext">
            <span className="nav__name">{profile.shortName}</span>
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
          <a href={telHref} className="btn btn--primary nav__cta" onClick={close}>
            📞 Call now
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
