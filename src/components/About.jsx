import SectionHeader from './SectionHeader.jsx'
import { person } from '../data/facts.js'

const details = [
  { label: 'Education', value: `${person.program} student, ${person.school}` },
  { label: 'Role', value: person.role },
  { label: 'Tools used', value: 'Visual Studio Code, Firebase, Android Studio' },
  { label: 'Also', value: 'Controller for CET Growling Tigers (Valorant)' },
]

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader n="01" eyebrow="About" title="My learning journey" headingId="about-title" />
        <div className="about reveal">
          <div className="card about__story">
            <p>
              I’m a second-year BSIT student at {person.school} and a junior developer who enjoys
              learning how systems work. I build projects to keep improving my programming skills.
            </p>
            <p>
              So far that includes a Java inventory management system for my satin-rose business,
              and contributing to the frontend of CrossianCare, a School Clinic Management System
              our team built for the school.
            </p>
            <a className="textlink" href={person.github} target="_blank" rel="noreferrer noopener">
              github.com/azrael0ace <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <dl className="card about__facts">
            {details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
