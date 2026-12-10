import { ORDER_STATUS_LABELS, type OrderStatus } from '../types';

interface StatusBadgeProps {
  status: OrderStatus;
}

const STATUS_STYLE_MAP: Record<OrderStatus, string> = {
  PENDING: 'bg-surface-container-high text-on-surface',
  CONFIRMED: 'bg-primary/10 text-primary border border-primary/20',
  PREPARING: 'bg-warning-container text-on-warning-container',
  OUT_FOR_DELIVERY: 'bg-tertiary-container text-on-tertiary-container',
  DELIVERED: 'bg-success-container text-on-success-container',
  CANCELLED: 'bg-error-container text-on-error-container',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      role="status"
      className={`inline-flex items-center rounded-full px-3 py-1 font-label text-label-md whitespace-nowrap ${STATUS_STYLE_MAP[status]}`}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
