import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Header() {
  const { cartCount } = useCart();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="logo">
          The<span>VUE Foundry</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/shop/men">Men</NavLink>
          <NavLink to="/shop/women">Women</NavLink>
          <NavLink to="/cart" className="cart-pill">
            Cart <span>{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;

