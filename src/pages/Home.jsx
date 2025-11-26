import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

function Home() {
  const featured = products.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <p className="eyebrow">New Drop · Winter 2025</p>
            <h1>
            The way you frame yourself<span> is the way you look at the world.</span>
            </h1>
            <p>
              Explore adaptive lenses, lightweight titanium frames, and bold silhouettes built for
              everyday glare protection.
            </p>
            <div className="hero-cta">
              <Link to="/shop/men" className="btn primary">
                Shop Men
              </Link>
              <Link to="/shop/women" className="btn secondary">
                Shop Women
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-card">
              <span>UV 400+</span>
              <strong>Adaptive Polar</strong>
            </div>
            <div className="hero-preview">
              <img
                src="/images/hero.jpg"
                alt="Sunglasses display"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <header className="section-head">
          <div>
            <p className="eyebrow">Orbit best sellers</p>
            <h2>Specs, frames & sunglasses</h2>
          </div>
          <Link to="/shop/men" className="link-pill">
            Browse catalog →
          </Link>
        </header>
        <div className="grid three">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;

