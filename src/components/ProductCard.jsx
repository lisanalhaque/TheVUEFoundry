import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-meta">
        <p className="eyebrow">
          {product.category} · {product.gender}
        </p>
        <h3>{product.name}</h3>
        <p className="colorway">{product.colorway}</p>
        <div className="product-card__footer">
          <span>${product.price}</span>
          <button
            type="button"
            className="btn primary"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

