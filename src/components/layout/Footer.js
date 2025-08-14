import React from 'react';
import '../../styles/Layout.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div>
          <h4>Contact</h4>
          <img
            src="https://viewthevibe.com/wp-content/uploads/2025/02/pianoBloor-9592.jpg"
            alt="Delizioso Restaurant exterior view"
            style={{ width: '100%', maxWidth: 250, borderRadius: 8, marginBottom: 10 }}
          />
          <p>Email: info@delizioso.com</p>
          <p>Phone: (555) 123-4567</p>
          <p>123 Italian St, Food City</p>
        </div>

        <div className="social-icons" aria-label="Social media links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Delizioso. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;