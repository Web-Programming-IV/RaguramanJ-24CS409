import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { OrderStatusBadge } from '../components/StatusBadge.jsx';

const ORDER_STATUSES = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

export default function OrdersView({ orders, menuItems, onCreateOrder, onUpdateStatus }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [dishId, setDishId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const availableDishes = useMemo(
    () => menuItems.filter((item) => item.available),
    [menuItems]
  );

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.dishName.toLowerCase().includes(query) ||
        order.kitchen.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  function handlePlaceOrder(e) {
    e.preventDefault();
    const selectedDish = availableDishes.find((d) => d.id === (dishId || availableDishes[0]?.id));
    if (!selectedDish) return;

    onCreateOrder({
      customerName: customerName.trim(),
      customerAddress: customerAddress.trim(),
      dish: selectedDish,
      quantity: Math.max(1, Number(quantity) || 1),
    });

    setCustomerName('');
    setCustomerAddress('');
    setQuantity(1);
    setShowModal(false);
  }

  return (
    <div className="qb-card">
      <div className="qb-section-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#777777',
              }}
            />
            <input
              type="text"
              className="qb-input"
              placeholder="Search order ID, customer, dish..."
              style={{ paddingLeft: 34, width: 250 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="qb-select-inline"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter orders by status"
          >
            <option value="All">All Statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="qb-btn qb-btn-primary"
          onClick={() => {
            setDishId(availableDishes[0]?.id || '');
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          New Order
        </button>
      </div>

      <div className="qb-table-wrap">
        <table className="qb-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer & Address</th>
              <th>Dish</th>
              <th>Kitchen</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 700, color: '#080808' }}>{order.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                  <div style={{ fontSize: 12, color: '#777777' }}>{order.customerAddress}</div>
                </td>
                <td>
                  {order.quantity}x {order.dishName}
                </td>
                <td style={{ color: '#777777' }}>{order.kitchen}</td>
                <td style={{ fontWeight: 700 }}>${Number(order.total).toFixed(2)}</td>
                <td>
                  <OrderStatusBadge status={order.status} />
                </td>
                <td>
                  <select
                    className="qb-select-inline"
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                    aria-label={`Update status for ${order.id}`}
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', color: '#777777', padding: 28 }}>
                  No matching orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="qb-modal-backdrop" role="dialog" aria-modal="true">
          <div className="qb-modal">
            <div className="qb-section-head">
              <h3>Place QuickBite Order</h3>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div className="qb-form-group">
                <label htmlFor="exp3-cust">Customer Name</label>
                <input
                  id="exp3-cust"
                  type="text"
                  className="qb-input"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Jordan Lee"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="exp3-addr">Delivery Address</label>
                <input
                  id="exp3-addr"
                  type="text"
                  className="qb-input"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="e.g. 220 Cedar Lane"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="exp3-dish">Menu Dish</label>
                <select
                  id="exp3-dish"
                  className="qb-input"
                  value={dishId}
                  onChange={(e) => setDishId(e.target.value)}
                  required
                >
                  {availableDishes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — ${Number(item.price).toFixed(2)} ({item.kitchen})
                    </option>
                  ))}
                </select>
              </div>

              <div className="qb-form-group">
                <label htmlFor="exp3-qty">Quantity</label>
                <input
                  id="exp3-qty"
                  type="number"
                  min={1}
                  max={20}
                  className="qb-input"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 18 }}>
                <button
                  type="button"
                  className="qb-btn qb-btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="qb-btn qb-btn-primary"
                  disabled={availableDishes.length === 0}
                >
                  Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
