import SectionHeader from './SectionHeader.jsx'
import { esports } from '../data/facts.js'

const roleItems = [
  { label: 'Role', value: esports.role },
  { label: 'Team', value: esports.team },
  { label: 'Valorant IGN', value: esports.ign },
  { label: 'Favorite agent', value: esports.agent },
]

export default function Esports() {
  return (
    <section id="esports" className="section esports" aria-labelledby="esports-title">
      {/* Decorative Clove backdrop: transparent PNG-derived WebP, proportions preserved */}
      <img className="clove" src="/assets/esports/clove.webp" width="1400" height="1271" alt="" aria-hidden="true" loading="lazy" decoding="async" />

      <div className="container esports__body">
        <SectionHeader n="04" eyebrow="Esports" title="Competitive Valorant" headingId="esports-title" />

        <dl className="role-strip reveal">
          {roleItems.map((i) => (
            <div key={i.label}>
              <dt>{i.label}</dt>
              <dd>{i.value}</dd>
            </div>
          ))}
        </dl>

        <div className="esports__grid reveal">
          <article className="card trophy trophy--mvp">
            <figure className="trophy__poster">
              <img
                src="/assets/esports/crossblazers-cup-mvp.jpg"
                width="1200"
                height="1500"
                alt="Crossblazer's Cup MVP poster showing Ace in a Growling Tigers jersey beside Clove"
                loading="lazy"
              />
            </figure>
            <div className="trophy__copy">
              <p className="trophy__event">Crossblazers Cup 2026</p>
              <h3>Champions · Overall MVP</h3>
              <ul className="chips chips--sm">
                <li className="chip chip--accent">Overall MVP</li>
              </ul>
              <p>
                We won the tournament, and I was overall MVP while only playing Clove throughout the tournament.
              </p>
            </div>
          </article>

          <article className="card trophy trophy--dacs">
            <figure className="trophy__team">
              <img
                src="/assets/esports/dacs-team.jpg"
                width="1600"
                height="686"
                alt="Ace and his teammates posing with medals and Holy Cross of Davao College esports banners"
                loading="lazy"
              />
              <figcaption>With my teammates</figcaption>
            </figure>
            <div className="trophy__copy">
              <p className="trophy__event">DACS Season 63 · Valorant</p>
              <h3>Champions</h3>
              <p>A championship title in the DACS Season 63 Valorant competition.</p>
            </div>
          </article>        </div>
      </div>
    </section>
  )
}
