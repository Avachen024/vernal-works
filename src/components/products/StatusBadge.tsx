import type { ProductStatus } from '../../types/product';

type StatusBadgeProps = {
  status: ProductStatus;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="product-status" data-status={status}>
      <span className="status-dot" />
      <span className="product-status-text">{status}</span>
    </span>
  );
}
