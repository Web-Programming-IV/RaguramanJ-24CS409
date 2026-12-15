const ORDER_BADGE_MAP = {
  Pending: 'qb-badge-warning',
  Preparing: 'qb-badge-orange',
  'Out for Delivery': 'qb-badge-black',
  Delivered: 'qb-badge-success',
  Cancelled: 'qb-badge-error',
};

export function OrderStatusBadge({ status }) {
  const cls = ORDER_BADGE_MAP[status] || 'qb-badge-black';
  return <span className={`qb-badge ${cls}`}>{status}</span>;
}
