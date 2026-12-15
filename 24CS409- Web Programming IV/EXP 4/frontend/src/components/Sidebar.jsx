import {
  ChefHat,
  KeyRound,
  LogOut,
  ShieldCheck,
  Truck,
  UserCircle2,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import { RoleBadge } from './StatusBadge.jsx';

const NAV_ITEMS = [
  { to: '/workspace', label: 'JWT Workspace', icon: KeyRound, roles: ['admin', 'manager', 'rider'] },
  { to: '/deliveries', label: 'Delivery Queue', icon: Truck, roles: ['admin', 'manager', 'rider'] },
  { to: '/kitchen-ops', label: 'Kitchen Ops', icon: ChefHat, roles: ['admin', 'manager'] },
  { to: '/team', label: 'Team & Roles', icon: ShieldCheck, roles: ['admin'] },
  { to: '/account', label: 'Account & Access', icon: UserCircle2, roles: ['admin', 'manager', 'rider'] },
];

export default function Sidebar({ user, onLogout }) {
  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  return (
    <aside className="qb-sidebar">
      <div className="qb-sidebar-brand">
        <BrandLogo className="qb-sidebar-logo-box" alt="QuickBite Logo" />
        <div className="qb-sidebar-brand-text">
          <strong>QuickBite</strong>
          <span>Order • Enjoy • Repeat</span>
        </div>
      </div>

      <nav className="qb-nav-list" aria-label="QuickBite Protected Navigation">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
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
          <div style={{ minWidth: 0 }}>
            <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.name}
            </strong>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.email}
            </span>
          </div>
          <RoleBadge role={user.role} />
        </div>

        <button type="button" className="qb-btn qb-btn-outline qb-btn-full" onClick={onLogout}>
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
