import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Jhon Doe</h1>
        <h2 className="hero-subtitle">Web Developer & Freelancer</h2>
        <p className="hero-description">
          Building clean, performant, and reliable web applications. 
          Let's work together to bring your ideas to life.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="hero-btn">Hire Me</a>
          <a href="#work" className="hero-btn hero-btn-secondary">View Work</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
