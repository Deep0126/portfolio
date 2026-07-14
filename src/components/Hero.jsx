import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="section container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="animate-slide-up" style={{ maxWidth: '800px' }}>
        <p style={{ color: 'var(--accent-primary)', fontWeight: '600', letterSpacing: '2px', marginBottom: '1rem' }}>HELLO, WORLD!</p>
        <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
          I'm Deep Monpara.<br/>
          <span className="text-gradient">Full Stack MERN Developer.</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2.5rem', maxWidth: '600px' }}>
          Results-driven developer from Surat, Gujarat. I specialize in building scalable web applications, secure REST APIs, and responsive user interfaces using React.js, Node.js, Express.js, and MongoDB.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
