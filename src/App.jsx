import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <footer className="glass-panel text-center" style={{ margin: '2rem', padding: '1.5rem', borderRadius: '16px' }}>
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} Deep Monpara. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
