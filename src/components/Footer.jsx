import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section" id="contact">
      <div className="footer-container">
        <div className="footer-cta">
          <h2 className="cta-title">Ready to start your next project?</h2>
          <p className="cta-description">
            I'm currently available for freelance work. Let's discuss how I can help bring your vision to life.
          </p>
          <a href="mailto:hello@jhondoe.com" className="cta-btn">Say Hello</a>
        </div>
        
        <div className="footer-bottom">
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">Twitter</a>
          </div>
          <div className="copyright">
            &copy; {currentYear} Jhon Doe. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
