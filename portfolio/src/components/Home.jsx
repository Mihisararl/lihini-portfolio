import React from 'react';

export default function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <div className="home-text">
          <h1><span className="greeting">Hey I'm </span><span className="name">Lihini Mihisara</span></h1>
          <p className="home-subtitle">Software Developer & Tech Enthusiast</p>
          <p className="home-description">
            Welcome to my digital space where creativity meets technology. 
            I'm passionate about crafting innovative solutions and bringing ideas to life through code.
          </p>
          <a href="#about" className="cta-button">
            Discover More
            <span>↓</span>
          </a>
        </div>
        <div className="home-avatar">
          <div className="glow"></div>
          <div className="avatar-container">
            <img src="/mihisararl.jpeg" alt="Lihini Mihisara" />
          </div>
        </div>
      </div>
    </section>
  );
}
