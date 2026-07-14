import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section container">
      <h2 className="section-title text-gradient">Get In Touch</h2>
      <div className="glass-panel animate-slide-up delay-1" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '3rem 2rem' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          I'm currently looking for new opportunities as a Full Stack Developer. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
          <a href="mailto:deeppatel7422@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.2rem', color: 'var(--text-primary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
            <Mail className="text-gradient" size={24} /> deeppatel7422@gmail.com
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.2rem' }}>
            <Phone className="text-gradient" size={24} /> +91 7698755674
          </div>
          <a href="https://linkedin.com/in/deepmonpara26" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.2rem', color: 'var(--text-primary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
            <FaLinkedin className="text-gradient" size={24} /> linkedin.com/in/deepmonpara26
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.2rem' }}>
            <MapPin className="text-gradient" size={24} /> Surat, Gujarat, India
          </div>
        </div>
        
        <a href="mailto:deeppatel7422@gmail.com" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
          Say Hello
        </a>
      </div>
    </section>
  );
};

export default Contact;
