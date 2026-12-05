import SectionHeader from './SectionHeader.jsx'
import { contact } from '../data/facts.js'

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader n="06" eyebrow="Contact" title="Let’s connect" headingId="contact-title" />
        <p className="contact__lead reveal">
          Feel free to reach out about projects, learning, or a game of Valorant.
        </p>
        <ul className="contact reveal">
          {contact.map((c) => (
            <li key={c.id}>
              <a
                className="contact__link"
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                <span className="contact__label">{c.label}</span>
                <span className="contact__value">{c.value}</span>
                <span className="contact__arrow" aria-hidden="true">{c.external ? '↗' : '→'}</span>
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
          <li>
            <div className="contact__link contact__link--off" role="note">
              <span className="contact__label">Resume</span>
              <span className="contact__value">Coming soon</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
