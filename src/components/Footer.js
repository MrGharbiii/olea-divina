import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="logo-placeholder small">LD</div>
          <p className="footer-desc">
            Les Domaines Gharbi — small-batch extra virgin olive oil from our
            family groves.
          </p>
        </div>

        <div className="footer-col footer-links">
          <h4>Explore</h4>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#process">Process</a>
            </li>
            <li>
              <a href="#family">Family</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p className="muted">info@lesdomainesgharbi.com</p>
          <p className="muted">+86 15895909660</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2025 Les Domaines Gharbi. All rights reserved.</p>
      </div>
    </footer>
  );
}
