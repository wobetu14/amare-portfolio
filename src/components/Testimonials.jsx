import { testimonials } from '../data/portfolio'
import Reveal from './Reveal'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="testimonials__wallpaper" aria-hidden="true" />
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Testimonials</span>
          <h2 className="section__title">What clients & partners say</h2>
        </Reveal>

        <div className="testimonials__chat">
          {testimonials.map((t, i) => (
            <Reveal className="testimonials__row" key={t.author} delay={i * 120}>
              <div className="testimonials__bubble">
                <p className="testimonials__quote">“{t.quote}”</p>
                <div className="testimonials__author">
                  <strong>{t.author}</strong>
                  <span>{t.org}</span>
                </div>
                <span className="testimonials__time">✓✓</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
