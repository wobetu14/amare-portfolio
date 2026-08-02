import { projects, clients } from '../data/portfolio'
import Reveal from './Reveal'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Projects & Experience</span>
          <h2 className="section__title">Selected engagements across Africa & beyond</h2>
          <p className="section__subtitle">
            A portfolio of research, evaluation, and advisory work delivered for leading development partners.
          </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <Reveal className="projects__card card" key={p.title} delay={(i % 3) * 90}>
              <div className="projects__top">
                <span className="projects__badge">{p.client}</span>
                <span className="projects__country">📍 {p.country}</span>
              </div>
              <h3 className="projects__title">{p.title}</h3>
              <div className="projects__meta">
                <span>🗓️ {p.duration}</span>
                <span>👤 {p.role}</span>
              </div>
              <ul className="projects__achievements">
                {p.achievements.map((a) => (
                  <li key={a}>✅ {a}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__clients">
          <span className="projects__clients-label">Organizations served</span>
          <div className="projects__logos">
            {clients.map((c) => (
              <span className="projects__logo" key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
