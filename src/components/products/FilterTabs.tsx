import { productFilters } from '../../data/products';
import type { Product, ProductFilter } from '../../types/product';
import { getFilterCount } from '../../utils/productStats';

type FilterTabsProps = {
  products: Product[];
  activeFilter: ProductFilter;
  onChange: (filter: ProductFilter) => void;
};

export default function FilterTabs({ products, activeFilter, onChange }: FilterTabsProps) {
  return (
    <div className="filter-tabs" aria-label="Product categories">
      {productFilters.map((filter) => (
        <button
          className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
        >
          {filter === 'Labs' ? 'Prompt' : filter} <span>{getFilterCount(products, filter)}</span>
        </button>
      ))}
    </div>
  );
}
