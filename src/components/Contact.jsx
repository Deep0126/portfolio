import React, { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    projectType: 'Full-Stack MERN Web App',
    details: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('deeppatel7422@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Freelance Inquiry: ${formState.projectType}${formState.name ? ` - ${formState.name}` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Deep,\n\nName: ${formState.name || 'Not specified'}\nProject Type: ${formState.projectType}\n\nProject Details:\n${formState.details || 'I would like to discuss a freelance project.'}\n`
    );
    window.location.href = `mailto:deeppatel7422@gmail.com?subject=${subject}&body=${body}`;
  };

  const whatsappText = encodeURIComponent(
    `Hi Deep, I saw your portfolio and would like to discuss a ${formState.projectType} project.`
  );

  return (
    <section id="contact" className="section container">
      <h2 className="section-title text-gradient">Start a Freelance Project</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '980px',
          margin: '0 auto',
        }}
      >
        <div className="glass-panel animate-slide-up delay-1" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Let&apos;s Build Together</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', fontSize: '0.96rem' }}>
            Available for freelance websites, MERN web applications, REST API development, and React/Node bug fixes.
            Share your requirements and I will get back within a few hours.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginBottom: '1.75rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <a
                href="mailto:deeppatel7422@gmail.com"
                className="nav-link"
                style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-primary)' }}
              >
                <Mail className="text-gradient" size={20} />
                <span style={{ wordBreak: 'break-word' }}>deeppatel7422@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="icon-link"
                aria-label="Copy email address"
                title="Copy email"
                style={{ width: '32px', height: '32px', flexShrink: 0 }}
              >
                {copied ? <Check size={15} color="#22c55e" /> : <Copy size={15} />}
              </button>
            </div>

            <a
              href="tel:+917698755674"
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-primary)' }}
            >
              <Phone className="text-gradient" size={20} /> +91 7698755674
            </a>

            <a
              href="https://linkedin.com/in/deepmonpara26"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-primary)' }}
            >
              <FaLinkedin className="text-gradient" size={20} /> linkedin.com/in/deepmonpara26
            </a>

            <a
              href="https://github.com/Deep0126"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-primary)' }}
            >
              <FaGithub className="text-gradient" size={20} /> github.com/Deep0126
            </a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-secondary)' }}>
              <MapPin className="text-gradient" size={20} /> Surat, Gujarat, India (Remote Worldwide)
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href={`https://wa.me/917698755674?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ flex: 1 }}
            >
              <FaWhatsapp size={18} color="#22c55e" /> WhatsApp
            </a>
            <a
              href="/Deep_Monpara_Resume.pdf"
              download="Deep_Monpara_Resume.pdf"
              className="btn btn-secondary"
              style={{ flex: 1 }}
            >
              <Download size={17} /> Resume PDF
            </a>
          </div>
        </div>

        <form
          onSubmit={handleEmailSubmit}
          className="glass-panel animate-slide-up delay-2"
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>Quick Project Brief</h3>

          <div>
            <label
              htmlFor="contact-name"
              style={{ display: 'block', fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="e.g. Rahul Sharma"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
          </div>

          <div>
            <label
              htmlFor="project-type"
              style={{ display: 'block', fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}
            >
              What do you need built?
            </label>
            <select
              id="project-type"
              className="form-input"
              value={formState.projectType}
              onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
              style={{ backgroundColor: '#161622' }}
            >
              <option value="Full-Stack MERN Web App">Full-Stack MERN Web App</option>
              <option value="Business Website / Landing Page">Business Website / Landing Page</option>
              <option value="Admin Dashboard & REST API">Admin Dashboard &amp; REST API</option>
              <option value="React / Node / PHP Bug Fix">React / Node / PHP Bug Fix</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label
              htmlFor="project-details"
              style={{ display: 'block', fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}
            >
              Project Summary &amp; Timeline
            </label>
            <textarea
              id="project-details"
              rows={4}
              className="form-input"
              placeholder="Briefly describe your pages, features, or deadline..."
              value={formState.details}
              onChange={(e) => setFormState({ ...formState, details: e.target.value })}
              style={{ resize: 'vertical' }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
            <Send size={17} /> Send Inquiry via Email
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
