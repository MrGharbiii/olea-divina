import React, { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleNav = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`site-header sticky ${open ? 'menu-open' : ''}`}>
      <div className="container header-inner">
        <div className="brand">
          <div className="logo-placeholder" aria-hidden="true">
            DG
          </div>
          <div className="brand-text">
            <div className="company">Les Domaines Gharbi</div>
            <div className="tag">Extraordinary Olive Oil</div>
          </div>
        </div>

        <button
          className={`hamburger ${open ? 'is-active' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className="header-nav" aria-label="Primary">
          <ul>
            <li>
              <a href="#about" onClick={(e) => handleNav(e, 'about')}>
                About
              </a>
            </li>
            <li>
              <a href="#process" onClick={(e) => handleNav(e, 'process')}>
                Process
              </a>
            </li>
            <li>
              <a href="#family" onClick={(e) => handleNav(e, 'family')}>
                Family
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleNav(e, 'contact')}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
