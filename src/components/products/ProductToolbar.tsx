import type { Product, ProductFilter } from '../../types/product';
import FilterTabs from './FilterTabs';

type ProductToolbarProps = {
  products: Product[];
  activeFilter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
};

export default function ProductToolbar({ products, activeFilter, onFilterChange }: ProductToolbarProps) {
  return (
    <div className="product-toolbar">
      <span className="product-toolbar-title">Product Releases</span>
      <FilterTabs products={products} activeFilter={activeFilter} onChange={onFilterChange} />
    </div>
  );
}
