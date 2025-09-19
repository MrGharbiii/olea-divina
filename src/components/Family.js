import React from 'react';
import oldImg from '../assets/old3.jpg';

export default function Family() {
  return (
    <section id="family" className="family">
      <div className="container family-container">
        <div className="family-grid">
          <div className="family-content">
            <h2 className="section-title">The Gharbi Family Legacy</h2>
            <p className="lead">
              For four generations the Gharbi family has tended olive groves
              carved into sunlit hillsides. Our craft is born from the soil,
              guided by seasons and a deep respect for nature.
            </p>

            <p>
              Les Domaines Gharbi began as a single grove where grandfathers and
              grandmothers taught their children the rhythms of pruning,
              harvesting and pressing. This knowledge — passed down at the
              kitchen table and in the fields — remains at the heart of our
              extra virgin olive oil.
            </p>

            <p>
              We focus on small-batch, hand-harvested fruit, cold-pressed within
              hours to preserve aroma and character. Each bottle is a tribute to
              family, terroir and the timeless connection between land and
              table.
            </p>

            <p className="muted">— The Gharbi Family</p>
          </div>
          <aside className="family-visual">
            <div className="family-photo">
              <img src={oldImg} alt="Gharbi family, circa 1950" />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
