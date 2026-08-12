import { contact, practiceAreas, navLinks, profile } from '../data/portfolio'
import { mailHref, whatsappHref, whatsappCallHref } from '../utils/links'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <span className="footer__logo">AH</span>
          <h4>{profile.name}</h4>
          <p>{profile.positioning}</p>
          <div className="footer__socials">
            <a href={whatsappCallHref} target="_blank" rel="noreferrer" aria-label="Call via WhatsApp">📞</a>
            <a href={mailHref()} aria-label="Email">✉️</a>
            <a href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div className="footer__col">
          <h5>Practice Areas</h5>
          <ul>
            {practiceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h5>Explore</h5>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h5>Get in touch</h5>
          <ul className="footer__contact">
            <li><a href={mailHref()}>{contact.email}</a></li>
            <li><a href={whatsappCallHref} target="_blank" rel="noreferrer">{contact.phoneDisplay}</a></li>
            <li>{contact.location}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {year} {profile.name}. All rights reserved.</span>
          <span>Amare Consulting</span>
        </div>
      </div>
    </footer>
  )
}
