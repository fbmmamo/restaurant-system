import Link from 'next/link';
import './home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Modern dining, simplified</span>
          <h1>FoodHub delivers premium meals with speed and style.</h1>
          <p>
            Discover chef-crafted dishes, manage orders seamlessly, and reserve the perfect table—all from a beautifully designed restaurant experience.
          </p>
          <div className="hero-actions">
            <Link href="/menu" className="button">
              Browse Menu
            </Link>
            <Link href="/reservations" className="button button-secondary">
              Book a Table
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <p>Fresh ingredients, modern presentation, and effortless ordering.</p>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="section-header">
          <p className="section-label">What we offer</p>
          <h2 className="section-title">A restaurant experience designed for today</h2>
          <p className="section-subtitle">
            From menu browsing to order management, everything is built for convenience and elegance.
          </p>
        </div>

        <div className="card-grid">
          <div className="card">
            <div className="card-body">
              <h3>Beautiful menu layouts</h3>
              <p>Showcase your dishes with rich visuals, category filters, and custom details.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Smooth checkout flows</h3>
              <p>Keep customers moving quickly from cart to confirmation with a polished checkout experience.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Admin management</h3>
              <p>Control menu items, orders, reservations, and reviews from an intuitive dashboard.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
