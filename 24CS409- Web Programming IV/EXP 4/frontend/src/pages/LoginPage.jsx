import { useState } from 'react';
import { Flame, Lock, Mail, ShieldCheck, User, UtensilsCrossed } from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@quickbite.app', note: 'Full access' },
  { label: 'Manager', email: 'manager@quickbite.app', note: 'Orders & menu' },
  { label: 'Rider', email: 'rider@quickbite.app', note: 'Deliveries' },
];

export default function LoginPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('manager');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({ name, email, password, role });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDemoLogin(demoEmail) {
    setError('');
    setSubmitting(true);
    try {
      await login(demoEmail, 'QuickBite@123');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="qb-login-page">
      <section className="qb-login-hero">
        <div className="qb-hero-top">
          <div className="qb-hero-badge">
            <Flame size={14} />
            QuickBite Operations Suite
          </div>
          <span style={{ fontSize: 13, color: '#B5AFA9', fontWeight: 500 }}>
            Food Delivery Management
          </span>
        </div>

        <div className="qb-hero-center">
          <BrandLogo className="qb-login-logo-box" alt="QuickBite Official Logo" />

          <h1 className="qb-hero-title">
            Delivering Freshness with <span>QuickBite</span>
          </h1>
          <p className="qb-hero-tagline">Order • Enjoy • Repeat</p>
          <p className="qb-hero-desc">
            Manage live kitchen orders, coordinate dispatch riders, curate active menus,
            and enforce role-based access control from one unified food delivery command center.
          </p>

          <div className="qb-hero-highlights">
            <div className="qb-highlight-card">
              <strong>Live Dispatch</strong>
              <span>Real-time order statuses</span>
            </div>
            <div className="qb-highlight-card">
              <strong>Role Access</strong>
              <span>Admin, Manager & Rider</span>
            </div>
            <div className="qb-highlight-card">
              <strong>Menu Control</strong>
              <span>Instant kitchen updates</span>
            </div>
          </div>
        </div>

        <div className="qb-hero-footer">
          QuickBite Official Platform • Order • Enjoy • Repeat
        </div>
      </section>

      <section className="qb-login-form-panel">
        <div className="qb-auth-card">
          <div className="qb-auth-header">
            <BrandLogo className="qb-auth-mini-logo" alt="QuickBite" />
            <div>
              <h1>QuickBite Portal</h1>
              <p>Order • Enjoy • Repeat</p>
            </div>
          </div>

          <div className="qb-auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`qb-auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => {
                setMode('login');
                setError('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`qb-auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => {
                setMode('register');
                setError('');
              }}
            >
              Create Account
            </button>
          </div>

          {error && <div className="qb-alert qb-alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="qb-form-group">
                <label htmlFor="qb-name">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="qb-name"
                    type="text"
                    className="qb-input"
                    placeholder="e.g. Jordan Alvarez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="qb-form-group">
              <label htmlFor="qb-email">
                <Mail size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Work Email
              </label>
              <input
                id="qb-email"
                type="email"
                className="qb-input"
                placeholder="name@quickbite.app"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="qb-form-group">
              <label htmlFor="qb-password">
                <Lock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Password
              </label>
              <input
                id="qb-password"
                type="password"
                className="qb-input"
                placeholder="Enter password (min. 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {mode === 'register' && (
              <div className="qb-form-group">
                <label htmlFor="qb-role">
                  <ShieldCheck size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  Team Role
                </label>
                <select
                  id="qb-role"
                  className="qb-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="manager">Kitchen Manager (Orders & Menu)</option>
                  <option value="rider">Delivery Rider (Live Dispatch)</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              className="qb-btn qb-btn-primary qb-btn-full"
              disabled={submitting}
              style={{ marginTop: 6 }}
            >
              {mode === 'login' ? (
                <>
                  <UtensilsCrossed size={16} />
                  {submitting ? 'Signing In...' : 'Sign In to QuickBite'}
                </>
              ) : (
                <>
                  <User size={16} />
                  {submitting ? 'Creating Account...' : 'Join QuickBite'}
                </>
              )}
            </button>
          </form>

          <div className="qb-demo-divider">Quick Demo Role Sign-In</div>
          <div className="qb-demo-grid">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                className="qb-demo-btn"
                disabled={submitting}
                onClick={() => handleDemoLogin(acc.email)}
              >
                {acc.label}
                <small>{acc.note}</small>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
