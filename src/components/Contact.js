import React from 'react';
import qrImg from '../assets/qr.png';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">Get in touch</h2>
            <p className="lead">
              For enquiries, orders, or visits to the estate, reach out to us.
            </p>

            <div className="contact-card">
              <h3 className="card-title">Les Domaines Gharbi</h3>
              <p className="card-item">
                <strong>Email:</strong>{' '}
                <a href="mailto:info@lesdomainesgharbi.com">
                  info@lesdomainesgharbi.com
                </a>
              </p>
              <p className="card-item">
                <strong>Phone:</strong>{' '}
                <a href="tel:+33123456789">+86 15895909660</a>
              </p>
              <p style={{ marginTop: '0.75rem' }}>
                <a
                  className="btn-primary"
                  href="mailto:info@lesdomainesgharbi.com"
                >
                  Email us
                </a>
              </p>
            </div>
          </div>
          <aside className="contact-qr">
            <div className="qr-wrap">
              <img src={qrImg} alt="QR code to Les Domaines Gharbi" />
              <p className="qr-caption">Scan to save our contact</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
