import { ShieldAlert } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="qb-card" style={{ textAlign: 'center', padding: 48, color: '#777777' }}>
        Verifying JWT session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="qb-card" style={{ maxWidth: 560, margin: '32px auto', textAlign: 'center' }}>
        <ShieldAlert size={36} color="#DC2626" style={{ marginBottom: 12 }} />
        <h3 style={{ margin: '0 0 8px', color: '#080808' }}>403 – Role Access Restricted</h3>
        <p style={{ margin: '0 0 18px', fontSize: 14, color: '#777777' }}>
          Your signed-in role (<strong>{user.role}</strong>) does not have permission to access this protected route.
          Required role: <strong>{allowedRoles.join(' or ')}</strong>.
        </p>
        <Link to="/workspace" className="qb-btn qb-btn-primary">
          Return to Workspace
        </Link>
      </div>
    );
  }

  return children;
}
