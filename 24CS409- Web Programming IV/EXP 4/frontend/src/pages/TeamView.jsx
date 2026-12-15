import { useState } from 'react';
import { ShieldCheck, UserPlus } from 'lucide-react';
import { RoleBadge } from '../components/StatusBadge.jsx';

export default function TeamView({ users, currentUser, onCreateUser, onUpdateUser }) {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('manager');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onCreateUser({ name, email, password, role });
      setName('');
      setEmail('');
      setPassword('');
      setRole('manager');
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="qb-card">
      <div className="qb-section-head">
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={18} color="#FF6B00" />
            Role-Based Access Control
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#777777' }}>
            Assign Admin, Manager, or Rider roles and manage account access.
          </p>
        </div>

        <button
          type="button"
          className="qb-btn qb-btn-primary"
          onClick={() => {
            setError('');
            setShowModal(true);
          }}
        >
          <UserPlus size={16} />
          Add Team Member
        </button>
      </div>

      <div className="qb-table-wrap">
        <table className="qb-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Change Role</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            {users.map((member) => {
              const isSelf = member.id === currentUser.id;
              return (
                <tr key={member.id}>
                  <td style={{ fontWeight: 700, color: '#080808' }}>
                    {member.name} {isSelf && <span style={{ color: '#FF6B00', fontSize: 12 }}>(You)</span>}
                  </td>
                  <td style={{ color: '#777777' }}>{member.email}</td>
                  <td>
                    <RoleBadge role={member.role} />
                  </td>
                  <td>
                    <span
                      className={`qb-badge ${
                        member.status === 'Active' ? 'qb-badge-success' : 'qb-badge-error'
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="qb-select-inline"
                      value={member.role}
                      disabled={isSelf}
                      onChange={(e) => onUpdateUser(member.id, { role: e.target.value })}
                      aria-label={`Change role for ${member.name}`}
                    >
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="rider">Rider</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="qb-btn qb-btn-outline"
                      style={{ padding: '6px 12px', fontSize: 12 }}
                      disabled={isSelf}
                      onClick={() =>
                        onUpdateUser(member.id, {
                          status: member.status === 'Active' ? 'Inactive' : 'Active',
                        })
                      }
                    >
                      {member.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="qb-modal-backdrop" role="dialog" aria-modal="true">
          <div className="qb-modal">
            <div className="qb-section-head">
              <h3>Add QuickBite Team Member</h3>
            </div>

            {error && <div className="qb-alert qb-alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="qb-form-group">
                <label htmlFor="usr-name">Full Name</label>
                <input
                  id="usr-name"
                  type="text"
                  className="qb-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Samira Hassan"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="usr-email">Email</label>
                <input
                  id="usr-email"
                  type="email"
                  className="qb-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="samira@quickbite.app"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="usr-password">Temporary Password</label>
                <input
                  id="usr-password"
                  type="password"
                  className="qb-input"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="usr-role">Assigned Role</label>
                <select
                  id="usr-role"
                  className="qb-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="admin">Admin (Full platform & RBAC)</option>
                  <option value="manager">Manager (Orders & Menu)</option>
                  <option value="rider">Rider (Delivery queue)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 18 }}>
                <button
                  type="button"
                  className="qb-btn qb-btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="qb-btn qb-btn-primary" disabled={saving}>
                  {saving ? 'Creating...' : 'Create Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
