import type { Product } from '../../types/product';
import { getProductStats } from '../../utils/productStats';
import GlassPanel from './GlassPanel';

type StatsPanelProps = {
  products: Product[];
};

export default function StatsPanel({ products }: StatsPanelProps) {
  const stats = getProductStats(products);

  return (
    <GlassPanel>
      <h2>Snapshot</h2>
      <div className="hub-stat-grid">
        <div className="hub-stat">
          <strong>{stats.total}</strong>
          <span>Products</span>
        </div>
        <div className="hub-stat">
          <strong>{stats.categories}</strong>
          <span>Categories</span>
        </div>
        <div className="hub-stat">
          <strong>{stats.shipped}</strong>
          <span>Shipped</span>
        </div>
        <div className="hub-stat">
          <strong>{stats.building}</strong>
          <span>Building</span>
        </div>
      </div>
    </GlassPanel>
  );
}
