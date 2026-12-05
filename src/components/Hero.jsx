import { person } from '../data/facts.js'

function AgentCard() {
  return (
    <figure className="agent reveal" style={{ transitionDelay: '120ms' }}>
      <span className="agent__glow" aria-hidden="true" />
      {/* Decorative Clove cut-out, sits behind and beside the photo at reduced opacity */}
      <img className="agent__clove" src="/assets/esports/clove.webp" width="1400" height="1271" alt="" aria-hidden="true" decoding="async" />

      <div className="agent__frame">
        <div className="agent__photo">
          <img
            src="/assets/profile/primaryprofilepic.jpg"
            width="1800"
            height="1350"
            alt="Ace wearing glasses and a black tank top, seated in front of his PC setup"
            fetchPriority="high"
          />
          <span className="agent__label">Player card</span>
        </div>
      </div>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true" />

      {/* VCT-style frame: white crop marks, corner labels and barcode strips */}
      <div className="hero__frame" aria-hidden="true">
        <i className="crop crop--tl" /><i className="crop crop--tr" />
        <i className="crop crop--bl" /><i className="crop crop--br" />
        <span className="hero__corner hero__corner--tl">Portfolio / 2026</span>
        <span className="hero__corner hero__corner--tr">BSIT / HCDC</span>
        <span className="hero__corner hero__corner--bl">Code ---&gt; Compete</span>
        <span className="hero__corner hero__corner--br">Scroll / Down</span>
        <i className="barcode barcode--top" /><i className="barcode barcode--bottom" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hud" aria-hidden="true">
            <span style={{ '--i': 0 }}>01 // ACE.EXE</span>
            <span style={{ '--i': 1 }}>02 // PORTFOLIO.EXE</span>
            <span style={{ '--i': 2 }}>[RUN] <em className="hud__caret" /></span>
          </p>
          <p className="tag">{person.role}</p>
          <h1 className="hero__name">
            <span>{person.firstLine}</span>
            <span className="hot">{person.secondLine}</span>
          </h1>
          <p className="hero__intro">{person.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">View projects</a>
            <a className="btn btn--ghost" href="#about">About me</a>
          </div>
          <p className="hero__resume" aria-label="Resume status">Resume coming soon</p>
        </div>
        <AgentCard />
      </div>
    </section>
  )
}
