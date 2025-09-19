import React, { useEffect, useRef } from 'react';
import aboutImg from '../assets/olea.png';

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="container about-grid" ref={rootRef}>
        <div className="about-text">
          <h2 className="section-title">Our Heritage</h2>
          <p>
            At Olea Divina we honor centuries of olive cultivation. Our family
            at Les Domaines Gharbi is dedicated to producing premium extra
            virgin olive oil through meticulous harvesting, cold-press
            extraction, and sustainable practices. Each bottle reflects
            tradition, terroir, and uncompromising quality.
          </p>
          <p>
            We blend traditional knowledge with modern precision — ensuring
            small-batch care and traceability from grove to table. Taste the
            craftsmanship in every drop.
          </p>
        </div>

        <div className="about-visual" aria-hidden="true">
          <img src={aboutImg} alt="Olive grove or bottle" />
        </div>
      </div>
    </section>
  );
}
