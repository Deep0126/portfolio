import React from 'react';
import { ArrowRight, CheckCircle2, Download, Mail, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  const highlights = [
    'React.js & Tailwind CSS Responsive UIs',
    'Node.js, Express.js & JWT REST APIs',
    'MongoDB & MySQL Database Architecture',
    'Admin Dashboards, Portals & Bug Fixes',
  ];

  return (
    <section id="hero" className="section container hero-section">
      <div className="hero-grid">
        <div className="animate-slide-up">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.4rem 0.95rem',
              borderRadius: '999px',
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#86efac',
              fontSize: '0.85rem',
              fontWeight: '500',
              marginBottom: '1.5rem',
            }}
          >
            <span className="status-dot"></span>
            Available for Freelance &amp; Full-Stack Projects
          </div>

          <h1 className="hero-title">
            I&apos;m Deep Monpara.
            <br />
            <span className="text-gradient">Full Stack MERN Developer.</span>
          </h1>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.12rem',
              marginBottom: '2rem',
              maxWidth: '600px',
            }}
          >
            Full Stack Engineer from Surat, India helping startups and businesses build fast, scalable web
            applications, admin dashboards, and secure REST APIs using React.js, Node.js, Express.js, and MongoDB.
          </p>

          <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            <a href="#contact" className="btn btn-primary">
              Start a Project <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
            <a
              href="/Deep_Monpara_Resume.pdf"
              download="Deep_Monpara_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={18} /> Resume
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginRight: '0.25rem' }}>
              Connect:
            </span>
            <a
              href="https://github.com/Deep0126"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/in/deepmonpara26"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a href="mailto:deeppatel7422@gmail.com" className="icon-link" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="glass-panel animate-slide-up delay-1" style={{ padding: '1.75rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1rem',
              marginBottom: '1.25rem',
              borderBottom: '1px solid var(--border-glass)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Terminal size={18} style={{ color: 'var(--accent-primary)' }} />
              <span style={{ fontFamily: 'Outfit', fontWeight: '600', fontSize: '0.95rem' }}>
                developer.profile.json
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></span>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }}></span>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.25rem' }}>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '0.9rem',
              }}
            >
              <div className="text-gradient" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', fontWeight: '800', fontFamily: 'Outfit' }}>
                MERN
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>Core Full-Stack</div>
            </div>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '0.9rem',
              }}
            >
              <div className="text-gradient" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', fontWeight: '800', fontFamily: 'Outfit' }}>
                2+ Roles
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>Industry Experience</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {highlights.map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
