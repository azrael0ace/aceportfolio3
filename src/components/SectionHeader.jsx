export default function SectionHeader({ n, eyebrow, title, headingId }) {
  // The eyebrow is a decorative HUD label; the h2 carries the real name for assistive tech.
  return (
    <header className="section-head">
      <p className="eyebrow" aria-hidden="true">
        {n && <b>{n}</b>}
        <span>// {eyebrow}.EXE</span>
      </p>
      <h2 id={headingId}>{title}</h2>
    </header>
  )
}
