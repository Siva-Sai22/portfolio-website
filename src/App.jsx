import React from 'react'
import Hero from './components/Hero'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Achievements from './components/Achievements'

function App() {
  return (
    <div className="min-h-screen bg-neo-white p-4 md:p-8 lg:p-16 font-sans selection:bg-neo-yellow selection:text-black">
      <div className="max-w-4xl mx-auto">
        <Hero />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />

        <footer className="mt-20 text-center pb-10 border-t-4 border-black pt-10">
          <p className="font-mono font-bold mb-6 text-2xl">Ready to collaborate?</p>
          <a
            href="mailto:sivasaikollakota@gmail.com"
            className="neo-btn inline-block text-xl px-8 py-4 bg-neo-black text-white hover:bg-neo-yellow hover:text-black"
          >
            Get In Touch
          </a>
          <p className="mt-8 text-sm font-mono text-gray-500">
            © 2025 Kollakota Siva Sai. Built with Neo-Brutalism.
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
