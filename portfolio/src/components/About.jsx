import React from 'react';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <div className="about-text">
          <h2 className="animate-fadeInUp">About Me</h2>
          <p className="about-subtitle animate-fadeInUp">Building the Future, One Line at a Time</p>
          <p className="about-description animate-fadeInUp">
            I'm a passionate software developer currently pursuing my undergraduate studies while 
            building impactful applications that solve real-world problems. With expertise in 
            full-stack development, I love creating clean, efficient, and scalable solutions 
            that make a difference.
          </p>
          <a href="#projects" className="cta-button animate-fadeInUp">
            View My Work
            <span>→</span>
          </a>
        </div>
        <div className="about-avatar animate-fadeInUp">
          <div className="glow"></div>
          <div className="avatar-container">
            <img src="/mihisararl.jpeg" alt="Lihini Mihisara" />
          </div>
        </div>
      </div>
    </section>
  );
}
