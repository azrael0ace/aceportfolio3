import { useState } from 'react'
import SectionHeader from './SectionHeader.jsx'
import Lightbox from './Lightbox.jsx'
import { projects } from '../data/facts.js'

function ProjectCard({ project, onOpen }) {
  const [main, ...rest] = project.images
  return (
    <article className="card project">
      <div className="project__copy">
        <p className="project__kind">{project.kind}</p>
        <h3>{project.title}</h3>
        <p className="project__summary">{project.summary}</p>
        <ul className="project__points">
          {project.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <ul className="chips chips--sm" aria-label={`${project.title} details`}>
          {project.tags.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
      </div>

      <div className="project__media">
        {[main, ...rest].map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={`shot${i > 0 ? ' shot--secondary' : ''}`}
            onClick={() => onOpen(project.id, i)}
            aria-label={`Enlarge: ${img.caption}`}
          >
            <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" />
            <span className="shot__label">{img.caption}<span aria-hidden="true"> ↗</span></span>
          </button>
        ))}
      </div>
    </article>
  )
}

export default function Projects() {
  const [view, setView] = useState({ id: null, index: null })
  const current = projects.find((p) => p.id === view.id)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader n="03" eyebrow="Projects" title="Selected projects" headingId="projects-title" />
        <div className="projects reveal">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={(id, index) => setView({ id, index })} />
          ))}
        </div>
      </div>
      <Lightbox
        images={current ? current.images : []}
        index={current ? view.index : null}
        onClose={() => setView({ id: null, index: null })}
        onIndex={(index) => setView((v) => ({ ...v, index }))}
      />
    </section>
  )
}
