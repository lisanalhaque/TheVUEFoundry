import products from '../data/products';
import ProductCard from '../components/ProductCard';

function ProductGrid({ gender }) {
  const filtered = products.filter((product) => product.gender === gender);

  return (
    <div className="grid three">
      {filtered.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {!filtered.length && <p>No products found.</p>}
    </div>
  );
}

export default ProductGrid;

