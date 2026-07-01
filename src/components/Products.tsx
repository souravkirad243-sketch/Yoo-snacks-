import { useState } from 'react';
import type { Product } from '../data';

type ProductsProps = {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
};

export default function Products({ products, onAddToCart }: ProductsProps) {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-heading split">
          <div>
            <h2>Bestsellers</h2>
            <p>Handpicked favorites from our kitchen.</p>
          </div>
          <a className="text-link" href="#products">
            View All Products
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: ProductsProps['onAddToCart'] }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="product-card">
      {product.badge && <span className="badge">{product.badge}</span>}
      <div className="product-image">
        <img src={product.image} alt={product.alt} />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <div className="product-meta">
          <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
          <div className="quantity-control" aria-label={`${product.name} quantity`}>
            <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              -
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>
        </div>
        <button className="btn add-button" type="button" onClick={() => onAddToCart(product, quantity)}>
          <span className="material-symbols-outlined" aria-hidden="true">
            shopping_cart
          </span>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
