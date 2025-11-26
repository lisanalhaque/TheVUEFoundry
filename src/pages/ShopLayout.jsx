import { NavLink, Outlet } from 'react-router-dom';

function ShopLayout() {
  return (
    <section className="page-section">
      <header className="section-head">
        <div>
          <p className="eyebrow">Shop collections</p>
          <h2>Men & Women optics</h2>
        </div>
        <div className="pill-switch">
          <NavLink to="/shop/men">Men</NavLink>
          <NavLink to="/shop/women">Women</NavLink>
        </div>
      </header>
      <Outlet />
    </section>
  );
}

export default ShopLayout;

