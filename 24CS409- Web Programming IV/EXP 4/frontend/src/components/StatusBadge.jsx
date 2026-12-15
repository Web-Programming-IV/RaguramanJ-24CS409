const ORDER_BADGE_MAP = {
  Pending: 'qb-badge-warning',
  Preparing: 'qb-badge-orange',
  'Out for Delivery': 'qb-badge-black',
  Delivered: 'qb-badge-success',
  Cancelled: 'qb-badge-error',
};

const ROLE_BADGE_MAP = {
  admin: 'qb-badge-dark-red',
  manager: 'qb-badge-orange',
  rider: 'qb-badge-black',
};

export function OrderStatusBadge({ status }) {
  const cls = ORDER_BADGE_MAP[status] || 'qb-badge-black';
  return <span className={`qb-badge ${cls}`}>{status}</span>;
}

export function RoleBadge({ role }) {
  const cls = ROLE_BADGE_MAP[role] || 'qb-badge-black';
  const label = role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User';
  return <span className={`qb-badge ${cls}`}>{label}</span>;
}
