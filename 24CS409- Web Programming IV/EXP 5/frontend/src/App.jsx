import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Lock,
  Mail,
  ServerCrash,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo.jsx';
import {
  getPasswordStrength,
  validateConfirmPassword,
  validateEmail,
  validateLoginForm,
  validateName,
  validatePassword,
  validateRegisterForm,
} from './utils/validation.js';

export default function App() {
  const [mode, setMode] = useState('register');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'manager',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [apiStatus, setApiStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  function switchMode(nextMode) {
    setMode(nextMode);
    setTouched({});
    setErrors({});
    setApiStatus({ type: '', text: '' });
  }

  function validateSingleField(fieldName, nextForm) {
    if (fieldName === 'name') return validateName(nextForm.name);
    if (fieldName === 'email') return validateEmail(nextForm.email);
    if (fieldName === 'password') return validatePassword(nextForm.password, mode === 'login');
    if (fieldName === 'confirmPassword') {
      return validateConfirmPassword(nextForm.confirmPassword, nextForm.password);
    }
    return '';
  }

  function handleChange(field, value) {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    setApiStatus({ type: '', text: '' });

    if (touched[field]) {
      const msg = validateSingleField(field, nextForm);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }

    if (field === 'password' && mode === 'register' && touched.confirmPassword) {
      const confirmMsg = validateConfirmPassword(nextForm.confirmPassword, value);
      setErrors((prev) => ({ ...prev, confirmPassword: confirmMsg }));
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateSingleField(field, form);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiStatus({ type: '', text: '' });

    const allTouched =
      mode === 'login'
        ? { email: true, password: true }
        : { name: true, email: true, password: true, confirmPassword: true };
    setTouched(allTouched);

    const formErrors =
      mode === 'login' ? validateLoginForm(form) : validateRegisterForm(form);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      setApiStatus({
        type: 'error',
        text: 'Please correct the highlighted form errors before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { email: form.email.trim(), password: form.password }
          : {
              name: form.name.trim(),
              email: form.email.trim(),
              password: form.password,
              confirmPassword: form.confirmPassword,
              role: form.role,
            };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (data?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        throw new Error(data?.error || `Server error (HTTP ${response.status}).`);
      }

      setApiStatus({
        type: 'success',
        text: data?.message || 'Request completed successfully!',
      });
    } catch (err) {
      const friendly =
        err.name === 'TypeError'
          ? 'Network error: Unable to reach the QuickBite backend server on port 5000.'
          : err.message || 'An unexpected error occurred.';
      setApiStatus({ type: 'error', text: friendly });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSimulateServerError() {
    setApiStatus({ type: '', text: '' });
    try {
      const response = await fetch('/api/auth/simulate-error');
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || `Server returned HTTP ${response.status}`);
      }
    } catch (err) {
      setApiStatus({
        type: 'error',
        text:
          err.name === 'TypeError'
            ? 'Network error: QuickBite backend server is offline.'
            : err.message,
      });
    }
  }

  const strength = getPasswordStrength(form.password);

  function inputClass(field) {
    if (touched[field] && errors[field]) return 'qb-input qb-input-error';
    if (touched[field] && !errors[field] && form[field]) return 'qb-input qb-input-valid';
    return 'qb-input';
  }

  return (
    <div className="qb-login-page">
      <section className="qb-login-hero">
        <div className="qb-hero-top">
          <div className="qb-hero-badge">
            <Flame size={14} />
            QuickBite • Experiment 5
          </div>
          <span style={{ fontSize: 13, color: '#B5AFA9', fontWeight: 500 }}>
            Validation & Error Handling
          </span>
        </div>

        <div className="qb-hero-center">
          <BrandLogo className="qb-login-logo-box" alt="QuickBite Official Logo" />
          <h1 className="qb-hero-title">
            Reliable Forms for <span>QuickBite</span>
          </h1>
          <p className="qb-hero-tagline">Order • Enjoy • Repeat</p>
          <p className="qb-hero-desc">
            Real-time field validation for Name, Email, Password strength, Confirm Password,
            required fields, success notifications, and graceful API error handling.
          </p>

          <div className="qb-hero-highlights">
            <div className="qb-highlight-card">
              <strong>Field Rules</strong>
              <span>Name, Email, Password</span>
            </div>
            <div className="qb-highlight-card">
              <strong>Live Meter</strong>
              <span>Password strength check</span>
            </div>
            <div className="qb-highlight-card">
              <strong>API Safety</strong>
              <span>400 / 401 / 409 / 500</span>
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
              <h1>QuickBite Auth Validation</h1>
              <p>Order • Enjoy • Repeat</p>
            </div>
          </div>

          <div className="qb-auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`qb-auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Registration Validation
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`qb-auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Login Validation
            </button>
          </div>

          {apiStatus.text && (
            <div
              className={`qb-alert ${
                apiStatus.type === 'success' ? 'qb-alert-success' : 'qb-alert-error'
              }`}
              role="alert"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}
            >
              {apiStatus.type === 'success' ? (
                <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              ) : (
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              )}
              <span>{apiStatus.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {mode === 'register' && (
              <div className="qb-form-group">
                <label htmlFor="exp5-name">
                  <User size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  Full Name *
                </label>
                <input
                  id="exp5-name"
                  type="text"
                  className={inputClass('name')}
                  placeholder="e.g. Raguraman J"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                />
                {touched.name && errors.name && (
                  <div className="qb-field-error">
                    <AlertCircle size={13} />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>
            )}

            <div className="qb-form-group">
              <label htmlFor="exp5-email">
                <Mail size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Email Address *
              </label>
              <input
                id="exp5-email"
                type="email"
                className={inputClass('email')}
                placeholder="name@quickbite.app"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
              />
              {touched.email && errors.email && (
                <div className="qb-field-error">
                  <AlertCircle size={13} />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            <div className="qb-form-group">
              <label htmlFor="exp5-password">
                <Lock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Password *
              </label>
              <div className="qb-password-wrap">
                <input
                  id="exp5-password"
                  type={showPassword ? 'text' : 'password'}
                  className={inputClass('password')}
                  style={{ paddingRight: 38 }}
                  placeholder={
                    mode === 'register'
                      ? '8+ chars with upper, lower, number, symbol'
                      : 'Enter your password'
                  }
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                />
                <button
                  type="button"
                  className="qb-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {mode === 'register' && form.password && (
                <div className="qb-strength-bar">
                  <div className="qb-strength-track">
                    <div
                      className="qb-strength-fill"
                      style={{
                        width: `${(strength.score / 4) * 100}%`,
                        backgroundColor: strength.color,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: strength.color }}>
                    {strength.label}
                  </span>
                </div>
              )}

              {touched.password && errors.password && (
                <div className="qb-field-error">
                  <AlertCircle size={13} />
                  <span>{errors.password}</span>
                </div>
              )}
            </div>

            {mode === 'register' && (
              <>
                <div className="qb-form-group">
                  <label htmlFor="exp5-confirm">Confirm Password *</label>
                  <input
                    id="exp5-confirm"
                    type={showPassword ? 'text' : 'password'}
                    className={inputClass('confirmPassword')}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    onBlur={() => handleBlur('confirmPassword')}
                  />
                  {touched.confirmPassword && errors.confirmPassword && (
                    <div className="qb-field-error">
                      <AlertCircle size={13} />
                      <span>{errors.confirmPassword}</span>
                    </div>
                  )}
                </div>

                <div className="qb-form-group">
                  <label htmlFor="exp5-role">Role</label>
                  <select
                    id="exp5-role"
                    className="qb-input"
                    value={form.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                  >
                    <option value="manager">Manager</option>
                    <option value="rider">Rider</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              className="qb-btn qb-btn-primary qb-btn-full"
              disabled={submitting}
            >
              <UtensilsCrossed size={16} />
              {submitting
                ? 'Validating & Submitting...'
                : mode === 'register'
                ? 'Validate & Register Account'
                : 'Validate & Sign In'}
            </button>
          </form>

          <div className="qb-demo-divider">API Error Handling Demo</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="qb-btn qb-btn-outline"
              style={{ flex: 1, fontSize: 12 }}
              onClick={handleSimulateServerError}
            >
              <ServerCrash size={14} />
              Test HTTP 500 Error
            </button>
            <button
              type="button"
              className="qb-btn qb-btn-dark"
              style={{ flex: 1, fontSize: 12 }}
              onClick={() => {
                switchMode('login');
                setForm((prev) => ({
                  ...prev,
                  email: 'admin@quickbite.app',
                  password: 'QuickBite@123',
                }));
              }}
            >
              Fill Valid Login
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
