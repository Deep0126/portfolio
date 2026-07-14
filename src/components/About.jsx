import React from 'react';

const About = () => {
  return (
    <section id="about" className="section container">
      <h2 className="section-title text-gradient">About Me</h2>
      <div className="glass-panel animate-slide-up delay-1" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 400px' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Passionate about building modern web apps.</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            I am a Full Stack MERN Developer with hands-on experience in building modern, responsive, and scalable web applications. Based in Surat, Gujarat, I am currently pursuing my B.Tech in IT at Vidhyadeep University.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            During my industry training and personal projects, I have developed a strong foundation in designing user interfaces, developing secure RESTful APIs, implementing JWT authentication, and managing databases efficiently.
          </p>
        </div>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          {/* Abstract aesthetic element instead of profile pic if missing */}
          <div style={{ 
            width: '250px', 
            height: '250px', 
            background: 'var(--gradient-bg)', 
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', 
            animation: 'float 6s ease-in-out infinite',
            border: '2px solid var(--accent-primary)',
            boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)'
          }}></div>
        </div>
      </div>
    </section>
  );
};

export default About;
