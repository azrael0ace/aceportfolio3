import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import MetaStrip from './components/MetaStrip.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Esports from './components/Esports.jsx'
import Interests from './components/Interests.jsx'
import Contact from './components/Contact.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <MetaStrip />
        <About />
        <Skills />
        <Projects />
        <Esports />
        <Interests />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 Ezekiel Jhon Napalit</span>
          <span className="footer__muted">[END] // Resume coming soon</span>
        </div>
      </footer>
    </>
  )
}
