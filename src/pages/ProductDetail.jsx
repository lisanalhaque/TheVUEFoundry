import { useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(
    () => products.find((item) => item.id === productId),
    [productId]
  );

  if (!product) {
    return (
      <section className="page-section">
        <p>Product not found.</p>
        <button type="button" className="btn secondary" onClick={() => navigate(-1)}>
          Go back
        </button>
      </section>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <section className="page-section product-detail">
      <div className="detail-media">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="detail-info">
        <p className="eyebrow">
          {product.category} · {product.gender}
        </p>
        <h1>{product.name}</h1>
        <p className="colorway">{product.colorway}</p>
        <p>{product.description}</p>

        <div className="detail-price">
          <strong>${product.price}</strong>
          <span>Ships free within 24 hours</span>
        </div>

        <div className="qty-row">
          <label htmlFor="qty">Qty</label>
          <input
            id="qty"
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value) || 1)}
          />
        </div>

        <div className="detail-actions">
          <button type="button" className="btn primary" onClick={handleAdd}>
            Add to cart
          </button>
          <Link to={`/shop/${product.gender}`} className="btn secondary">
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;

