import React, { useEffect, useState } from 'react';
import s1 from '../assets/old2.jpg';
import s2 from '../assets/old.jpg';
import s3 from '../assets/olives.png';
import s4 from '../assets/tableshot.png';

const SLIDES = [s1, s2, s3, s4];

function IconPlanting() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2v20"
        stroke="#1F402D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 10c2-2 4-2 6 0"
        stroke="#435933"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconHarvest() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3" stroke="#1F402D" strokeWidth="1.5" />
      <path
        d="M4 20c4-2 8-2 16 0"
        stroke="#435933"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconPressing() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="6"
        y="6"
        width="12"
        height="8"
        stroke="#1F402D"
        strokeWidth="1.5"
        rx="1"
      />
      <path
        d="M9 14v4h6v-4"
        stroke="#435933"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSelling() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7h18"
        stroke="#1F402D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 7v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7"
        stroke="#435933"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Process() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);

  // Preload images for smoother transitions
  useEffect(() => {
    SLIDES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section id="process" className="process">
      <div className="container process-inner">
        <div className="process-grid">
          <div className="process-left">
            <h2 className="section-title">From Grove to Bottle</h2>
            <div className="process-visual">
              <div className="process-slide">
                <img src={SLIDES[idx]} alt={`Process ${idx + 1}`} />
              </div>
              <div className="process-controls">
                {SLIDES.map((_, i) => (
                  <button
                    key={i}
                    className={i === idx ? 'dot active' : 'dot'}
                    onClick={() => setIdx(i)}
                    aria-label={`Show ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="steps">
            <div className="step">
              <div className="icon">
                <IconPlanting />
              </div>
              <h3>Planting</h3>
              <p>
                We cultivate resilient groves with a focus on terroir and
                sustainability.
              </p>
            </div>

            <div className="step">
              <div className="icon">
                <IconHarvest />
              </div>
              <h3>Harvesting</h3>
              <p>
                Hand-harvested at peak ripeness to preserve aroma and flavor.
              </p>
            </div>

            <div className="step">
              <div className="icon">
                <IconPressing />
              </div>
              <h3>Pressing</h3>
              <p>
                Cold-pressing within hours to maintain purity and nutrients.
              </p>
            </div>

            <div className="step">
              <div className="icon">
                <IconSelling />
              </div>
              <h3>Selling</h3>
              <p>
                Small-batch bottling and selective distribution for quality
                control.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
