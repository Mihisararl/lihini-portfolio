import React from 'react';

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="section-header">
            <h2 className="section-title" style={{ color: 'white' }}>Let's Connect</h2>
            <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
              Ready to collaborate on your next project? Let's discuss how we can work together.
            </p>
          </div>
          <div className="contact-links">
            <a href="mailto:lihiniranasinha025@gmail.com" className="contact-link">
              <span>📧</span>
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/lihini-mihisara-71a638309/" className="contact-link">
              <span>💼</span>
              LinkedIn
            </a>
            <a href="https://github.com/Mihisararl" className="contact-link">
              <span>🔗</span>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
