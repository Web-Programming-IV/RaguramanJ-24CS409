import { CheckCircle2, DollarSign, ShoppingBag, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OrderStatusBadge } from '../components/StatusBadge.jsx';

export default function DashboardView({ orders, menuItems }) {
  const totalOrders = orders.length;
  const activeOrders = orders.filter((o) =>
    ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status)
  ).length;
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered').length;
  const revenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  const availableDishes = menuItems.filter((m) => m.available).length;

  const statusBreakdown = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'].map(
    (status) => ({
      status,
      count: orders.filter((o) => o.status === status).length,
    })
  );

  return (
    <div>
      <div className="qb-stats-grid">
        <div className="qb-card">
          <div className="qb-stat-label">
            <span>Total Orders</span>
            <ShoppingBag size={18} color="#FF6B00" />
          </div>
          <div className="qb-stat-value">{totalOrders}</div>
          <div className="qb-stat-sub">QuickBite active ledger</div>
        </div>

        <div className="qb-card">
          <div className="qb-stat-label">
            <span>In Progress</span>
            <Truck size={18} color="#F59E0B" />
          </div>
          <div className="qb-stat-value">{activeOrders}</div>
          <div className="qb-stat-sub">Pending, kitchen & transit</div>
        </div>

        <div className="qb-card">
          <div className="qb-stat-label">
            <span>Delivered</span>
            <CheckCircle2 size={18} color="#16A34A" />
          </div>
          <div className="qb-stat-value">{deliveredOrders}</div>
          <div className="qb-stat-sub">{availableDishes} active menu dishes</div>
        </div>

        <div className="qb-card">
          <div className="qb-stat-label">
            <span>Gross Volume</span>
            <DollarSign size={18} color="#8B160D" />
          </div>
          <div className="qb-stat-value">${revenue.toFixed(2)}</div>
          <div className="qb-stat-sub">Excludes cancelled orders</div>
        </div>
      </div>

      <div className="qb-two-col">
        <div className="qb-card">
          <div className="qb-section-head">
            <h3>Recent QuickBite Orders</h3>
            <Link
              to="/orders"
              className="qb-btn qb-btn-outline"
              style={{ padding: '7px 12px', fontSize: 13 }}
            >
              Manage Orders
            </Link>
          </div>

          <div className="qb-table-wrap">
            <table className="qb-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Dish</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: 700, color: '#080808' }}>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td style={{ color: '#777777' }}>
                      {order.quantity}x {order.dishName}
                    </td>
                    <td style={{ fontWeight: 600 }}>${Number(order.total).toFixed(2)}</td>
                    <td>
                      <OrderStatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="qb-card">
          <div className="qb-section-head">
            <h3>Order Status Breakdown</h3>
            <Link
              to="/menu"
              className="qb-btn qb-btn-outline"
              style={{ padding: '7px 12px', fontSize: 13 }}
            >
              View Menu
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {statusBreakdown.map((item) => {
              const pct = totalOrders > 0 ? Math.round((item.count / totalOrders) * 100) : 0;
              return (
                <div key={item.status}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                      fontSize: 13,
                    }}
                  >
                    <OrderStatusBadge status={item.status} />
                    <span style={{ fontWeight: 700, color: '#242424' }}>
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: '#FFF9F3',
                      border: '1px solid #EFE5DC',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background:
                          item.status === 'Delivered'
                            ? '#16A34A'
                            : item.status === 'Cancelled'
                            ? '#DC2626'
                            : item.status === 'Pending'
                            ? '#F59E0B'
                            : '#FF6B00',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
