import React from 'react';
import './AboutMe.css';

const AboutMe = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hi, I'm Jhon Doe. I'm a passionate web developer with a strong focus on building
              scalable and user-friendly digital experiences. With several years of experience
              in the industry, I have honed my skills in crafting modern web applications from
              the ground up.
            </p>
            <p>
              As a freelancer, I partner closely with clients to understand their unique needs
              and deliver tailored solutions. Whether it's a dynamic single-page application or
              a complex enterprise platform, my goal is to provide high-quality code and
              seamless user interfaces that drive business value.
            </p>
            <p>
              I believe in clean code, continuous learning, and clear communication throughout 
              the development process. Let's collaborate to build something exceptional together.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">30+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
