import { publications } from '../data/portfolio'
import Reveal from './Reveal'
import './Publications.css'

export default function Publications() {
  return (
    <section id="publications" className="section publications">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Publications</span>
          <h2 className="section__title">Peer-reviewed research & policy insight</h2>
          <p className="section__subtitle">
            Journal articles, working papers, technical reports, and policy briefs.
          </p>
        </Reveal>

        <div className="publications__list">
          {publications.map((pub, i) => (
            <Reveal className="publications__item card" key={pub.title} delay={(i % 2) * 90}>
              <div className="publications__head">
                <span className="publications__type">{pub.type}</span>
                <span className="publications__year">{pub.year}</span>
              </div>
              <h3 className="publications__title">{pub.title}</h3>
              <p className="publications__outlet">{pub.outlet}</p>
              <p className="publications__abstract">{pub.abstract}</p>
              <div className="publications__actions">
                <a href={pub.doi} target="_blank" rel="noreferrer" className="publications__doi">
                  🔗 DOI
                </a>
                <a href={pub.doi} target="_blank" rel="noreferrer" className="publications__download">
                  ⬇ Download
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
