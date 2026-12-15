import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, KeyRound, Lock, RefreshCw } from 'lucide-react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { apiRequest, getStoredToken } from '../api/client.js';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import Sidebar from '../components/Sidebar.jsx';
import { RoleBadge } from '../components/StatusBadge.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import AccountView from './AccountView.jsx';
import TeamView from './TeamView.jsx';

const HEADERS = {
  '/workspace': {
    title: 'QuickBite JWT Workspace',
    subtitle: 'Authenticated via Bearer JWT token & bcrypt password hashing',
  },
  '/deliveries': {
    title: 'Protected Delivery Queue',
    subtitle: 'Accessible to Admin, Manager, and Rider roles',
  },
  '/kitchen-ops': {
    title: 'Protected Kitchen Operations',
    subtitle: 'Restricted to Admin and Manager roles only',
  },
  '/team': {
    title: 'QuickBite Team & RBAC',
    subtitle: 'Admin-only role management (Admin, Manager, Rider)',
  },
  '/account': {
    title: 'Account & JWT Session',
    subtitle: 'Inspect active role permissions and sign out',
  },
};

export default function ProtectedPortalPage() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [workspaceInfo, setWorkspaceInfo] = useState(null);
  const [deliveries, setDeliveries] = useState([]);
  const [kitchenOps, setKitchenOps] = useState(null);
  const [users, setUsers] = useState([]);
  const [banner, setBanner] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  const loadProtectedData = useCallback(async () => {
    setLoading(true);
    try {
      const [wsRes, delRes] = await Promise.all([
        apiRequest('/protected/workspace'),
        apiRequest('/protected/deliveries'),
      ]);
      setWorkspaceInfo(wsRes);
      setDeliveries(delRes.deliveries || []);

      if (user.role === 'admin' || user.role === 'manager') {
        const kitchenRes = await apiRequest('/protected/kitchen-ops');
        setKitchenOps(kitchenRes);
      } else {
        setKitchenOps(null);
      }

      if (user.role === 'admin') {
        const usersRes = await apiRequest('/protected/users');
        setUsers(usersRes.users || []);
      } else {
        setUsers([]);
      }
    } catch (err) {
      setBanner({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [user.role]);

  useEffect(() => {
    loadProtectedData();
  }, [loadProtectedData]);

  async function handleCreateUser(payload) {
    const res = await apiRequest('/protected/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setUsers((prev) => [res.user, ...prev]);
    setBanner({ type: 'success', text: `Created ${res.user.name} (${res.user.role}).` });
  }

  async function handleUpdateUser(userId, payload) {
    try {
      const res = await apiRequest(`/protected/users/${userId}/role`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setUsers((prev) => prev.map((u) => (u.id === userId ? res.user : u)));
      setBanner({ type: 'success', text: `Updated ${res.user.name} role/status.` });
    } catch (err) {
      setBanner({ type: 'error', text: err.message });
    }
  }

  const header = HEADERS[location.pathname] || HEADERS['/workspace'];
  const token = getStoredToken() || '';
  const maskedToken = token ? `${token.slice(0, 22)}...${token.slice(-12)}` : 'None';

  return (
    <div className="qb-app-shell">
      <Sidebar user={user} onLogout={logout} />

      <div className="qb-main">
        <header className="qb-topbar">
          <div>
            <h2>{header.title}</h2>
            <p>{header.subtitle}</p>
          </div>
          <div className="qb-topbar-actions">
            <RoleBadge role={user.role} />
            <button
              type="button"
              className="qb-btn qb-btn-outline"
              onClick={loadProtectedData}
              disabled={loading}
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>
        </header>

        <main className="qb-content">
          {banner.text && (
            <div className={`qb-alert ${banner.type === 'error' ? 'qb-alert-error' : 'qb-alert-success'}`}>
              {banner.text}
            </div>
          )}

          <Routes>
            <Route path="/" element={<Navigate to="/workspace" replace />} />
            <Route
              path="/workspace"
              element={
                <div className="qb-two-col">
                  <div className="qb-card">
                    <div className="qb-section-head">
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <KeyRound size={18} color="#FF6B00" />
                        JWT Authentication Verified
                      </h3>
                      <RoleBadge role={user.role} />
                    </div>
                    <p style={{ color: '#242424', fontSize: 14 }}>
                      {workspaceInfo?.message || 'Authenticated with QuickBite JWT middleware.'}
                    </p>
                    <div
                      style={{
                        background: '#FFF9F3',
                        border: '1px solid #EFE5DC',
                        borderRadius: 10,
                        padding: 14,
                        fontSize: 13,
                      }}
                    >
                      <div style={{ fontWeight: 700, marginBottom: 4 }}>Active Bearer Token (Masked)</div>
                      <code style={{ color: '#8B160D', wordBreak: 'break-all' }}>{maskedToken}</code>
                    </div>
                  </div>

                  <div className="qb-card">
                    <div className="qb-section-head">
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Lock size={18} color="#FF6B00" />
                        Role Route Matrix
                      </h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={16} color="#16A34A" />
                        <span><code>/deliveries</code> — Admin, Manager, Rider</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={16} color={user.role === 'rider' ? '#777777' : '#16A34A'} />
                        <span><code>/kitchen-ops</code> — Admin & Manager only</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={16} color={user.role === 'admin' ? '#16A34A' : '#777777'} />
                        <span><code>/team</code> — Admin only (RBAC)</span>
                      </div>
                    </div>
                  </div>
                </div>
              }
            />

            <Route
              path="/deliveries"
              element={
                <ProtectedRoute allowedRoles={['admin', 'manager', 'rider']}>
                  <div className="qb-card">
                    <div className="qb-section-head">
                      <h3>Protected Delivery Queue</h3>
                      <span className="qb-badge qb-badge-success">JWT Authorized</span>
                    </div>
                    <div className="qb-table-wrap">
                      <table className="qb-table">
                        <thead>
                          <tr>
                            <th>Order</th>
                            <th>Customer</th>
                            <th>Kitchen</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {deliveries.map((d) => (
                            <tr key={d.id}>
                              <td style={{ fontWeight: 700 }}>{d.id}</td>
                              <td>{d.customer}</td>
                              <td style={{ color: '#777777' }}>{d.kitchen}</td>
                              <td>
                                <span className="qb-badge qb-badge-orange">{d.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/kitchen-ops"
              element={
                <ProtectedRoute allowedRoles={['admin', 'manager']}>
                  <div className="qb-card">
                    <div className="qb-section-head">
                      <h3>Kitchen Operations (Admin & Manager Only)</h3>
                      <span className="qb-badge qb-badge-orange">{kitchenOps?.scope || 'Authorized'}</span>
                    </div>
                    <p style={{ fontSize: 14, color: '#242424' }}>
                      Verified access for <strong>{kitchenOps?.accessedBy || user.email}</strong>.
                      Riders attempting to call <code>GET /api/protected/kitchen-ops</code> receive HTTP <code>403 Forbidden</code>.
                    </p>
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/team"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <TeamView
                    users={users}
                    currentUser={user}
                    onCreateUser={handleCreateUser}
                    onUpdateUser={handleUpdateUser}
                  />
                </ProtectedRoute>
              }
            />

            <Route path="/account" element={<AccountView user={user} onLogout={logout} />} />
            <Route path="*" element={<Navigate to="/workspace" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
