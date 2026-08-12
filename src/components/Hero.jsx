import { profile, contact, profilePhoto } from '../data/portfolio'
import { gmailHref, whatsappHref } from '../utils/links'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__wallpaper" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">
            <span className="hero__dot" /> {contact.availability}
          </span>

          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__subtitle">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__cta">
            <a
              href={gmailHref('Request for Consultancy Services')}
              className="btn btn--primary"
              target="_blank"
              rel="noreferrer"
            >
              ✉️ Send Email
            </a>
            <span className="btn btn--outline hero__call">
              📞 {contact.phoneDisplay}
            </span>
          </div>

          <div className="hero__stats">
            {profile.stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp-style chat card — reinforces the design language */}
        <aside className="hero__chat" aria-hidden="true">
          <div className="chat__bar">
            <img className="chat__avatar" src={profilePhoto} alt={profile.shortName} width="40" height="40" />
            <div className="chat__meta">
              <strong>{profile.displayName}</strong>
              <span>typing…</span>
            </div>
            <span className="chat__icons">📹 📞</span>
          </div>
          <div className="chat__body">
            <div className="bubble bubble--in">
              Hi Dr. Amare, we need support with an impact evaluation. 🌍
            </div>
            <div className="bubble bubble--out">
              Happy to help — I lead MERL & agricultural economics work. <span className="bubble__time">09:41 ✓✓</span>
            </div>
            <div className="bubble bubble--in">
              Can we schedule a consultation this week?
            </div>
            <div className="bubble bubble--out">
              Absolutely. Tap “Send Email” and we’ll set it up. <span className="bubble__time">09:42 ✓✓</span>
            </div>
          </div>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="chat__input">
            <span>Message {profile.shortName}…</span>
            <span className="chat__send">➤</span>
          </a>
        </aside>
      </div>
    </section>
  )
}
