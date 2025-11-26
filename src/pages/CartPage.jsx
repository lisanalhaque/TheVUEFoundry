import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (!items.length) {
    return (
      <section className="page-section cart-page">
        <h2>Your cart is empty</h2>
        <p>Pick your next pair from the men or women collections.</p>
        <div className="cart-actions">
          <Link to="/shop/men" className="btn primary">
            Shop Men
          </Link>
          <Link to="/shop/women" className="btn secondary">
            Shop Women
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section cart-page">
      <header className="section-head">
        <div>
          <p className="eyebrow">Cart</p>
          <h2>Ready to check out?</h2>
        </div>
        <button type="button" className="link-pill" onClick={clearCart}>
          Clear cart
        </button>
      </header>

      <div className="cart-grid">
        <div>
          {items.map(({ product, quantity }) => (
            <article key={product.id} className="cart-line">
              <img src={product.image} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p className="eyebrow">
                  {product.category} · {product.gender}
                </p>
                <div className="line-controls">
                  <label>
                    Qty
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(event) => updateQuantity(product.id, Number(event.target.value) || 1)}
                    />
                  </label>
                  <button type="button" onClick={() => removeFromCart(product.id)}>
                    Remove
                  </button>
                </div>
              </div>
              <strong>${(product.price * quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <button type="button" className="btn primary">
            Checkout
          </button>
          <small>Checkout flow disabled for demo build.</small>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;

