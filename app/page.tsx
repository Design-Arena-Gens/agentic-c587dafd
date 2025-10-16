'use client'

import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Features from './components/Features'
import Lessons from './components/Lessons'
import Vocabulary from './components/Vocabulary'
import Progress from './components/Progress'
import Community from './components/Community'
import Footer from './components/Footer'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main id="main-content">
        {activeSection === 'home' && (
          <>
            <Hero setActiveSection={setActiveSection} />
            <Features />
          </>
        )}
        {activeSection === 'lessons' && <Lessons />}
        {activeSection === 'vocabulary' && <Vocabulary />}
        {activeSection === 'progress' && <Progress />}
        {activeSection === 'community' && <Community />}
      </main>
      <Footer />
    </>
  )
}
