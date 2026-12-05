import SectionHeader from './SectionHeader.jsx'
import { skills } from '../data/facts.js'

function Group({ title, items }) {
  return (
    <div className="card skills__group">
      <h3>{title}</h3>
      <ul className="chips">
        {items.map((s) => (
          <li key={s} className="chip">{s}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader n="02" eyebrow="Skills" title="Languages and tools" headingId="skills-title" />
        <div className="skills reveal">
          <Group title="Languages" items={skills.languages} />
          <Group title="Tools" items={skills.tools} />
        </div>
      </div>
    </section>
  )
}
