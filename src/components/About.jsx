import React from 'react';
import { Code2, Clock, ShieldCheck, Globe } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={20} style={{ color: 'var(--accent-primary)' }} />,
      title: 'Clean, Production Code',
      detail: 'Modular React components, REST APIs, and maintainable Git workflows.',
    },
    {
      icon: <ShieldCheck size={20} style={{ color: 'var(--accent-secondary)' }} />,
      title: 'Security First',
      detail: 'JWT authentication, role-based access control, and validated endpoints.',
    },
    {
      icon: <Clock size={20} style={{ color: 'var(--accent-tertiary)' }} />,
      title: 'Reliable Delivery',
      detail: 'Clear progress updates, responsive UI testing, and on-time milestones.',
    },
    {
      icon: <Globe size={20} style={{ color: 'var(--accent-primary)' }} />,
      title: 'Remote & Flexible',
      detail: 'Based in Surat, India — collaborating smoothly across global timezones.',
    },
  ];

  return (
    <section id="about" className="section container">
      <h2 className="section-title text-gradient">About Me</h2>
      <div
        className="glass-panel animate-slide-up delay-1"
        style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}
      >
        <div style={{ flex: '1 1 420px' }}>
          <h3 style={{ fontSize: '1.85rem', marginBottom: '1rem', lineHeight: '1.25' }}>
            Turning ideas into reliable, scalable web applications.
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            I am a Full Stack MERN Developer with hands-on industry experience building modern, responsive web
            applications. Based in Surat, Gujarat, I am currently pursuing my B.Tech in Information Technology at
            Vidhyadeep University alongside full-stack software engineering work.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            From intuitive React + Tailwind user interfaces to secure Node.js/Express REST APIs, JWT authentication,
            and MongoDB/MySQL databases, I focus on building software that solves real business problems cleanly.
          </p>
        </div>

        <div
          style={{
            flex: '1 1 340px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
          }}
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '1.1rem',
              }}
            >
              <div style={{ marginBottom: '0.6rem' }}>{item.icon}</div>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>{item.title}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: '1.45' }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
