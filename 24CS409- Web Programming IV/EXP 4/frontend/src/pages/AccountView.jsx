import { CheckCircle2, Shield } from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import { RoleBadge } from '../components/StatusBadge.jsx';

const ROLE_CAPABILITIES = {
  admin: [
    'Full access to QuickBite Dashboard and live metrics',
    'Create orders and update any delivery status',
    'Manage kitchen menus and dish availability',
    'Manage user accounts, status, and role assignments',
  ],
  manager: [
    'View QuickBite Dashboard and gross order metrics',
    'Create new customer orders and manage statuses',
    'Add new partner kitchen dishes and toggle availability',
  ],
  rider: [
    'View assigned deliveries and unassigned pending pickups',
    'Update active orders to Out for Delivery or Delivered',
  ],
};

export default function AccountView({ user, onLogout }) {
  const permissions = ROLE_CAPABILITIES[user.role] || [];

  return (
    <div className="qb-two-col">
      <div className="qb-card">
        <div className="qb-section-head">
          <h3>QuickBite Account Profile</h3>
          <RoleBadge role={user.role} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
          <BrandLogo className="qb-auth-mini-logo" alt="QuickBite" />
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#080808' }}>{user.name}</div>
            <div style={{ fontSize: 14, color: '#777777' }}>{user.email}</div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            padding: 16,
            borderRadius: 12,
            background: '#FFF9F3',
            border: '1px solid #EFE5DC',
            marginBottom: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: '#777777', fontWeight: 600 }}>Account Status</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#16A34A', marginTop: 4 }}>
              {user.status}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#777777', fontWeight: 600 }}>Brand Workspace</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#080808', marginTop: 4 }}>
              QuickBite
            </div>
          </div>
        </div>

        <button type="button" className="qb-btn qb-btn-dark" onClick={onLogout}>
          Sign Out of Session
        </button>
      </div>

      <div className="qb-card">
        <div className="qb-section-head">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Shield size={18} color="#FF6B00" />
            Role Permissions
          </h3>
        </div>

        <p style={{ marginTop: 0, fontSize: 14, color: '#777777' }}>
          Your current session is authenticated with the <strong>{user.role}</strong> role.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {permissions.map((perm) => (
            <div
              key={perm}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                fontSize: 14,
                color: '#242424',
              }}
            >
              <CheckCircle2 size={17} color="#16A34A" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{perm}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
