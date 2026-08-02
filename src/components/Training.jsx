import { training } from '../data/portfolio'
import { mailHref } from '../utils/links'
import Reveal from './Reveal'
import './Training.css'

export default function Training() {
  return (
    <section id="training" className="section training">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Training & Courses</span>
          <h2 className="section__title">Building research & analytical capacity</h2>
          <p className="section__subtitle">
            Hands-on professional training for individuals, teams, and institutions.
          </p>
        </Reveal>

        <div className="training__grid">
          {training.map((course, i) => (
            <Reveal className="training__card card" key={course.name} delay={(i % 5) * 60}>
              <span className="training__icon">{course.icon}</span>
              <span className="training__name">{course.name}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="training__cta">
          <p>Interested in a tailored training program for your team?</p>
          <a href={mailHref('Training Program Inquiry')} className="btn btn--primary">
            💬 Book a training session
          </a>
        </Reveal>
      </div>
    </section>
  )
}
