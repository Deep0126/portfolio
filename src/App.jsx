import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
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
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>

      <footer className="container" style={{ paddingBottom: '2rem' }}>
        <div className="glass-panel text-center" style={{ padding: '1.5rem', borderRadius: '16px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            © {new Date().getFullYear()} Deep Monpara — Full Stack MERN Developer. Built with React.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
