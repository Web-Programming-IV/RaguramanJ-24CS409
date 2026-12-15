import { ClipboardList, LayoutDashboard, Utensils } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders Management', icon: ClipboardList },
  { to: '/menu', label: 'Food Menu', icon: Utensils },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`qb-sidebar ${isOpen ? 'qb-sidebar-open' : ''}`}>
      <div className="qb-sidebar-brand">
        <BrandLogo className="qb-sidebar-logo-box" alt="QuickBite Logo" />
        <div className="qb-sidebar-brand-text">
          <strong>QuickBite</strong>
          <span>Order • Enjoy • Repeat</span>
        </div>
      </div>

      <nav className="qb-nav-list" aria-label="QuickBite React Router Navigation">
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `qb-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="qb-sidebar-user">
        <div className="qb-user-pill">
          <div>
            <strong>QuickBite UI</strong>
            <span>EXP 3 • React Router</span>
          </div>
          <span className="qb-badge qb-badge-orange">Responsive</span>
        </div>
      </div>
    </aside>
  );
}
