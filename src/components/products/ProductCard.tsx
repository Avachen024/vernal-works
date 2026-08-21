import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import StatusBadge from './StatusBadge';
import TechTags from './TechTags';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" to={`/products/${product.slug}`}>
      <div className="product-card-top">
        <span className="product-category">{product.category === 'Labs' ? 'Prompt' : product.category}</span>
        <div className="product-card-actions">
          <StatusBadge status={product.status} />
          <span className="product-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
      <div className="product-card-body">
        <h2 className="product-title">{product.title}</h2>
        <p className="product-description">{product.description}</p>
      </div>
      <div className="product-card-footer">
        <TechTags tags={product.techTags} />
        <span className="product-date">{product.date}</span>
      </div>
    </Link>
  );
}
