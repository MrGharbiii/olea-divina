import React from 'react';
import heroImg from '../assets/olea.png';

export default function Hero() {
  return (
    <section id="hero" className="hero-hero">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroImg})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <h1 className="hero-title">Olea Divina</h1>
        <p className="hero-sub">
          Premium Extra Virgin Olive Oil from Les Domaines Gharbi
        </p>
        <a className="hero-cta" href="#about">
          Discover Our Story
        </a>
      </div>
    </section>
  );
}
