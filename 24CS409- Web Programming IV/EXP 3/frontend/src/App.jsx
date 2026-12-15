import { useEffect, useState } from 'react';
import { Menu, RotateCcw } from 'lucide-react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import { INITIAL_MENU, INITIAL_ORDERS } from './data/initialData.js';
import DashboardView from './pages/DashboardView.jsx';
import MenuView from './pages/MenuView.jsx';
import OrdersView from './pages/OrdersView.jsx';

const ROUTE_TITLES = {
  '/dashboard': {
    title: 'QuickBite Dashboard',
    subtitle: 'Order • Enjoy • Repeat — Live food delivery metrics',
  },
  '/orders': {
    title: 'QuickBite Orders Management',
    subtitle: 'Search, create, and update active food delivery orders',
  },
  '/menu': {
    title: 'QuickBite Food Menu',
    subtitle: 'Browse dishes by category and manage kitchen availability',
  },
};

export default function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('quickbite_exp3_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('quickbite_exp3_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  useEffect(() => {
    localStorage.setItem('quickbite_exp3_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('quickbite_exp3_orders', JSON.stringify(orders));
  }, [orders]);

  function handleCreateOrder({ customerName, customerAddress, dish, quantity }) {
    const newOrder = {
      id: `QB-${Math.floor(3050 + Math.random() * 900)}`,
      customerName,
      customerAddress,
      kitchen: dish.kitchen,
      dishName: dish.name,
      quantity,
      total: Number((dish.price * quantity).toFixed(2)),
      status: 'Pending',
      riderName: 'Unassigned',
    };
    setOrders((prev) => [newOrder, ...prev]);
  }

  function handleUpdateStatus(orderId, status) {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }

  function handleAddDish({ name, category, kitchen, price, prepMinutes }) {
    const newDish = {
      id: `menu-${Date.now()}`,
      name,
      category,
      kitchen,
      price,
      prepMinutes,
      available: true,
    };
    setMenuItems((prev) => [newDish, ...prev]);
  }

  function handleToggleDish(dishId) {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === dishId ? { ...item, available: !item.available } : item))
    );
  }

  function handleResetDemo() {
    setMenuItems(INITIAL_MENU);
    setOrders(INITIAL_ORDERS);
  }

  const header = ROUTE_TITLES[location.pathname] || ROUTE_TITLES['/dashboard'];

  return (
    <div className="qb-app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="qb-main">
        <header className="qb-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="qb-mobile-menu-btn"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <h2>{header.title}</h2>
              <p>{header.subtitle}</p>
            </div>
          </div>

          <div className="qb-topbar-actions">
            <button type="button" className="qb-btn qb-btn-outline" onClick={handleResetDemo}>
              <RotateCcw size={15} />
              Reset Demo Data
            </button>
          </div>
        </header>

        <main className="qb-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={<DashboardView orders={orders} menuItems={menuItems} />}
            />
            <Route
              path="/orders"
              element={
                <OrdersView
                  orders={orders}
                  menuItems={menuItems}
                  onCreateOrder={handleCreateOrder}
                  onUpdateStatus={handleUpdateStatus}
                />
              }
            />
            <Route
              path="/menu"
              element={
                <MenuView
                  menuItems={menuItems}
                  onAddDish={handleAddDish}
                  onToggleDish={handleToggleDish}
                />
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
