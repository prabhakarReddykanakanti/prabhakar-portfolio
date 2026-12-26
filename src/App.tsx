import { useCallback, useState } from 'react'
import { MotionContext, useMedia, useNavigation } from './motion'
import { Intro, Navigation, Pointer } from './components/Navigation'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Toolkit } from './components/Toolkit'
import { Education } from './components/Education'
import { Contact } from './components/Contact'

const introKey = 'pkr-intro-seen'

function shouldPlayIntro() {
  if (location.hash || window.scrollY > 0) return false
  try {
    return !sessionStorage.getItem(introKey)
  } catch {
    return false
  }
}

function App() {
  const motion = useMedia('(prefers-reduced-motion: no-preference)')
  const [intro, setIntro] = useState(() => motion && shouldPlayIntro())
  const [reveal, setReveal] = useState(!intro)
  const start = useCallback(() => setReveal(true), [])
  const finish = useCallback(() => {
    setReveal(true)
    setIntro(false)
    try {
      sessionStorage.setItem(introKey, 'true')
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [])
  useNavigation(motion)

  return (
    <MotionContext.Provider value={motion}>
      {intro && motion && <Intro start={start} finish={finish} />}
      <Navigation />
      <main>
        <Hero show={reveal || !motion} />
        <About />
        <Work />
        <Toolkit />
        <Education />
      </main>
      <Contact />
      <Pointer />
    </MotionContext.Provider>
  )
}

export default App
