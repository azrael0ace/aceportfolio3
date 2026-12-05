import SectionHeader from './SectionHeader.jsx'
import { techInterests, alsoInterests, bouquetNote } from '../data/facts.js'

export default function Interests() {
  const { pc, gaming } = techInterests
  return (
    <section id="interests" className="section" aria-labelledby="interests-title">
      <div className="container">
        <SectionHeader n="05" eyebrow="Interests" title="Tech first, outside the code" headingId="interests-title" />

        <div className="tech-grid reveal">
          <article className="card tech tech--pc">
            <div className="tech__img">
              <img src={pc.img.src} width={pc.img.w} height={pc.img.h} alt={pc.img.alt} loading="lazy" style={{ objectPosition: pc.img.pos }} />
            </div>
            <div className="tech__copy">
              <p className="tech__label">Hardware</p>
              <h3>{pc.title}</h3>
              <p>{pc.text}</p>
            </div>
          </article>

          <article className="card tech tech--gaming">
            <div className="tech__copy">
              <p className="tech__label">Gaming</p>
              <h3>{gaming.title}</h3>
              <p>{gaming.text}</p>
            </div>
            <ul className="chips chips--sm" aria-label="Games I play">
              {gaming.games.map((g, i) => (
                <li key={g} className={`chip${i === 0 ? ' chip--accent' : ''}`}>{g}</li>
              ))}
            </ul>
            <a className="textlink" href="#esports">See my esports record <span aria-hidden="true">→</span></a>
          </article>
        </div>

        <div className="also reveal">
          <p className="also__label">Away from the screen</p>
          <ul className="also__list">
            {alsoInterests.map((i) => (
              <li key={i.id} className="also__item">
                {i.thumb && <img src={i.thumb} width="40" height="40" alt={i.alt} loading="lazy" />}
                <span>
                  {i.title}
                  {i.sub && <small>{i.sub}</small>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="sidenote reveal">
          <img src={bouquetNote.thumb} width="48" height="48" alt={bouquetNote.alt} loading="lazy" />
          <span>
            Side note: I sometimes sell satin bouquets. It’s a small creative hobby, separate from the
            Eternal Rose Satin software.
          </span>
        </p>
      </div>
    </section>
  )
}
