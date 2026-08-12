import { about, profile, profilePhoto } from '../data/portfolio'
import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">About Me</span>
          <h2 className="section__title">Research depth meets real-world delivery</h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__bio">
            {about.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <h3 className="about__subhead">Areas of Expertise</h3>
            <div className="about__tags">
              {about.expertise.map((item, i) => (
                <Reveal as="span" className="about__tag" key={item} delay={i * 60}>
                  {item}
                </Reveal>
              ))}
            </div>

            <h3 className="about__subhead">Trusted by</h3>
            <div className="about__partners">
              {about.partners.map((p) => (
                <span className="about__partner" key={p}>{p}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="about__side" delay={120}>
            <div className="about__card card">
              <img className="about__avatar" src={profilePhoto} alt={profile.name} width="96" height="96" />
              <h4>{profile.displayName}</h4>
              <p className="about__role">Assistant Professor & Senior International Consultant</p>

              <h5>Qualifications</h5>
              <ul className="about__list">
                {about.qualifications.map((q) => (
                  <li key={q}>🎓 {q}</li>
                ))}
              </ul>

              <h5>Professional Memberships</h5>
              <ul className="about__list">
                {about.memberships.map((m) => (
                  <li key={m}>🏛️ {m}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
