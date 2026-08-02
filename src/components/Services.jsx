import { services } from '../data/portfolio'
import { mailHref } from '../utils/links'
import Reveal from './Reveal'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Consultancy Services</span>
          <h2 className="section__title">Full-spectrum advisory across the agri-environment nexus</h2>
          <p className="section__subtitle">
            Evidence-based services spanning agriculture, nutrition, economics, climate, and the environment.
          </p>
        </Reveal>

        <div className="services__grid">
          {services.map((service, i) => (
            <Reveal className="services__card card" key={service.title} delay={(i % 4) * 80}>
              <span className="services__icon">{service.icon}</span>
              <h3 className="services__title">{service.title}</h3>
              <p className="services__summary">{service.summary}</p>
              <ul className="services__items">
                {service.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
              <a href={mailHref(`Inquiry: ${service.title}`)} className="services__link">
                Request this service →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
