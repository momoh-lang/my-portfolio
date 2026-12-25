import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Tech from './components/Tech.jsx'
import Contact from './components/Contact.jsx'
import SpaceBand from './components/SpaceBand.jsx'
import Cursor from './components/Cursor.jsx'
import Loader from './components/Loader.jsx'
import Ambient from './components/Ambient.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'
import { useEffect } from 'react'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  useScrollReveal()

  // Deep links: sections mount after the browser's first scroll attempt.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash.length < 2) return
    const target = document.querySelector(hash)
    if (target) requestAnimationFrame(() => target.scrollIntoView())
  }, [])

  return (
    <>
      <Loader onDone={() => setIntroDone(true)} />
      <Ambient />
      <Cursor />
      <a className="skip-link" href="#work">Skip to selected work</a>
      <Nav />
      <main>
        <Hero introDone={introDone} />
        <Work />
        <SpaceBand />
        <About />
        <Services />
        <Tech />
        <Contact />
      </main>
    </>
  )
}
