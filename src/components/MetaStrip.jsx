import { person } from '../data/facts.js'

const items = [
  { label: 'Studying', value: person.program },
  { label: 'School', value: person.school },
  { label: 'Working with', value: 'Java / HTML / CSS' },
]

export default function MetaStrip() {
  return (
    <div className="meta">
      <dl className="container meta__grid">
        {items.map((i) => (
          <div key={i.label} className="meta__item">
            <dt>{i.label}</dt>
            <dd>{i.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
