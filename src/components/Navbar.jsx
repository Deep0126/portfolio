import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ['About', 'Services', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav style={navStyle}>
      <div
        className="container"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}
      >
        <a href="#hero" style={logoStyle}>
          Deep<span className="text-gradient">.Dev</span>
        </a>

        {/* Desktop Nav */}
        <div style={desktopNavStyle} className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginLeft: '0.5rem' }}>
            <a
              href="https://github.com/Deep0126"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="GitHub Profile"
              style={{ width: '34px', height: '34px' }}
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://linkedin.com/in/deepmonpara26"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="LinkedIn Profile"
              style={{ width: '34px', height: '34px' }}
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="mobile-toggle"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X color="white" size={24} /> : <Menu color="white" size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div style={mobileNavStyle} className="mobile-nav">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={mobileLinkStyle}
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <a
              href="https://github.com/Deep0126"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ flex: 1, padding: '0.6rem 1rem' }}
            >
              <FaGithub size={16} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/deepmonpara26"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ flex: 1, padding: '0.6rem 1rem' }}
            >
              <FaLinkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const navStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '80px',
  background: 'rgba(10, 10, 15, 0.85)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  zIndex: 1000,
  borderBottom: '1px solid var(--border-glass)',
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: '800',
  fontFamily: 'Outfit',
  color: 'white',
};

const desktopNavStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',
};

const mobileNavStyle = {
  position: 'absolute',
  top: '80px',
  left: '4%',
  width: '92%',
  flexDirection: 'column',
  gap: '0.85rem',
  padding: '1.5rem',
  background: '#0d0d16',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  borderRadius: '16px',
  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
};

const mobileLinkStyle = {
  color: 'white',
  fontSize: '1.05rem',
  borderBottom: '1px solid var(--border-glass)',
  paddingBottom: '0.5rem',
};

export default Navbar;
