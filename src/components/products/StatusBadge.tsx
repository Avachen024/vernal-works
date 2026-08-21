import type { ProductStatus } from '../../types/product';

type StatusBadgeProps = {
  status: ProductStatus;
  label?: string;
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className="product-status" data-status={status}>
      <span className="status-dot" />
      <span className="product-status-text">{label ?? status}</span>
    </span>
  );
}
