import { useMemo, useState } from 'react';
import PageShell from '../components/layout/PageShell';
import SiteHeader from '../components/layout/SiteHeader';
import FocusPanel from '../components/panels/FocusPanel';
import InfoPanel from '../components/panels/InfoPanel';
import StatsPanel from '../components/panels/StatsPanel';
import ProductGrid from '../components/products/ProductGrid';
import ProductToolbar from '../components/products/ProductToolbar';
import { products } from '../data/products';
import type { ProductFilter } from '../types/product';
import { getVisibleProducts } from '../utils/productStats';

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('All');
  const visibleProducts = useMemo(() => getVisibleProducts(products, activeFilter), [activeFilter]);

  return (
    <PageShell>
      <SiteHeader />
      <main className="hub-shell">
        <aside className="hub-aside">
          <InfoPanel />
          <StatsPanel products={products} />
          <FocusPanel />
        </aside>

        <section className="product-section">
          <ProductToolbar products={products} activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          <ProductGrid products={visibleProducts} />
        </section>
      </main>
    </PageShell>
  );
}
